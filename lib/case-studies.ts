import type { SiteLang } from "@/lib/services";

/**
 * Case studies: problem → rozwiązanie → efekt. Liczby w „results” są sprawdzalne — wynikają z działania
 * rozwiązania albo z publicznych stron projektów. Bez zmyślonych statystyk klientów (dopisujemy je, gdy klient je poda).
 * Klient BHP jest anonimowy (bez zgody na nazwę).
 */
type L = Record<SiteLang, string>;

export interface CaseStudy {
  id: string;
  slug: L;
  /** Projekt z lib/projects.ts (zrzuty ekranu, technologie, adres strony); brak = wdrożenie bez publicznych zrzutów. */
  projectId?: string;
  name: L;
  metaTitle: L;
  metaDescription: L;
  client: L;
  scope: L;
  title: L;
  lead: L;
  challenge: Record<SiteLang, string[]>;
  solution: Record<SiteLang, { title: string; text: string }[]>;
  results: { value: L; label: L }[];
  quote?: { text: L; author: string };
  service: { href: L; label: L };
  publishedAt: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "planopia",
    slug: { pl: "planopia-ewidencja-czasu-pracy", en: "planopia-time-tracking-app" },
    projectId: "planopia",
    name: { pl: "Planopia", en: "Planopia" },
    metaTitle: {
      pl: "Planopia: aplikacja do ewidencji czasu pracy — case study",
      en: "Planopia: Time Tracking App — Case Study",
    },
    metaDescription: {
      pl: "Jak zaprojektowałem i zbudowałem Planopię: ewidencja czasu pracy, urlopy i grafik w jednej aplikacji, raport miesięczny jednym kliknięciem.",
      en: "How I designed and built Planopia: time tracking, leave, and schedules in one app, with the monthly report in one click.",
    },
    client: { pl: "Produkt własny (SaaS) dla firm i zespołów", en: "Own product (SaaS) for companies and teams" },
    scope: { pl: "Projekt, aplikacja webowa i mobilna (PWA), asystent AI, utrzymanie", en: "Design, web and mobile app (PWA), AI assistant, maintenance" },
    title: {
      pl: "Planopia: ewidencja czasu pracy, urlopy i grafik zamiast arkuszy",
      en: "Planopia: time tracking, leave, and schedules instead of spreadsheets",
    },
    lead: {
      pl: "Aplikację zaprojektowałem, napisałem i rozwijam sam. Firmy używają jej na co dzień zamiast arkuszy z godzinami i papierowych wniosków urlopowych.",
      en: "I designed, built, and keep developing the app myself. Companies use it every day instead of timesheets and paper leave requests.",
    },
    challenge: {
      pl: [
        "Godziny pracy w kilku arkuszach od kierowników, scalane ręcznie przed wypłatą.",
        "Wnioski urlopowe mailem, SMS-em i na kartkach, a saldo urlopu liczone ręcznie.",
        "Grafik w osobnym pliku i kilku wersjach — zespół nie wie, która jest aktualna.",
      ],
      en: [
        "Working hours in several spreadsheets from managers, merged by hand before payday.",
        "Leave requests by email, text, and on paper, with balances counted by hand.",
        "A schedule in a separate file with several versions — the team doesn't know which is current.",
      ],
    },
    solution: {
      pl: [
        { title: "Rejestracja czasu z telefonu", text: "Start i koniec pracy z telefonu, kodem QR w miejscu pracy albo wpisem z dnia. Nadgodziny liczą się same." },
        { title: "Wnioski urlopowe z akceptacją", text: "Pracownik wybiera dni, przełożony dostaje powiadomienie, a saldo urlopu aktualizuje się po każdym wniosku." },
        { title: "Grafik i zadania w tej samej aplikacji", text: "Zmiany i obsada, tablica zadań i czat zespołu, a asystent AI odpowiada na pytania o dane zespołu." },
        { title: "Raporty dla kadr", text: "Ewidencja każdej osoby i raporty zespołu w PDF i Excelu, jednym kliknięciem na koniec miesiąca." },
      ],
      en: [
        { title: "Time logging from the phone", text: "Start and end from the phone, a QR code at the workplace, or a daily entry. Overtime calculates itself." },
        { title: "Leave requests with approval", text: "The employee picks days, the manager is notified, and the balance updates after every request." },
        { title: "Schedule and tasks in the same app", text: "Shifts and staffing, a task board and team chat, and an AI assistant that answers questions about team data." },
        { title: "Reports for payroll", text: "Each person's timesheet and team reports in PDF and Excel, in one click at month end." },
      ],
    },
    results: [
      { value: { pl: "1 klik", en: "1 click" }, label: { pl: "raport miesięczny w PDF lub Excelu zamiast godzin w arkuszach", en: "monthly report in PDF or Excel instead of hours in spreadsheets" } },
      { value: { pl: "2 min", en: "2 min" }, label: { pl: "od rejestracji do działającego zespołu", en: "from sign-up to a working team" } },
      { value: { pl: "4 role", en: "4 roles" }, label: { pl: "pracownik, przełożony, kadry i administrator", en: "employee, manager, HR, and admin" } },
      { value: { pl: "0 zł", en: "PLN 0" }, label: { pl: "dla zespołów do 5 osób", en: "for teams of up to 5 people" } },
    ],
    quote: {
      text: {
        pl: "Polecam współpracę z panem Michałem, problemy i uwagi rozwiązywane są w błyskawicznym czasie, a sama platforma bardzo przejrzysta i prosta w obsłudze.",
        en: "I recommend working with Michał — issues and feedback are resolved lightning fast, and the platform itself is very clear and easy to use.",
      },
      author: "Klaudia Pawłowska, Główna Księgowa, Halo Rental System",
    },
    service: {
      href: { pl: "/uslugi/aplikacja-ewidencja-czasu-pracy", en: "/en/services/time-tracking-app" },
      label: { pl: "Aplikacja do ewidencji czasu pracy dla Twojej firmy", en: "A time tracking app for your company" },
    },
    publishedAt: "2026-12-01",
  },
  {
    id: "bhp-deadlines",
    slug: { pl: "panel-terminow-szkolen-bhp", en: "health-and-safety-training-deadline-panel" },
    name: { pl: "Panel terminów szkoleń BHP", en: "Safety training deadline panel" },
    metaTitle: {
      pl: "Program do terminów szkoleń BHP: case study z Krakowa",
      en: "Safety Training Deadline Panel — Case Study",
    },
    metaDescription: {
      pl: "Panel, który liczy terminy szkoleń BHP według przepisów, sam przypomina klientom i daje im raport do kontroli PIP. Wdrożenie dla firmy z Krakowa.",
      en: "A panel that calculates safety training deadlines by regulation, reminds clients automatically, and gives them an inspection report.",
    },
    client: { pl: "Firma szkoleniowa BHP z Krakowa (bez podawania nazwy)", en: "Health and safety training company in Krakow (name not disclosed)" },
    scope: { pl: "Analiza procesu, panel dla biura, strona dla klientów, przypomnienia, aplikacja PWA", en: "Process analysis, office panel, client page, reminders, PWA app" },
    title: {
      pl: "Panel terminów BHP: klient wraca na szkolenie, zanim minie termin",
      en: "Safety training panel: clients come back before their deadline",
    },
    lead: {
      pl: "Firma szkoleniowa pilnowała terminów szkoleń swoich klientów ręcznie. Zbudowałem panel, który robi to sam — od wyliczenia terminu, przez przypomnienie, po wybór szkolenia przez klienta.",
      en: "The training company tracked its clients' training deadlines by hand. I built a panel that does it on its own — from calculating the date, through reminders, to the client picking a session.",
    },
    challenge: {
      pl: [
        "Daty ważności szkoleń pracowników klientów w arkuszach — łatwo przegapić firmę, której właśnie mija termin.",
        "Umawianie terminu to seria telefonów i maili, a klient przypomina sobie o szkoleniu w ostatniej chwili.",
        "Klienci dzwonią z pytaniem o stan szkoleń przed kontrolą PIP, a biuro szuka danych w kilku plikach.",
      ],
      en: [
        "Expiry dates for client employees in spreadsheets — easy to miss a company whose deadline is due.",
        "Booking a date takes a series of calls and emails, and clients remember the training at the last minute.",
        "Clients call to ask about training status before a labour inspection, and the office searches several files.",
      ],
    },
    solution: {
      pl: [
        { title: "Terminy liczone według przepisów", text: "Okresy ważności dla grup stanowisk (np. co rok, 3, 5 lub 6 lat) i pierwsze szkolenie okresowe liczą się same od daty ostatniego szkolenia." },
        { title: "Przypomnienia z wyborem terminu", text: "60 i 30 dni przed terminem klient dostaje wiadomość z linkiem do wyboru szkolenia — bez zakładania konta." },
        { title: "Strona dla klienta i raport PIP", text: "Każdy klient widzi stan szkoleń swoich pracowników i pobiera raport do kontroli, a nowego pracownika zgłasza przez formularz." },
        { title: "Lista „na dziś” dla biura", text: "Kto wybrał termin, kto nie odpowiedział i do kogo zadzwonić, plus prognoza szkoleń wygasających w 90 dni." },
      ],
      en: [
        { title: "Deadlines calculated by regulation", text: "Validity periods per job group (e.g. every 1, 3, 5, or 6 years) and the first periodic training calculate themselves from the last training date." },
        { title: "Reminders with date selection", text: "60 and 30 days before the deadline the client gets a message with a link to pick a session — no account needed." },
        { title: "Client page and inspection report", text: "Each client sees their employees' training status, downloads an inspection report, and reports new employees through a form." },
        { title: "A “today” list for the office", text: "Who picked a date, who hasn't replied, and who to call, plus a forecast of trainings expiring in 90 days." },
      ],
    },
    results: [
      { value: { pl: "60 i 30 dni", en: "60 and 30 days" }, label: { pl: "przed terminem klient sam dostaje przypomnienie", en: "before the deadline the client gets a reminder" } },
      { value: { pl: "1 klik", en: "1 click" }, label: { pl: "klient wybiera termin szkolenia z wiadomości", en: "for the client to pick a session from the message" } },
      { value: { pl: "90 dni", en: "90 days" }, label: { pl: "prognoza wygasających szkoleń w panelu", en: "forecast of expiring trainings in the panel" } },
      { value: { pl: "PDF", en: "PDF" }, label: { pl: "raport do kontroli PIP dla klienta bez dzwonienia do biura", en: "inspection report for clients without calling the office" } },
    ],
    service: {
      href: { pl: "/uslugi/system-przypomnien-o-terminach", en: "/en/services/deadline-reminder-system" },
      label: { pl: "System przypomnień o terminach dla Twojej firmy", en: "A deadline reminder system for your company" },
    },
    publishedAt: "2026-12-01",
  },
  {
    id: "agmar",
    slug: { pl: "agmar-strona-z-panelem-cen", en: "agmar-website-with-price-panel" },
    projectId: "agmar-paliwa",
    name: { pl: "AGMAR Paliwa", en: "AGMAR Paliwa" },
    metaTitle: {
      pl: "AGMAR: strona dostawcy paliwa z panelem cen — case study",
      en: "AGMAR: Fuel Supplier Website with a Price Panel — Case Study",
    },
    metaDescription: {
      pl: "Strona dostawcy oleju napędowego, na której cena dnia i telefon są na pierwszym ekranie, a właściciel zmienia cenę sam z telefonu.",
      en: "A diesel supplier website with the daily price and phone number on the first screen, and a panel where the owner updates the price from his phone.",
    },
    client: { pl: "AGMAR — sprzedaż i dostawa oleju napędowego, Śląsk i Małopolska", en: "AGMAR — diesel sales and delivery, Silesia and Lesser Poland" },
    scope: { pl: "Projekt, strona, panel administracyjny, formularz kontaktowy", en: "Design, website, admin panel, contact form" },
    title: {
      pl: "AGMAR: cena dnia na pierwszym ekranie, zmieniana z telefonu w kilka sekund",
      en: "AGMAR: the daily price on the first screen, updated from a phone in seconds",
    },
    lead: {
      pl: "Klient hurtowy chce znać cenę paliwa, zanim zadzwoni. Zaprojektowałem stronę, która pokazuje ją od razu, i panel, w którym właściciel sam ją zmienia.",
      en: "Bulk customers want to know the fuel price before they call. I designed a website that shows it immediately and a panel where the owner updates it himself.",
    },
    challenge: {
      pl: [
        "Cena paliwa zmienia się często, a klient chce ją znać przed telefonem.",
        "Na zwykłej stronie każda zmiana ceny wymaga kontaktu z wykonawcą.",
        "Klienci szukają dostawcy na telefonie, więc najważniejsze informacje muszą być widoczne od razu.",
      ],
      en: [
        "Fuel prices change often, and customers want to know the price before calling.",
        "On a regular website every price change means contacting the developer.",
        "Customers look for a supplier on their phone, so the key information must be visible immediately.",
      ],
    },
    solution: {
      pl: [
        { title: "Cena dnia i telefon na pierwszym ekranie", text: "Data, rodzaj paliwa, cena i numer telefonu widoczne od razu po wejściu, także na telefonie." },
        { title: "Prosty panel cen", text: "Właściciel loguje się, wpisuje nową cenę i zapisuje — strona pokazuje ją od razu, bez programisty." },
        { title: "Oferta i formularz", text: "Opis paliw B7 i B0, obszar dostaw i formularz, którego zapytania trafiają prosto na e-mail." },
      ],
      en: [
        { title: "Daily price and phone on the first screen", text: "Date, fuel type, price, and phone number visible right away, on mobile too." },
        { title: "A simple price panel", text: "The owner logs in, enters the new price, and saves — the site shows it immediately, without a developer." },
        { title: "Offer and contact form", text: "B7 and B0 diesel descriptions, delivery area, and a form whose enquiries go straight to email." },
      ],
    },
    results: [
      { value: { pl: "< 1 min", en: "< 1 min" }, label: { pl: "zmiana ceny dnia z telefonu, bez programisty", en: "to update the daily price from a phone, no developer" } },
      { value: { pl: "1. ekran", en: "1st screen" }, label: { pl: "cena i numer telefonu widoczne od razu po wejściu", en: "price and phone number visible right away" } },
      { value: { pl: "2 województwa", en: "2 regions" }, label: { pl: "obszar dostaw jasno opisany dla klientów", en: "delivery area clearly described for customers" } },
    ],
    service: {
      href: { pl: "/uslugi/strony-internetowe", en: "/en/services/web-development" },
      label: { pl: "Strona internetowa z panelem dla Twojej firmy", en: "A website with a panel for your company" },
    },
    publishedAt: "2026-12-01",
  },
  {
    id: "sweetsteviam",
    slug: { pl: "sweet-steviam-strona-b2b", en: "sweet-steviam-b2b-website" },
    projectId: "sweetsteviam",
    name: { pl: "Sweet Steviam", en: "Sweet Steviam" },
    metaTitle: {
      pl: "Sweet Steviam: strona B2B hurtowni słodzików — case study",
      en: "Sweet Steviam: B2B Sweetener Wholesaler Website — Case Study",
    },
    metaDescription: {
      pl: "Dwujęzyczna strona B2B hurtowni słodzików: katalog z danymi technicznymi, zapytania od producentów z UE i 100/100 w PageSpeed na telefonie.",
      en: "A bilingual B2B website for a sweetener wholesaler: a catalogue with technical data, enquiries from EU producers, and 100/100 on PageSpeed mobile.",
    },
    client: { pl: "Sweet Steviam — hurtownia słodzików dla producentów żywności w Polsce i UE", en: "Sweet Steviam — sweetener wholesaler for food producers in Poland and the EU" },
    scope: { pl: "Projekt, strona PL/EN, katalog produktów, formularz zapytań, optymalizacja szybkości", en: "Design, PL/EN website, product catalogue, enquiry form, speed optimisation" },
    title: {
      pl: "Sweet Steviam: kupiec znajduje specyfikację i od razu pyta o ofertę",
      en: "Sweet Steviam: buyers find the specification and ask for a quote right away",
    },
    lead: {
      pl: "Kupiec z działu rozwoju produktu potrzebuje danych technicznych, zanim zapyta o cenę. Strona daje mu je od razu — po polsku i po angielsku.",
      en: "A product development buyer needs technical data before asking for a price. The website gives it right away — in Polish and English.",
    },
    challenge: {
      pl: [
        "Klienci to firmy spożywcze z Polski i UE, które porównują dostawców po danych technicznych.",
        "Bez specyfikacji na stronie każde zapytanie zaczyna się od maili z pytaniami o parametry.",
        "Kupcy często przeglądają oferty na telefonie, więc strona musi ładować się błyskawicznie.",
      ],
      en: [
        "Customers are food companies from Poland and the EU who compare suppliers by technical data.",
        "Without specifications on the site, every enquiry starts with emails asking about parameters.",
        "Buyers often browse on their phone, so the site has to load instantly.",
      ],
    },
    solution: {
      pl: [
        { title: "Katalog z danymi technicznymi", text: "Każda grupa produktów ma opis, parametry i zastosowania — kupiec ma komplet przed pierwszym kontaktem." },
        { title: "Wersje PL i EN", text: "Strona po polsku i angielsku dla klientów z całej Unii Europejskiej." },
        { title: "Zapytanie ofertowe w jednym kroku", text: "Formularz z ochroną przed spamem prowadzi prosto do zapytania o próbkę, specyfikację albo wycenę." },
        { title: "Szybkość", text: "Lekka strona zoptymalizowana pod telefon: 100/100 wydajności w Google PageSpeed." },
      ],
      en: [
        { title: "Catalogue with technical data", text: "Each product group has a description, parameters, and applications — buyers have everything before first contact." },
        { title: "Polish and English versions", text: "The site in Polish and English for customers across the European Union." },
        { title: "Quote request in one step", text: "A spam-protected form leads straight to a request for a sample, specification, or quote." },
        { title: "Speed", text: "A lightweight site optimised for mobile: 100/100 performance on Google PageSpeed." },
      ],
    },
    results: [
      { value: { pl: "13", en: "13" }, label: { pl: "grup produktów z danymi technicznymi online", en: "product groups with technical data online" } },
      { value: { pl: "100/100", en: "100/100" }, label: { pl: "wydajności w Google PageSpeed na telefonie", en: "performance on Google PageSpeed mobile" } },
      { value: { pl: "PL + EN", en: "PL + EN" }, label: { pl: "dla kupców z Polski i całej UE", en: "for buyers from Poland and across the EU" } },
    ],
    quote: {
      text: {
        pl: "Współpraca z ML Devworks – Michał Lipka była dla mnie wspaniałym doświadczeniem. (…) Jakość prac była znakomita, a finalny efekt przerósł moje oczekiwania.",
        en: "Working with ML Devworks was a great experience. The quality of work was excellent, and the final result exceeded my expectations.",
      },
      author: "Mümtaz Aras (opinia w Google)",
    },
    service: {
      href: { pl: "/uslugi/strony-internetowe", en: "/en/services/web-development" },
      label: { pl: "Strona internetowa B2B dla Twojej firmy", en: "A B2B website for your company" },
    },
    publishedAt: "2026-12-01",
  },
];

export function getCaseStudy(slug: string, lang: SiteLang) {
  return caseStudies.find((item) => item.slug[lang] === slug);
}

export function caseStudyHref(item: CaseStudy, lang: SiteLang) {
  return lang === "pl" ? `/realizacje/${item.slug.pl}` : `/en/case-studies/${item.slug.en}`;
}
