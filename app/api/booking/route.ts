import { NextRequest, NextResponse } from "next/server";
import { createCalendarEvent, getBusyIntervals } from "@/lib/googleCalendar";
import { bookingConfig, getSlotsForDate, overlapsBusy, warsawDateStr } from "@/lib/bookingConfig";
import nodemailer from "nodemailer";

/**
 * Rezerwacja bezpłatnej konsultacji. Kalendarz Google jest jedynym źródłem prawdy:
 * termin musi być jednym ze slotów dnia (pon–pt 16:00–20:00, najwcześniej jutro) i nie może kolidować z niczym w kalendarzu.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const name = typeof body.name === "string" ? body.name.replace(/[<>&"']/g, "").trim().slice(0, 80) || null : null;
    const datetime = typeof body.datetime === "string" ? body.datetime : "";

    if (!email || !datetime) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }
    if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email) || email.length > 200) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }

    const bookingDate = new Date(datetime);
    if (isNaN(bookingDate.getTime())) {
      return NextResponse.json({ error: "invalid_datetime" }, { status: 400 });
    }

    // Termin musi być dokładnie jednym z dozwolonych slotów (w tym: nie dziś, pon–pt, 16:00–20:00).
    const daySlots = getSlotsForDate(warsawDateStr(bookingDate));
    if (!daySlots.some((slot) => slot.getTime() === bookingDate.getTime())) {
      return NextResponse.json({ error: "slot_not_allowed" }, { status: 400 });
    }

    const endTime = new Date(bookingDate.getTime() + bookingConfig.meetingDuration * 60_000);

    // Ponowne sprawdzenie zajętości tuż przed zapisem.
    try {
      const busy = await getBusyIntervals(bookingDate, endTime);
      if (overlapsBusy(bookingDate, busy)) {
        return NextResponse.json({ error: "slot_taken" }, { status: 409 });
      }
    } catch (error) {
      console.error("Free/busy check failed:", error);
      return NextResponse.json({ error: "calendar_unavailable" }, { status: 503 });
    }

    const summary = name ? `Konsultacja z ${name} (${email})` : `Konsultacja z ${email}`;
    const description = `Bezpłatna konsultacja (30 min) zarezerwowana przez stronę.\nEmail: ${email}${name ? `\nImię: ${name}` : ""}`;

    let eventId: string;
    try {
      ({ eventId } = await createCalendarEvent(summary, description, bookingDate, endTime, email));
    } catch (error) {
      console.error("Error creating calendar event:", error);
      return NextResponse.json({ error: "calendar_unavailable" }, { status: 503 });
    }

    let emailSent = true;
    try {
      await sendConfirmationEmail(email, name, bookingDate);
    } catch (emailError) {
      emailSent = false;
      console.error("Error sending confirmation email:", emailError);
    }
    try {
      await sendOwnerNotificationEmail(email, name, bookingDate);
    } catch (emailError) {
      console.error("Error sending owner notification email:", emailError);
    }

    return NextResponse.json({ success: true, emailSent, booking: { id: eventId, datetime: bookingDate.toISOString() } });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

async function sendConfirmationEmail(
  email: string,
  name: string | null,
  datetime: Date
) {
  const gmailEmail = process.env.GMAIL_EMAIL;
  const gmailPassword = process.env.GMAIL_PASSWORD;

  if (!gmailEmail || !gmailPassword) {
    throw new Error("Email service not configured");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: gmailEmail,
      pass: gmailPassword,
    },
  });

  const formattedDate = new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Warsaw",
  }).format(datetime);

  const mailOptions = {
    from: `"ML DevWorks" <${gmailEmail}>`,
    to: email,
    subject: "Potwierdzenie rezerwacji konsultacji - ML DevWorks",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00ff88; border-bottom: 2px solid #00ff88; padding-bottom: 10px;">
          Potwierdzenie rezerwacji konsultacji
        </h2>
        
        <p>Witaj${name ? ` ${name}` : ""}!</p>
        
        <p>Twoja rezerwacja konsultacji została potwierdzona.</p>
        
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>Data i godzina:</strong> ${formattedDate}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3; border-radius: 5px;">
          <p style="margin: 0;"><strong>Link do spotkania Google Meet:</strong></p>
          <p style="margin: 10px 0 0 0;">Wkrótce wyślemy Ci link do spotkania Google Meet na ten adres email.</p>
        </div>
        
        <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
          Jeśli masz pytania, skontaktuj się ze mną: office@ml-devworks.com
        </p>
      </div>
    `,
    text: `
Potwierdzenie rezerwacji konsultacji - ML DevWorks

Witaj${name ? ` ${name}` : ""}!

Twoja rezerwacja konsultacji została potwierdzona.

Data i godzina: ${formattedDate}

Link do spotkania Google Meet:
Wkrótce wyślemy Ci link do spotkania Google Meet na ten adres email.

---
Jeśli masz pytania, skontaktuj się ze mną: office@ml-devworks.com
    `,
  };

  await transporter.sendMail(mailOptions);
}

async function sendOwnerNotificationEmail(
  clientEmail: string,
  clientName: string | null,
  datetime: Date
) {
  const gmailEmail = process.env.GMAIL_EMAIL;
  const gmailPassword = process.env.GMAIL_PASSWORD;
  const ownerEmail = process.env.OWNER_EMAIL || gmailEmail; // Email właściciela (domyślnie taki sam jak GMAIL_EMAIL)

  if (!gmailEmail || !gmailPassword) {
    throw new Error("Email service not configured");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: gmailEmail,
      pass: gmailPassword,
    },
  });

  const formattedDate = new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Warsaw",
  }).format(datetime);

  const mailOptions = {
    from: `"ML DevWorks Booking System" <${gmailEmail}>`,
    to: ownerEmail,
    subject: `🔔 Nowa rezerwacja konsultacji - ${formattedDate}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00ff88; border-bottom: 2px solid #00ff88; padding-bottom: 10px;">
          🔔 Nowa rezerwacja konsultacji
        </h2>
        
        <p>Masz nową rezerwację konsultacji!</p>
        
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>📅 Data i godzina:</strong> ${formattedDate}</p>
          <p style="margin: 10px 0;"><strong>📧 Email klienta:</strong> <a href="mailto:${clientEmail}">${clientEmail}</a></p>
          ${clientName ? `<p style="margin: 10px 0;"><strong>👤 Imię klienta:</strong> ${clientName}</p>` : ""}
        </div>
        
        <p style="margin-top: 20px;">
          <a href="https://calendar.google.com" style="background-color: #00ff88; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
            📅 Otwórz Google Calendar
          </a>
        </p>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
          <p style="margin: 0; font-weight: bold;">⚠️ Pamiętaj:</p>
          <p style="margin: 10px 0 0 0;">Dodaj link do Google Meet do wydarzenia w kalendarzu, a następnie wyślij go klientowi na email: <a href="mailto:${clientEmail}">${clientEmail}</a></p>
        </div>
        
        <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
          To powiadomienie zostało wysłane automatycznie z systemu rezerwacji ML DevWorks.
        </p>
      </div>
    `,
    text: `
🔔 Nowa rezerwacja konsultacji - ML DevWorks

Masz nową rezerwację konsultacji!

📅 Data i godzina: ${formattedDate}
📧 Email klienta: ${clientEmail}
${clientName ? `👤 Imię klienta: ${clientName}` : ""}

📅 Otwórz Google Calendar: https://calendar.google.com

⚠️ Pamiętaj: Dodaj link do Google Meet do wydarzenia w kalendarzu, a następnie wyślij go klientowi na email: ${clientEmail}

---
To powiadomienie zostało wysłane automatycznie z systemu rezerwacji ML DevWorks.
    `,
  };

  await transporter.sendMail(mailOptions);
}

