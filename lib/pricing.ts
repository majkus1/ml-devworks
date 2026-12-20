import type { SiteLang } from "@/lib/services";

/**
 * Cennik w jednym miejscu: strona /cennik (+ /en/pricing), llms.txt i testy spójności.
 * Każda cena dotyczy określonego zakresu. Źródła: strony usług (lib/service-pages.ts), rozwiązania branżowe
 * (lib/solutions.ts) i wpis o wdrożeniu AI (agent AI, integracja kilku systemów). Zmieniając cenę, zmień ją też tam.
 */

export interface PriceRow {
  name: Record<SiteLang, string>;
  scope: Record<SiteLang, string>;
  price: Record<SiteLang, string>;
  time: Record<SiteLang, string>;
  href: Record<SiteLang, string>;
}

export interface PriceGroup {
  id: string;
  title: Record<SiteLang, string>;
  rows: PriceRow[];
}

const L = (pl: string, en: string) => ({ pl, en });

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: "automatyzacje",
    title: L("Automatyzacje i integracje", "Automation and integrations"),
    rows: [
      {
        name: L("Automatyzacja jednego procesu", "Automating one process"),
        scope: L("np. zapytania do CRM, faktury z maila, raport, przepisywanie danych", "e.g. enquiries to a CRM, invoices from email, a report, copying data"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("3–14 dni roboczych", "3–14 business days"),
        href: L("/uslugi/automatyzacja-i-ai", "/en/services/automation-and-ai"),
      },
      {
        name: L("Obsługa zapytań: przyjęcie zgłoszenia", "Enquiry handling: receiving the request"),
        scope: L("zapytania z maila i formularza w CRM, potwierdzenie dla klienta, zadanie dla handlowca", "requests from email and forms in the CRM, confirmation for the customer, task for sales"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("3–14 dni roboczych", "3–14 business days"),
        href: L("/uslugi/automatyzacja-zapytan-ofertowych", "/en/services/quote-request-automation"),
      },
      {
        name: L("Obsługa zapytań: wycena z cennika", "Enquiry handling: price-list quoting"),
        scope: L("odczyt zapytań przez AI, kalkulacja z cennika, oferta PDF, przypomnienia", "AI reading of requests, price-list calculation, PDF quote, reminders"),
        price: L("zwykle 6 000–12 000 zł netto", "usually PLN 6,000–12,000 net"),
        time: L("po analizie cennika", "after reviewing your price list"),
        href: L("/uslugi/automatyzacja-zapytan-ofertowych", "/en/services/quote-request-automation"),
      },
      {
        name: L("Automatyzacja raportu Excel", "Excel report automation"),
        scope: L("import z kilku plików lub eksportów ERP, łączenie, kontrola sum, lista wyjątków", "import from several files or ERP exports, matching, total checks, exception list"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("3–14 dni roboczych", "3–14 business days"),
        href: L("/uslugi/automatyzacja-raportow-excel", "/en/services/excel-report-automation"),
      },
      {
        name: L("Faktury i KSeF", "Invoices and KSeF"),
        scope: L("pobieranie z KSeF i maila, odczyt i opis kosztów, przekazanie do programu księgowego", "collecting from KSeF and email, reading and describing costs, handover to accounting software"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("1–2 tygodnie", "1–2 weeks"),
        href: L("/uslugi/automatyzacja-faktur-ksef", "/en/services/invoice-automation-ksef"),
      },
      {
        name: L("Przypomnienia o terminach", "Deadline reminders"),
        scope: L("terminy szkoleń, przeglądów lub umów klientów, przypomnienia z wyborem daty", "client training, inspection, or contract deadlines, reminders with date choice"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("1–2 tygodnie", "1–2 weeks"),
        href: L("/uslugi/system-przypomnien-o-terminach", "/en/services/deadline-reminder-system"),
      },
      {
        name: L("System zapisów na zajęcia", "Class enrolment system"),
        scope: L("formularz, lekcja próbna, pytanie o decyzję, odrabianie zajęć", "form, trial lesson, decision follow-up, make-up classes"),
        price: L("od 2 500 zł netto", "from PLN 2,500 net"),
        time: L("około tygodnia", "about a week"),
        href: L("/uslugi/system-zapisow-na-zajecia", "/en/services/class-enrollment-system"),
      },
      {
        name: L("Integracja kilku systemów", "Integrating several systems"),
        scope: L("np. sklep ↔ ERP ↔ program do faktur, CRM, raporty", "e.g. store ↔ ERP ↔ invoicing software, CRM, reports"),
        price: L("zwykle 8 000–18 000 zł netto", "usually PLN 8,000–18,000 net"),
        time: L("3–6 tygodni", "3–6 weeks"),
        href: L("/uslugi/integracja-systemow", "/en/services/system-integration"),
      },
      {
        name: L("Agent AI z bazą wiedzy firmy", "AI agent with a company knowledge base"),
        scope: L("odpowiedzi na pytania klientów lub zespołu na podstawie Twoich dokumentów, z eskalacją do człowieka", "answers for customers or the team based on your documents, with escalation to a person"),
        price: L("od ok. 8 000 zł netto", "from about PLN 8,000 net"),
        time: L("2–4 tygodnie", "2–4 weeks"),
        href: L("/uslugi/automatyzacja-i-ai", "/en/services/automation-and-ai"),
      },
    ],
  },
  {
    id: "aplikacje",
    title: L("Aplikacje i panele", "Apps and portals"),
    rows: [
      {
        name: L("Aplikacja webowa lub panel (MVP)", "Web app or portal (MVP)"),
        scope: L("panel klienta, system wewnętrzny, role, raporty, powiadomienia", "customer portal, internal system, roles, reports, notifications"),
        price: L("od 12 000 zł netto", "from PLN 12,000 net"),
        time: L("2–8 tygodni", "2–8 weeks"),
        href: L("/uslugi/aplikacje-internetowe-i-mobilne", "/en/services/web-and-mobile-applications"),
      },
      {
        name: L("Aplikacja mobilna (MVP)", "Mobile app (MVP)"),
        scope: L("iOS i Android, praca offline, panel administracyjny, publikacja w sklepach", "iOS and Android, offline mode, admin panel, store publishing"),
        price: L("od 12 000 zł netto", "from PLN 12,000 net"),
        time: L("3–8 tygodni", "3–8 weeks"),
        href: L("/uslugi/aplikacje-mobilne-dla-firm", "/en/services/mobile-apps-for-companies"),
      },
      {
        name: L("Ewidencja czasu pracy na zamówienie", "Custom time tracking system"),
        scope: L("Twoje zasady rozliczania, role, raporty i integracje (gotowa Planopia: darmowy plan do 5 osób)", "your rules, roles, reports, and integrations (ready-made Planopia: free plan for up to 5 people)"),
        price: L("od 12 000 zł netto", "from PLN 12,000 net"),
        time: L("3–6 tygodni", "3–6 weeks"),
        href: L("/uslugi/aplikacja-ewidencja-czasu-pracy", "/en/services/time-tracking-app"),
      },
      {
        name: L("Aplikacja dla firmy budowlanej", "App for construction companies"),
        scope: L("pierwszy moduł: zlecenia, aplikacja dla ekip, protokoły odbioru", "first module: jobs, crew app, sign-off reports"),
        price: L("od 12 000 zł netto", "from PLN 12,000 net"),
        time: L("4–8 tygodni", "4–8 weeks"),
        href: L("/uslugi/aplikacja-dla-firmy-budowlanej", "/en/services/construction-company-app"),
      },
    ],
  },
  {
    id: "strony",
    title: L("Strony, sklepy i rezerwacje", "Websites, stores, and bookings"),
    rows: [
      {
        name: L("Strona firmowa", "Business website"),
        scope: L("projekt pod Twoich klientów, techniczne SEO, formularz do skrzynki lub CRM", "designed for your customers, technical SEO, form to your inbox or CRM"),
        price: L("od 3 500 zł netto", "from PLN 3,500 net"),
        time: L("1–3 tygodnie", "1–3 weeks"),
        href: L("/uslugi/strony-internetowe", "/en/services/web-development"),
      },
      {
        name: L("System rezerwacji online", "Online booking system"),
        scope: L("kalendarz dostępności, przypomnienia, płatności i panel (zakres zależny od potrzeb)", "availability calendar, reminders, payments, and a panel (scope depends on needs)"),
        price: L("od 6 000 zł netto", "from PLN 6,000 net"),
        time: L("1–4 tygodnie", "1–4 weeks"),
        href: L("/uslugi/systemy-rezerwacji-online", "/en/services/online-booking-systems"),
      },
      {
        name: L("Sklep internetowy", "Online store"),
        scope: L("katalog, płatności, wysyłki, integracje", "catalogue, payments, shipping, integrations"),
        price: L("od 7 000 zł netto", "from PLN 7,000 net"),
        time: L("2–4 tygodnie", "2–4 weeks"),
        href: L("/uslugi/sklepy-internetowe-systemy-rezerwacji", "/en/services/online-stores-booking-systems"),
      },
    ],
  },
  {
    id: "techniczne",
    title: L("Wdrożenia, naprawy i utrzymanie", "Deployment, fixes, and maintenance"),
    rows: [
      {
        name: L("Wdrożenie DevOps i chmura", "DevOps and cloud deployment"),
        scope: L("CI/CD, hosting, kopie zapasowe, monitoring", "CI/CD, hosting, backups, monitoring"),
        price: L("od 4 500 zł netto", "from PLN 4,500 net"),
        time: L("2–10 dni roboczych", "2–10 business days"),
        href: L("/uslugi/devops-wdrozenia", "/en/services/devops-deployment"),
      },
      {
        name: L("Naprawy, optymalizacja i SEO", "Fixes, optimisation, and SEO"),
        scope: L("diagnoza, poprawki, szybkość strony, techniczne SEO", "diagnosis, fixes, page speed, technical SEO"),
        price: L("od 1 500 zł netto", "from PLN 1,500 net"),
        time: L("diagnoza w 1–3 dni", "diagnosis in 1–3 days"),
        href: L("/uslugi/naprawa-optymalizacja-utrzymanie", "/en/services/fixes-optimization-maintenance"),
      },
    ],
  },
];

/** Od czego zależy cena — te same czynniki w cenniku, FAQ i llms.txt. */
export const PRICE_FACTORS: Record<SiteLang, string[]> = {
  pl: [
    "Liczba systemów do połączenia i to, czy mają API, czy trzeba korzystać z eksportu plików.",
    "Liczba wyjątków i reguł, np. nietypowe pozycje w cenniku albo różne zasady dla klientów.",
    "Czy potrzebny jest panel dla zespołu, role i raporty, czy wystarczy automatyzacja w tle.",
    "Udział AI: odczyt dokumentów i tekstu kosztuje więcej niż przenoszenie danych o stałym układzie.",
    "Wymagania dotyczące danych: dostęp tylko do odczytu, logi, kopie zapasowe, umowa powierzenia.",
  ],
  en: [
    "How many systems need connecting and whether they have an API or require file exports.",
    "The number of exceptions and rules, e.g. unusual price-list items or different terms per customer.",
    "Whether the team needs a panel, roles, and reports, or a background automation is enough.",
    "The share of AI: reading documents and text costs more than moving data with a fixed layout.",
    "Data requirements: read-only access, logs, backups, a data processing agreement.",
  ],
};
