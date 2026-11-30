import { C, FONT, PHONE, SITE, button, h2, list, note, p, phoneLink, renderEmail, signatureText } from "@/lib/emails/shell";

/**
 * Potwierdzenie dla klienta po wysłaniu formularza kontaktowego (PL/EN).
 * Celowo bez cytowania treści wiadomości: formularz może wypełnić każdy z dowolnym adresem,
 * więc mail nie może przenosić cudzego tekstu do obcej skrzynki (ochrona przed spamem przez formularz).
 */
export function contactConfirmationEmail({ lang, sentAt }: { lang: "pl" | "en"; sentAt: Date }) {
  const isPl = lang === "pl";
  const when = new Intl.DateTimeFormat(isPl ? "pl-PL" : "en-GB", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Warsaw",
  }).format(sentAt);
  const bookingHref = `${SITE}${isPl ? "/kontakt#booking" : "/en/contact#booking"}`;
  const caseStudiesHref = `${SITE}${isPl ? "/realizacje" : "/en/case-studies"}`;

  const t = isPl
    ? {
        subject: "Dziękuję za wiadomość | ML DevWorks",
        preheader: "Wiadomość dotarła. Odpowiem osobiście w ciągu 1 dnia roboczego.",
        title: "Dziękuję, wiadomość dotarła",
        greeting: "Dzień dobry,",
        intro: `dziękuję za opisanie projektu przez formularz na ml-devworks.com (${when}). Przeczytam go osobiście i odpowiem w ciągu 1 dnia roboczego, zwykle szybciej.`,
        nextTitle: "Co dalej",
        next: [
          "Czytam opis i, jeśli czegoś brakuje, dopytam o szczegóły.",
          "Proponuję rozwiązanie z orientacyjną ceną i czasem realizacji.",
          "Jeśli ma to sens, przygotowuję bezpłatny, działający prototyp w 2–5 dni, zanim cokolwiek zapłacisz.",
        ],
        callTitle: "Wolisz porozmawiać?",
        callText: "Zarezerwuj bezpłatną 30-minutową konsultację online w dogodnym terminie (pon–pt po 16:00).",
        callButton: "Wybierz termin rozmowy",
        moreTitle: "W międzyczasie",
        moreText: `Zobacz, jak wyglądają moje <a href="${caseStudiesHref}" style="color:${C.accentDark};font-weight:600;text-decoration:none;">realizacje: problem, rozwiązanie i efekt</a>.`,
        add: `Chcesz coś dodać, np. plik albo zrzut ekranu? Odpowiedz na tę wiadomość, trafi bezpośrednio do mnie. Pilna sprawa? Zadzwoń: ${phoneLink()}.`,
        addText: `Chcesz coś dodać? Odpowiedz na tę wiadomość. Pilna sprawa? Zadzwoń: ${PHONE}.`,
        footer: "Otrzymujesz tę wiadomość, ponieważ formularz kontaktowy na ml-devworks.com został wysłany z tym adresem e-mail. Jeśli to nie Ty, zignoruj ją.",
      }
    : {
        subject: "Thank you for your message | ML DevWorks",
        preheader: "Your message arrived. I'll reply personally within 1 business day.",
        title: "Thank you, your message arrived",
        greeting: "Hello,",
        intro: `thank you for describing your project through the form on ml-devworks.com (${when}). I'll read it personally and reply within 1 business day, usually sooner.`,
        nextTitle: "What happens next",
        next: [
          "I read your description and ask follow-up questions if something is missing.",
          "I propose a solution with an indicative price and timeline.",
          "If it makes sense, I build a free working prototype within 2–5 days, before you pay anything.",
        ],
        callTitle: "Prefer to talk?",
        callText: "Book a free 30-minute online consultation at a time that suits you (Mon–Fri after 4 pm, Polish time).",
        callButton: "Pick a time for a call",
        moreTitle: "In the meantime",
        moreText: `See my <a href="${caseStudiesHref}" style="color:${C.accentDark};font-weight:600;text-decoration:none;">case studies: problem, solution, and result</a>.`,
        add: `Want to add something, like a file or a screenshot? Just reply to this email, it comes straight to me. Urgent? Call: ${phoneLink()}.`,
        addText: `Want to add something? Reply to this email. Urgent? Call: ${PHONE}.`,
        footer: "You're receiving this email because the contact form on ml-devworks.com was sent with this address. If it wasn't you, please ignore it.",
      };

  const body = `
            <p style="margin:0 0 26px 0;font:400 16px/1.6 ${FONT};color:${C.text};">${t.intro}</p>
            ${h2(t.nextTitle)}
            ${list(t.next, true)}
            ${h2(t.callTitle)}
            ${p(t.callText, 0)}
            ${button(bookingHref, t.callButton)}
            <div style="height:20px;line-height:20px;">&nbsp;</div>
            ${h2(t.moreTitle)}
            ${p(t.moreText)}
            ${note(t.add)}`;

  const html = renderEmail({ lang, title: t.title, preheader: t.preheader, greeting: t.greeting, body, footer: t.footer });

  const text = [
    t.title,
    "",
    t.greeting,
    t.intro,
    "",
    t.nextTitle,
    ...t.next.map((item, i) => `${i + 1}. ${item}`),
    "",
    `${t.callTitle} ${t.callText}`,
    bookingHref,
    "",
    t.addText,
    "",
    ...signatureText(lang),
  ].join("\n");

  return { subject: t.subject, html, text };
}
