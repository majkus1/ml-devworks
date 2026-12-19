/**
 * Realizacje: jedno źródło danych dla kart na stronie głównej, strony „Programista Kraków” i case studies.
 */
interface TechIcon {
  name: string;
}

export interface Project {
  id: string;
  name: {
    pl: string;
    en: string;
  };
  url: string;
  shortDescription: {
    pl: string;
    en: string;
  };
  longDescription: {
    pl: string;
    en: string;
  };
  /** 3–4 krótkie punkty „co zrobiłem” w oknie szczegółów. */
  highlights: {
    pl: string[];
    en: string[];
  };
  /** Dwa efekty w liczbach na karcie (tylko sprawdzalne fakty). */
  results: { value: { pl: string; en: string }; label: { pl: string; en: string } }[];
  /** Opinia klienta, jeśli jest publiczna. */
  quote?: { text: { pl: string; en: string }; author: string };
  technologies: TechIcon[];
  images?: string[];
  inDevelopment: boolean;
  /** Produkt własny (nie wdrożenie na zlecenie klienta). */
  ownProduct?: boolean;
  projectType: {
    pl: string;
    en: string;
  };
}

// Liczby w „results” są sprawdzalne: wynikają z działania rozwiązania albo z publicznych stron projektów (bez zmyślonych wyników klientów).
export const projects: Project[] = [
  {
    id: "planopia",
    name: { pl: "Planopia", en: "Planopia" },
    url: "https://planopia.pl",
    shortDescription: {
      pl: "Firmy zamieniły arkusze z godzinami i papierowe wnioski urlopowe na jedną aplikację. Raport na koniec miesiąca powstaje jednym kliknięciem.",
      en: "Companies replaced timesheets and paper leave requests with one app. The month-end report takes one click.",
    },
    longDescription: {
      pl: "Problem: godziny w kilku arkuszach, wnioski urlopowe mailem i SMS-em, a saldo urlopu liczone ręcznie. Rozwiązanie: pracownicy wpisują czas i składają wnioski z telefonu, przełożony zatwierdza je w jednym miejscu, a saldo i raporty liczą się same.",
      en: "Problem: hours in several spreadsheets, leave requests by email and text, and leave balances counted by hand. Solution: employees log time and request leave from their phone, managers approve in one place, and balances and reports calculate themselves.",
    },
    highlights: {
      pl: ["Koniec zbierania i scalania arkuszy od kierowników", "Saldo urlopu liczy się samo po każdym wniosku", "Grafik, zadania i asystent AI w tej samej aplikacji", "Darmowy plan dla zespołów do 5 osób"],
      en: ["No more collecting and merging spreadsheets from managers", "Leave balance updates itself after every request", "Schedule, tasks, and AI assistant in the same app", "Free plan for teams of up to 5 people"],
    },
    results: [
      { value: { pl: "1 klik", en: "1 click" }, label: { pl: "raport miesięczny w PDF lub Excelu zamiast godzin w arkuszach", en: "monthly report in PDF or Excel instead of hours in spreadsheets" } },
      { value: { pl: "2 min", en: "2 min" }, label: { pl: "od rejestracji do działającego zespołu", en: "from sign-up to a working team" } },
    ],
    quote: {
      text: {
        pl: "Polecam współpracę z panem Michałem, problemy i uwagi rozwiązywane są w błyskawicznym czasie, a sama platforma bardzo przejrzysta i prosta w obsłudze.",
        en: "Issues and feedback are resolved lightning fast, and the platform itself is very clear and easy to use.",
      },
      author: "Klaudia Pawłowska, Główna Księgowa, Halo Rental System",
    },
    technologies: [{ name: "Next.js" }, { name: "React" }, { name: "Node.js" }, { name: "MongoDB" }, { name: "OpenAI" }],
    images: [
      "/realizacje/planopia-home-2026-10-desktop.webp",
      "/realizacje/planopia-app-dashboard.webp",
      "/realizacje/planopia-app-schedule.webp",
      "/realizacje/planopia-app-dashboard-stats.webp",
      "/realizacje/planopia-app-leave-approve.webp",
      "/realizacje/planopia-app-board.webp",
      "/realizacje/planopia-home-2026-10-mobile.webp",
    ],
    inDevelopment: false,
    ownProduct: true,
    projectType: { pl: "Aplikacja SaaS", en: "SaaS app" },
  },
  {
    id: "agmar-paliwa",
    name: { pl: "AGMAR Paliwa", en: "AGMAR Paliwa" },
    url: "https://agmar-paliwa.pl",
    shortDescription: {
      pl: "Klient od razu po wejściu widzi dzisiejszą cenę paliwa i numer telefonu, a właściciel zmienia cenę sam z telefonu — bez czekania na informatyka.",
      en: "Customers see today's fuel price and the phone number as soon as they land, and the owner updates the price from his phone — without waiting for a developer.",
    },
    longDescription: {
      pl: "Problem: cena paliwa zmienia się często, a klient chce ją znać, zanim zadzwoni. Zmiana ceny na zwykłej stronie wymaga kontaktu z wykonawcą. Rozwiązanie: prosty panel, w którym właściciel wpisuje cenę dnia, i strona, która pokazuje ją razem z telefonem na pierwszym ekranie.",
      en: "Problem: fuel prices change often, and customers want to know the price before they call. Changing it on a regular website means contacting the developer. Solution: a simple panel where the owner enters the daily price, and a site that shows it with the phone number on the first screen.",
    },
    highlights: {
      pl: ["Cena dnia zmieniana samodzielnie, bez programisty", "Cena i telefon na pierwszym ekranie, także na telefonie", "Zapytania z formularza prosto na e-mail", "Oferta dla klientów ze Śląska i Małopolski"],
      en: ["Daily price updated without a developer", "Price and phone number on the first screen, on mobile too", "Form enquiries straight to email", "Offer for customers in Silesia and Lesser Poland"],
    },
    results: [
      { value: { pl: "< 1 min", en: "< 1 min" }, label: { pl: "zmiana ceny dnia z telefonu, bez programisty", en: "to update the daily price from a phone, no developer" } },
      { value: { pl: "1. ekran", en: "1st screen" }, label: { pl: "cena i numer telefonu widoczne od razu po wejściu", en: "price and phone number visible right away" } },
    ],
    technologies: [{ name: "Next.js" }, { name: "React" }, { name: "Node.js" }, { name: "MongoDB" }, { name: "JWT" }],
    images: [
      "/realizacje/agmar-home-desktop.webp",
      "/realizacje/agmar-firma-desktop.webp",
      "/realizacje/agmar-oferta-desktop.webp",
      "/realizacje/agmar-home-mobile.webp",
    ],
    inDevelopment: false,
    projectType: { pl: "Strona z panelem", en: "Website with a panel" },
  },
  {
    id: "sweetsteviam",
    name: { pl: "Sweet Steviam", en: "Sweet Steviam" },
    url: "https://sweetsteviam.com",
    shortDescription: {
      pl: "Kupcy z firm spożywczych w Polsce i UE sami znajdują specyfikacje słodzików i od razu wysyłają zapytanie ofertowe — po polsku albo angielsku.",
      en: "Buyers from food companies in Poland and the EU find sweetener specifications themselves and send a quote request straight away — in Polish or English.",
    },
    longDescription: {
      pl: "Problem: kupiec z działu rozwoju produktu potrzebuje danych technicznych, zanim w ogóle zapyta o cenę. Rozwiązanie: katalog z danymi technicznymi każdej grupy produktów, wersja angielska dla klientów z UE i bardzo szybka strona, która prowadzi prosto do zapytania.",
      en: "Problem: a product development buyer needs technical data before even asking for a price. Solution: a catalogue with technical data for every product group, an English version for EU customers, and a very fast site that leads straight to an enquiry.",
    },
    highlights: {
      pl: ["Dane techniczne dostępne bez pisania maila", "Wersje PL i EN dla klientów z całej UE", "Formularz zapytań z ochroną przed spamem", "100/100 wydajności w Google PageSpeed na telefonie"],
      en: ["Technical data available without emailing", "Polish and English versions for EU customers", "Enquiry form with spam protection", "100/100 performance in Google PageSpeed on mobile"],
    },
    results: [
      { value: { pl: "13", en: "13" }, label: { pl: "grup produktów z danymi technicznymi online", en: "product groups with technical data online" } },
      { value: { pl: "100/100", en: "100/100" }, label: { pl: "wydajności w Google PageSpeed na telefonie", en: "performance in Google PageSpeed on mobile" } },
    ],
    technologies: [{ name: "HTML" }, { name: "CSS" }, { name: "PHP" }],
    images: [
      "/realizacje/sweetsteviam-home-desktop.webp",
      "/realizacje/sweetsteviam-products-desktop.webp",
      "/realizacje/sweetsteviam-home-mobile.webp",
      "/sweetsteviam-page-speed.webp",
    ],
    inDevelopment: false,
    projectType: { pl: "Strona B2B", en: "B2B website" },
  },
  {
    id: "czatsportowy",
    name: { pl: "Czat Sportowy", en: "Sports Chat" },
    url: "https://czatsportowy.pl",
    shortDescription: {
      pl: "Kibice dostają analizy meczów wyjaśnione prostym językiem i odpowiedzi asystenta AI w kilka sekund — po polsku i angielsku.",
      en: "Fans get match analysis explained in plain language and answers from an AI assistant within seconds — in Polish and English.",
    },
    longDescription: {
      pl: "Problem: statystyki meczów są rozproszone i trudne do zrozumienia dla zwykłego kibica. Rozwiązanie: model liczy dane z tysięcy meczów, a AI tłumaczy wynik po ludzku i odpowiada na pytania jak rozmówca, który zna każdy mecz.",
      en: "Problem: match statistics are scattered and hard for an ordinary fan to understand. Solution: a model processes data from thousands of matches, and AI explains the result in plain words and answers questions like someone who knows every match.",
    },
    highlights: {
      pl: ["Asystent AI, który zna dzisiejsze mecze i wiadomości", "Analizy wyjaśnione prostym językiem", "Czat na żywo i poranny raport na e-mail", "Konta, plany i wersje PL/EN"],
      en: ["An AI assistant that knows today's matches and news", "Analysis explained in plain language", "Live chat and a morning email report", "Accounts, plans, and PL/EN versions"],
    },
    results: [
      { value: { pl: "sekundy", en: "seconds" }, label: { pl: "na odpowiedź asystenta AI o każdym meczu", en: "for the AI assistant to answer about any match" } },
      { value: { pl: "PL + EN", en: "PL + EN" }, label: { pl: "od startu, dla kibiców w Polsce i za granicą", en: "from launch, for fans in Poland and abroad" } },
    ],
    technologies: [{ name: "Next.js" }, { name: "Node.js" }, { name: "MongoDB" }, { name: "Redis" }, { name: "Socket.IO" }, { name: "OpenAI" }],
    images: [
      "/realizacje/czatsportowy-home-desktop.webp",
      "/realizacje/czatsportowy-features-desktop.webp",
      "/realizacje/czatsportowy-home-mobile.webp",
    ],
    inDevelopment: true,
    ownProduct: true,
    projectType: { pl: "Aplikacja z AI", en: "AI app" },
  },
];

