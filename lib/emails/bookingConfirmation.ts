/**
 * Mail z potwierdzeniem bezpłatnej konsultacji dla klienta (PL/EN).
 * Tabele i style inline — działa w Gmailu, Outlooku i Apple Mail. Plik .ics w załączniku dodaje spotkanie do kalendarza.
 */

const SITE = "https://ml-devworks.com";
const PHONE = "+48 516 598 792";
const PHONE_HREF = "tel:+48516598792";
const LINKEDIN = "https://www.linkedin.com/in/michal-lipka-wd/";

const C = {
  page: "#f2f4f3",
  dark: "#0a0c0b",
  ink: "#161a18",
  text: "#3d4541",
  muted: "#6b746f",
  line: "#e3e7e5",
  accent: "#3fd68a",
  accentDark: "#14804a",
  accentBg: "#eefaf3",
  accentLine: "#c9ecd8",
};

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function esc(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}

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
        greeting: "Dzień dobry,",
        intro: "dziękuję za rezerwację bezpłatnej konsultacji. Poniżej szczegóły spotkania.",
        rows: [
          ["Termin", day],
          ["Godzina", `${hours} (czas polski)`],
          ["Forma", "Rozmowa online, Google Meet"],
          ["Prowadzący", "Michał Lipka, ML DevWorks"],
        ],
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
        change: `Jeśli termin przestanie pasować, po prostu odpowiedz na tę wiadomość albo zadzwoń: <a href="${PHONE_HREF}" style="color:${C.accentDark};text-decoration:none;font-weight:600;">${PHONE}</a>.`,
        changeText: `Jeśli termin przestanie pasować, odpowiedz na tę wiadomość albo zadzwoń: ${PHONE}.`,
        bye: "Do usłyszenia,",
        role: "Programista i założyciel ML DevWorks, Kraków",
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
        ],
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
        change: `If the time stops working for you, just reply to this email or call: <a href="${PHONE_HREF}" style="color:${C.accentDark};text-decoration:none;font-weight:600;">${PHONE}</a>.`,
        changeText: `If the time stops working for you, reply to this email or call: ${PHONE}.`,
        bye: "Talk soon,",
        role: "Developer and founder of ML DevWorks, Krakow",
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

  const rowsHtml = t.rows
    .map(
      ([label, value], i) => `
              <tr>
                <td style="padding:${i === 0 ? "0" : "12px"} 0 0 0;font:400 13px/1.4 ${FONT};color:${C.muted};width:110px;vertical-align:top;">${label}</td>
                <td style="padding:${i === 0 ? "0" : "12px"} 0 0 0;font:600 15px/1.4 ${FONT};color:${C.ink};vertical-align:top;">${esc(value)}</td>
              </tr>`,
    )
    .join("");

  const prepHtml = t.prep
    .map(
      (item) => `
              <tr>
                <td style="padding:0 12px 10px 0;vertical-align:top;font:700 15px/1.55 ${FONT};color:${C.accentDark};">&#10003;</td>
                <td style="padding:0 0 10px 0;font:400 15px/1.55 ${FONT};color:${C.text};">${item}</td>
              </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(t.title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(t.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid ${C.line};">
        <tr>
          <td style="background:#000000;padding:22px 32px;">
            <a href="${SITE}" style="text-decoration:none;"><img src="${SITE}/email-logo3.jpg" width="200" height="50" alt="ML DevWorks" style="display:block;border:0;width:200px;height:50px;"></a>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 32px 8px 32px;">
            <h1 style="margin:0 0 18px 0;font:700 24px/1.25 ${FONT};color:${C.ink};">${t.title}</h1>
            <p style="margin:0 0 6px 0;font:400 16px/1.6 ${FONT};color:${C.text};">${t.greeting}</p>
            <p style="margin:0 0 24px 0;font:400 16px/1.6 ${FONT};color:${C.text};">${t.intro}</p>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.accentBg};border:1px solid ${C.accentLine};border-radius:12px;">
              <tr><td style="padding:22px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rowsHtml}
                </table>
              </td></tr>
            </table>

            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 8px 0;">
              <tr>
                <td style="background:${C.accent};border-radius:10px;">
                  <a href="${gcal}" style="display:inline-block;padding:13px 22px;font:700 15px/1 ${FONT};color:${C.dark};text-decoration:none;">${t.addToCalendar}</a>
                </td>
              </tr>
            </table>
            <p style="margin:0 0 28px 0;font:400 13px/1.5 ${FONT};color:${C.muted};">${t.icsNote}</p>

            <h2 style="margin:0 0 6px 0;font:700 16px/1.4 ${FONT};color:${C.ink};">${t.meetTitle}</h2>
            <p style="margin:0 0 26px 0;font:400 15px/1.6 ${FONT};color:${C.text};">${t.meetText}</p>

            <h2 style="margin:0 0 12px 0;font:700 16px/1.4 ${FONT};color:${C.ink};">${t.prepTitle}</h2>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px 0;">${prepHtml}
            </table>

            <h2 style="margin:0 0 6px 0;font:700 16px/1.4 ${FONT};color:${C.ink};">${t.afterTitle}</h2>
            <p style="margin:0 0 26px 0;font:400 15px/1.6 ${FONT};color:${C.text};">${t.afterText}</p>

            <p style="margin:0 0 28px 0;padding:16px 18px;background:#f6f7f6;border-radius:10px;font:400 14px/1.6 ${FONT};color:${C.text};">${t.change}</p>

            <p style="margin:0 0 4px 0;font:400 15px/1.6 ${FONT};color:${C.text};">${t.bye}</p>
            <p style="margin:0;font:700 16px/1.5 ${FONT};color:${C.ink};">Michał Lipka</p>
            <p style="margin:0 0 10px 0;font:400 14px/1.5 ${FONT};color:${C.muted};">${t.role}</p>
            <p style="margin:0 0 32px 0;font:400 14px/1.7 ${FONT};color:${C.muted};">
              <a href="${PHONE_HREF}" style="color:${C.accentDark};text-decoration:none;">${PHONE}</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${SITE}" style="color:${C.accentDark};text-decoration:none;">ml-devworks.com</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${LINKEDIN}" style="color:${C.accentDark};text-decoration:none;">LinkedIn</a>
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 32px 22px 32px;border-top:1px solid ${C.line};font:400 12px/1.6 ${FONT};color:${C.muted};">
            ${t.footer}<br>ML DevWorks · Kraków · <a href="${SITE}" style="color:${C.muted};">ml-devworks.com</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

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
    ...t.prep.map((p) => `- ${p}`),
    "",
    `${t.afterTitle}: ${t.afterText}`,
    "",
    t.changeText,
    "",
    t.bye,
    "Michał Lipka",
    t.role,
    `${PHONE} · ${SITE} · ${LINKEDIN}`,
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
