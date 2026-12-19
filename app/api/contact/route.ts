import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactConfirmationEmail } from "@/lib/emails/contactConfirmation";
import { esc } from "@/lib/emails/shell";
import { CONTACT_TOPICS, isContactTopic } from "@/lib/contact-topics";

/**
 * Formularz kontaktowy: wiadomość do właściciela (odpowiedź trafia do klienta)
 * oraz potwierdzenie dla klienta. Błąd potwierdzenia nie psuje wysłania formularza.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim().slice(0, 5000) : "";
    const budget = typeof body.budget === "string" ? body.budget.trim().slice(0, 200) : "";
    const lang: "pl" | "en" = body.lang === "en" ? "en" : "pl";
    // Temat wybrany z karty na stronie: tylko identyfikatory z listy, wszystko inne jest ignorowane.
    const rawTopic: unknown = body.topic;
    const topicLabel = isContactTopic(rawTopic) ? CONTACT_TOPICS[rawTopic].pl : "";

    if (!email || !description) {
      return NextResponse.json({ error: "Email and description are required" }, { status: 400 });
    }
    if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email) || email.length > 200) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const gmailEmail = process.env.GMAIL_EMAIL;
    const gmailPassword = process.env.GMAIL_PASSWORD;
    if (!gmailEmail || !gmailPassword) {
      console.error("Gmail credentials not configured");
      return NextResponse.json({ error: "Email service not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: { user: gmailEmail, pass: gmailPassword },
    });

    const sentAt = new Date();
    const sentAtPl = sentAt.toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" });

    await transporter.sendMail({
      from: `"ML DevWorks Contact Form" <${gmailEmail}>`,
      to: gmailEmail,
      replyTo: email,
      subject: topicLabel ? `Nowa wiadomość z formularza: ${topicLabel} - ML DevWorks` : "Nowa wiadomość z formularza kontaktowego - ML DevWorks",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #14804a; border-bottom: 2px solid #3fd68a; padding-bottom: 10px;">
            Nowa wiadomość z formularza kontaktowego
          </h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Email klienta:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a></p>
            ${topicLabel ? `<p style="margin: 10px 0;"><strong>Temat (wybrany na stronie):</strong> ${esc(topicLabel)}</p>` : ""}
            ${budget ? `<p style="margin: 10px 0;"><strong>Budżet:</strong> ${esc(budget)}</p>` : ""}
            <p style="margin: 10px 0;"><strong>Wersja strony:</strong> ${lang === "en" ? "angielska" : "polska"}</p>
          </div>
          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Opis projektu:</h3>
            <p style="background-color: #fff; padding: 15px; border: 1px solid #e3e7e5; border-radius: 6px; white-space: pre-wrap;">${esc(description)}</p>
          </div>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>Wiadomość wysłana: ${sentAtPl}</p>
            <p>Klient dostał automatyczne potwierdzenie. Odpowiedz na ten email, aby napisać bezpośrednio do klienta.</p>
          </div>
        </div>
      `,
      text: `Nowa wiadomość z formularza kontaktowego - ML DevWorks

Email klienta: ${email}
${topicLabel ? `Temat: ${topicLabel}\n` : ""}${budget ? `Budżet: ${budget}\n` : ""}Wersja strony: ${lang === "en" ? "angielska" : "polska"}

Opis projektu:
${description}

---
Wiadomość wysłana: ${sentAtPl}
Klient dostał automatyczne potwierdzenie. Odpowiedz na ten email, aby napisać bezpośrednio do klienta.`,
    });

    try {
      const confirmation = contactConfirmationEmail({ lang, sentAt });
      await transporter.sendMail({
        from: `"Michał Lipka | ML DevWorks" <${gmailEmail}>`,
        to: email,
        subject: confirmation.subject,
        html: confirmation.html,
        text: confirmation.text,
      });
    } catch (confirmationError) {
      console.error("Contact confirmation email failed:", confirmationError);
    }

    return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
