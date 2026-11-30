import { C, FONT, PHONE, SITE, button, esc, factsBox, h2, list, note, p, phoneLink, renderEmail, signatureText } from "@/lib/emails/shell";

/**
 * Mail z potwierdzeniem bezpłatnej konsultacji dla klienta (PL/EN).
 * Plik .ics w załączniku dodaje spotkanie do kalendarza (Outlook, Apple).
 */

function icsDate(d: Date) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

interface Input {
  name: string | null;
  email: string;
  start: Date;
  end: Date;
  eventId: string;
  lang: "pl" | "en";
}

export function bookingConfirmationEmail({ name, email, start, end, eventId, lang }: Input) {
  const isPl = lang === "pl";
  const locale = isPl ? "pl-PL" : "en-GB";
  const tz = "Europe/Warsaw";
  const day = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: tz }).format(start);
  const time = (d: Date) => new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(d);
  const dayShort = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", timeZone: tz }).format(start);
  const hours = `${time(start)}–${time(end)}`;

  const t = isPl
    ? {
        subject: `Potwierdzenie konsultacji: ${dayShort}, ${time(start)} | ML DevWorks`,
        preheader: `Do usłyszenia ${dayShort} o ${time(start)}. Szczegóły spotkania i jak się przygotować.`,
        title: "Twoja konsultacja jest potwierdzona",
        // Bez imienia: wołacz z formularza („Dzień dobry Anna”) brzmi nienaturalnie.
        greeting: "Dzień dobry,",
        intro: "dziękuję za rezerwację bezpłatnej konsultacji. Poniżej szczegóły spotkania.",
        rows: [
          ["Termin", day],
          ["Godzina", `${hours} (czas polski)`],
          ["Forma", "Rozmowa online, Google Meet"],
          ["Prowadzący", "Michał Lipka, ML DevWorks"],
        ] as [string, string][],
        addToCalendar: "Dodaj do Kalendarza Google",
        icsNote: "Plik kalendarza (Outlook, Apple) jest w załączniku.",
        meetTitle: "Link do spotkania",
        meetText: "Link do Google Meet wyślę w osobnej wiadomości przed rozmową.",
        prepTitle: "Jak się przygotować (wystarczą 2 minuty)",
        prep: [
          "Pomyśl, który proces lub problem chcesz rozwiązać i ile czasu dziś zabiera.",
          "Jeśli możesz, przygotuj przykład: zrzut ekranu, plik albo kilka liczb.",
          "Zapisz, z jakich narzędzi korzystacie (np. program do faktur, CRM, Excel).",
        ],
        afterTitle: "Co dostaniesz po rozmowie",
        afterText: "Konkretną propozycję rozwiązania z orientacyjną ceną i czasem realizacji. Jeśli ma to sens, przygotuję bezpłatny, działający prototyp w 2–5 dni.",
        change: `Jeśli termin przestanie pasować, po prostu odpowiedz na tę wiadomość albo zadzwoń: ${phoneLink()}.`,
        changeText: `Jeśli termin przestanie pasować, odpowiedz na tę wiadomość albo zadzwoń: ${PHONE}.`,
        footer: "Otrzymujesz tę wiadomość, ponieważ na stronie ml-devworks.com zarezerwowano konsultację dla tego adresu e-mail.",
        calTitle: "Konsultacja z Michałem Lipką (ML DevWorks)",
        calDetails: "Bezpłatna konsultacja online (30 min). Link do Google Meet przyjdzie mailem przed spotkaniem. Kontakt: " + PHONE,
      }
    : {
        subject: `Consultation confirmed: ${dayShort}, ${time(start)} | ML DevWorks`,
        preheader: `Talk to you on ${dayShort} at ${time(start)}. Meeting details and how to prepare.`,
        title: "Your consultation is confirmed",
        greeting: name ? `Hi ${esc(name)},` : "Hello,",
        intro: "thank you for booking a free consultation. Here are the meeting details.",
        rows: [
          ["Date", day],
          ["Time", `${hours} (Polish time, CET)`],
          ["Format", "Online call, Google Meet"],
          ["With", "Michał Lipka, ML DevWorks"],
        ] as [string, string][],
        addToCalendar: "Add to Google Calendar",
        icsNote: "A calendar file (Outlook, Apple) is attached.",
        meetTitle: "Meeting link",
        meetText: "I'll send the Google Meet link in a separate email before the call.",
        prepTitle: "How to prepare (2 minutes is enough)",
        prep: [
          "Think about which process or problem you want to solve and how much time it takes today.",
          "If you can, prepare an example: a screenshot, a file, or a few numbers.",
          "Note the tools you use (e.g. invoicing software, CRM, spreadsheets).",
        ],
        afterTitle: "What you get after the call",
        afterText: "A concrete proposal with an indicative price and timeline. If it makes sense, I'll build a free working prototype within 2–5 days.",
        change: `If the time stops working for you, just reply to this email or call: ${phoneLink()}.`,
        changeText: `If the time stops working for you, reply to this email or call: ${PHONE}.`,
        footer: "You're receiving this email because a consultation was booked for this address on ml-devworks.com.",
        calTitle: "Consultation with Michał Lipka (ML DevWorks)",
        calDetails: "Free online consultation (30 min). The Google Meet link will arrive by email before the call. Contact: " + PHONE,
      };

  const gcal =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(t.calTitle)}` +
    `&dates=${icsDate(start)}/${icsDate(end)}` +
    `&details=${encodeURIComponent(t.calDetails)}` +
    `&location=${encodeURIComponent("Google Meet")}` +
    `&ctz=${encodeURIComponent(tz)}`;

  const body = `
            <p style="margin:0 0 24px 0;font:400 16px/1.6 ${FONT};color:${C.text};">${t.intro}</p>
            ${factsBox(t.rows)}
            ${button(gcal, t.addToCalendar)}
            <p style="margin:0 0 28px 0;font:400 13px/1.5 ${FONT};color:${C.muted};">${t.icsNote}</p>
            ${h2(t.meetTitle)}
            ${p(t.meetText)}
            ${h2(t.prepTitle)}
            ${list(t.prep)}
            ${h2(t.afterTitle)}
            ${p(t.afterText)}
            ${note(t.change)}`;

  const html = renderEmail({ lang, title: t.title, preheader: t.preheader, greeting: t.greeting, body, footer: t.footer });

  const text = [
    t.title,
    "",
    t.greeting.replace(/&[a-z#0-9]+;/g, ""),
    t.intro,
    "",
    ...t.rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `${t.addToCalendar}: ${gcal}`,
    "",
    `${t.meetTitle}: ${t.meetText}`,
    "",
    t.prepTitle,
    ...t.prep.map((item) => `- ${item}`),
    "",
    `${t.afterTitle}: ${t.afterText}`,
    "",
    t.changeText,
    "",
    ...signatureText(lang),
  ].join("\n");

  const fold = (line: string) => line.match(/.{1,70}/g)!.join("\r\n ");
  const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ML DevWorks//Booking//PL",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${eventId}@ml-devworks.com`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    fold(`SUMMARY:${icsText(t.calTitle)}`),
    fold(`DESCRIPTION:${icsText(t.calDetails)}`),
    "LOCATION:Google Meet",
    fold(`URL:${SITE}`),
    fold(`ORGANIZER;CN=Michał Lipka:mailto:office@ml-devworks.com`),
    fold(`ATTENDEE;CN=${icsText(name || email)}:mailto:${email}`),
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(t.calTitle)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return { subject: t.subject, html, text, ics, icsFilename: isPl ? "konsultacja-ml-devworks.ics" : "consultation-ml-devworks.ics" };
}
