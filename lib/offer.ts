/**
 * Jedno źródło prawdy dla obietnic sprzedażowych, używane na stronie, w asystencie AI, w meta opisach i mailach.
 * Zmieniając warunki oferty, zmieniaj je tutaj (i w testach: tests/consistency.spec.ts).
 *
 * DO POTWIERDZENIA PRZEZ WŁAŚCICIELA PRZED PUBLIKACJĄ: czy 2–5 dni liczy się od otrzymania opisu,
 * czy od uzupełnienia brakujących informacji. Obecnie: od otrzymania opisu.
 */

export const OFFER = {
  pl: {
    /** Pełna zasada: propozycja zawsze, prototyp warunkowo. */
    rule: "W ciągu 2–5 dni od otrzymania opisu wracam z propozycją rozwiązania. Jeśli da się ją pokazać na prostym przykładzie, przygotowuję bezpłatny prototyp.",
    /** Krótka forma do meta opisów i list. */
    short: "Propozycja w 2–5 dni, bezpłatny prototyp, gdy to możliwe",
    proposalTime: "2–5 dni",
    proposalLabel: "do propozycji rozwiązania",
    simplePrice: "od 2 500 zł netto",
    simplePriceLabel: "proste wdrożenie, cena znana przed startem",
    ctaPrimary: "Opisz proces do wyceny",
    ctaNav: "Opisz proces",
    ctaAssistant: "Zapytaj asystenta AI",
  },
  en: {
    rule: "Within 2–5 days of receiving your description I come back with a proposed solution. If it can be shown on a simple example, I build a free prototype.",
    short: "Proposal in 2–5 days, free prototype where possible",
    proposalTime: "2–5 days",
    proposalLabel: "to a proposed solution",
    simplePrice: "from PLN 2,500 net",
    simplePriceLabel: "simple implementation, price agreed before we start",
    ctaPrimary: "Describe a process for a quote",
    ctaNav: "Describe a process",
    ctaAssistant: "Ask the AI assistant",
  },
} as const;

/** Terminy dla tego samego zakresu w każdym miejscu (cennik, proces, usługi). */
export const TIMELINES = {
  pl: { automation: "3–14 dni roboczych", webApp: "2–8 tygodni", mobileApp: "3–8 tygodni" },
  en: { automation: "3–14 business days", webApp: "2–8 weeks", mobileApp: "3–8 weeks" },
} as const;

/** Ceny automatyzacji zapytań: przyjęcie zgłoszenia ≠ pełna kalkulacja z cennika. */
export const QUOTE_PRICING = {
  pl: { intake: "od 2 500 zł netto", intakeScope: "przyjęcie zgłoszenia i utworzenie zadania", calc: "zwykle 6 000–12 000 zł netto", calcScope: "kalkulacja z cennika, oferta PDF i przypomnienia" },
  en: { intake: "from PLN 2,500 net", intakeScope: "receiving the request and creating a task", calc: "usually PLN 6,000–12,000 net", calcScope: "price-list calculation, PDF quote, and reminders" },
} as const;
