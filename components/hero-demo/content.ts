/** Treść przykładów w hero (PL/EN). Opis działania na przykładowych danych, bez deklaracji oszczędności czasu. */
export type HeroLang = "pl" | "en";
export type SceneId = "enquiry" | "report" | "invoice" | "deadlines" | "integration";

export interface HeroExample {
  scene: SceneId;
  /** Część id w HTML (hero-tab-…, hero-panel-…). */
  id: string;
  tab: string;
  /** Kolejno: co przyszło, co system zapisuje, co wykrywa, co przygotowuje. */
  captions: [string, string, string, string];
  human: string;
  humanText: string;
  /** Decyzje człowieka; każda ma swój skutek. */
  actions: { label: string; result: string }[];
  link: string;
  href: string;
  service: string;
}

export const HERO_EXAMPLES: Record<HeroLang, HeroExample[]> = {
  pl: [
    {
      scene: "enquiry",
      id: "zapytanie",
      tab: "Zapytanie",
      captions: [
        "Nowy e-mail od klienta",
        "Zapisuje w CRM: 40 szt., montaż, termin do końca miesiąca",
        "Wykrywa brak: miejsca montażu",
        "Przygotowuje pytanie do klienta",
      ],
      human: "Handlowiec",
      humanText: "sprawdza szkic i zatwierdza wysyłkę",
      actions: [{ label: "Zatwierdź i wyślij", result: "Wysłane. Zapytanie czeka w CRM na odpowiedź klienta." }],
      link: "Obsługa zapytań: zakres i ceny",
      href: "/uslugi/automatyzacja-zapytan-ofertowych",
      service: "quote_requests",
    },
    {
      scene: "report",
      id: "raport",
      tab: "Raport",
      captions: [
        "Poniedziałek, 7:00: eksport z ERP i plik CSV ze sklepu",
        "Łączy dane po kodzie produktu i liczy sumy",
        "Wykrywa 2 pozycje bez dopasowania w ERP",
        "Przygotowuje raport tygodniowy w Excelu",
      ],
      human: "Kierownik",
      humanText: "sprawdza 2 pozycje i wysyła raport zespołowi",
      actions: [{ label: "Wyślij raport", result: "Raport wysłany do zespołu, z listą 2 pozycji do wyjaśnienia." }],
      link: "Raporty Excel: zakres i ceny",
      href: "/uslugi/automatyzacja-raportow-excel",
      service: "reports_integrations",
    },
    {
      scene: "invoice",
      id: "faktura",
      tab: "Faktura",
      captions: [
        "Nowa faktura w KSeF",
        "Odczytuje dostawcę, kwotę i termin płatności",
        "Wykrywa: kwota inna niż w zamówieniu",
        "Opisuje koszt i przygotowuje go do programu księgowego",
      ],
      human: "Księgowość",
      humanText: "zatwierdza wyjątek, zgodne faktury przechodzą same",
      actions: [{ label: "Zatwierdź", result: "Faktura zatwierdzona i przekazana do programu księgowego." }],
      link: "Faktury i KSeF: zakres i ceny",
      href: "/uslugi/automatyzacja-faktur-ksef",
      service: "invoices",
    },
    {
      scene: "deadlines",
      id: "terminy",
      tab: "Terminy",
      captions: [
        "Szkolenie BHP 3 pracowników klienta wygasa za 30 dni",
        "Wysyła klientowi przypomnienie z wyborem daty",
        "Wykrywa: klient nie odpowiedział od 7 dni",
        "Dodaje go do listy „do kontaktu” w panelu biura",
      ],
      human: "Biuro",
      humanText: "dzwoni tylko do klientów z tej listy",
      actions: [{ label: "Zadzwoń", result: "Termin ustalony z klientem i zapisany w panelu." }],
      link: "Pilnowanie terminów: ceny",
      href: "/uslugi/system-przypomnien-o-terminach",
      service: "deadline_reminders",
    },
    {
      scene: "integration",
      id: "integracja",
      tab: "Integracja",
      captions: [
        "Nowe zamówienie w sklepie",
        "Przenosi zamówienie do ERP i rezerwuje towar",
        "Wykrywa: jednej pozycji brakuje na stanie",
        "Przygotowuje fakturę i list do wysyłki",
      ],
      human: "Obsługa sklepu",
      humanText: "decyduje: częściowa wysyłka albo kontakt z klientem",
      actions: [
        { label: "Wyślij 2 pozycje", result: "Dwie pozycje jadą do klienta, trzecia czeka na dostawę." },
        { label: "Zapytaj klienta", result: "Pytanie wysłane, zamówienie czeka na odpowiedź." },
      ],
      link: "Integracja systemów: ceny",
      href: "/uslugi/integracja-systemow",
      service: "reports_integrations",
    },
  ],
  en: [
    {
      scene: "enquiry",
      id: "enquiry",
      tab: "Enquiry",
      captions: [
        "New email from a customer",
        "Saves to the CRM: 40 units, installation, due by month end",
        "Spots what's missing: the installation site",
        "Drafts a question for the customer",
      ],
      human: "Salesperson",
      humanText: "checks the draft and approves sending",
      actions: [{ label: "Approve and send", result: "Sent. The enquiry waits in the CRM for the customer's reply." }],
      link: "Enquiry handling: pricing",
      href: "/en/services/quote-request-automation",
      service: "quote_requests",
    },
    {
      scene: "report",
      id: "report",
      tab: "Report",
      captions: [
        "Monday, 7:00: an ERP export and a CSV file from the store",
        "Joins the data by product code and checks totals",
        "Spots 2 items with no match in the ERP",
        "Builds the weekly report in Excel",
      ],
      human: "Manager",
      humanText: "checks the 2 items and sends the report to the team",
      actions: [{ label: "Send report", result: "Report sent to the team, with 2 items listed to clarify." }],
      link: "Excel reports: pricing",
      href: "/en/services/excel-report-automation",
      service: "reports_integrations",
    },
    {
      scene: "invoice",
      id: "invoice",
      tab: "Invoice",
      captions: [
        "New invoice in KSeF",
        "Reads the supplier, amount, and due date",
        "Spots: the amount differs from the order",
        "Describes the cost and prepares it for the accounting software",
      ],
      human: "Accounting",
      humanText: "approves the exception; the rest go through on their own",
      actions: [{ label: "Approve", result: "Invoice approved and passed to accounting." }],
      link: "Invoices and KSeF: pricing",
      href: "/en/services/invoice-automation-ksef",
      service: "invoices",
    },
    {
      scene: "deadlines",
      id: "deadlines",
      tab: "Deadlines",
      captions: [
        "Safety training for 3 of a client's employees expires in 30 days",
        "Sends the client a reminder with date options",
        "Spots: the client hasn't replied for 7 days",
        "Adds them to the “follow up” list in the office panel",
      ],
      human: "Office",
      humanText: "only calls clients on that list",
      actions: [{ label: "Call", result: "Date agreed with the client and saved in the panel." }],
      link: "Deadline reminders: pricing",
      href: "/en/services/deadline-reminder-system",
      service: "deadline_reminders",
    },
    {
      scene: "integration",
      id: "integration",
      tab: "Integration",
      captions: [
        "New order in the online store",
        "Moves the order to the ERP and reserves stock",
        "Spots: one item is out of stock",
        "Prepares the invoice and the shipping list",
      ],
      human: "Store staff",
      humanText: "decide: partial shipment or contact the customer",
      actions: [
        { label: "Ship 2 items", result: "Two items are on their way, the third waits for delivery." },
        { label: "Ask the customer", result: "Question sent, the order waits for a reply." },
      ],
      link: "System integration: pricing",
      href: "/en/services/system-integration",
      service: "reports_integrations",
    },
  ],
};

/**
 * Oś czasu sceny: `ms` = ile trwa faza, `caption` = który podpis jest wtedy widoczny.
 * Po ostatniej fazie scena czeka na decyzję człowieka (READY), a po kliknięciu pokazuje skutek (READY + 1).
 * `flights` = które wartości przelatują z dokumentu do systemu w danej fazie (klucze data-from / data-to).
 */
export const TIMELINES: Record<SceneId, { steps: { ms: number; caption: number }[]; flights: Record<number, string[]> }> = {
  enquiry: {
    steps: [
      { ms: 700, caption: 0 },
      { ms: 950, caption: 0 },
      { ms: 1350, caption: 1 },
      { ms: 1250, caption: 2 },
      { ms: 1500, caption: 3 },
    ],
    flights: { 2: ["qty", "scope", "due"] },
  },
  report: {
    steps: [
      { ms: 800, caption: 0 },
      { ms: 800, caption: 1 },
      { ms: 650, caption: 1 },
      { ms: 900, caption: 1 },
      { ms: 1450, caption: 2 },
      { ms: 1200, caption: 3 },
    ],
    flights: { 1: ["s1042", "e1042"], 2: ["s2210", "e2210"], 3: ["s3301", "e3301"], 4: ["s9999", "s7718"] },
  },
  invoice: {
    steps: [
      { ms: 700, caption: 0 },
      { ms: 1000, caption: 1 },
      { ms: 1250, caption: 1 },
      { ms: 1600, caption: 2 },
      { ms: 1300, caption: 3 },
    ],
    flights: { 2: ["supplier", "total", "terms"] },
  },
  deadlines: {
    steps: [
      { ms: 900, caption: 0 },
      { ms: 1500, caption: 1 },
      { ms: 1900, caption: 2 },
      { ms: 1300, caption: 3 },
    ],
    flights: { 3: ["client"] },
  },
  integration: {
    steps: [
      { ms: 800, caption: 0 },
      { ms: 1500, caption: 1 },
      { ms: 1500, caption: 2 },
      { ms: 1500, caption: 3 },
    ],
    flights: { 1: ["order"], 3: ["invoice", "parcel"] },
  },
};
