"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon, MailIcon, SparkIcon, UserIcon } from "@/components/ui/icons";

interface HeroWorkflowProps {
  lang?: "pl" | "en";
}

interface Example {
  id: string;
  tab: string;
  inbox: string;
  time: string;
  message: string;
  saved: string;
  missing: string;
  draft: string;
  human: string;
  humanText: string;
  approve: string;
  link: string;
  href: string;
  service: string;
}

/**
 * Przykłady w hero (zakładki): zapytanie, raport, faktura, terminy, integracja — co robi system, a gdzie decyduje człowiek.
 * Wszystkie panele są w HTML (nieaktywne z atrybutem hidden), więc czytają je czytniki ekranu i wyszukiwarki.
 * Bez deklaracji oszczędności czasu — to opis działania, nie pomiar.
 */
export default function HeroWorkflow({ lang = "pl" }: HeroWorkflowProps) {
  const isPl = lang === "pl";
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const title = isPl ? "Przykłady automatyzacji" : "Automation examples";
  const systemLabel = isPl ? "System" : "System";

  const examples: Example[] = isPl
    ? [
        {
          id: "zapytanie",
          tab: "Zapytanie",
          inbox: "Nowy e-mail od klienta",
          time: "09:12",
          message: "„Dzień dobry, proszę o wycenę 40 szt. z montażem do końca miesiąca.”",
          saved: "Zapisuje w CRM: 40 szt., montaż, termin do końca miesiąca",
          missing: "Wykrywa brak: miejsca montażu",
          draft: "Przygotowuje pytanie do klienta: „Gdzie ma się odbyć montaż?”",
          human: "Handlowiec",
          humanText: "sprawdza szkic i zatwierdza wysyłkę",
          approve: "Zatwierdź i wyślij",
          link: "Obsługa zapytań: zakres i ceny",
          href: "/uslugi/automatyzacja-zapytan-ofertowych",
          service: "quote_requests",
        },
        {
          id: "raport",
          tab: "Raport",
          inbox: "Eksport z ERP i plik CSV ze sklepu",
          time: "pon. 7:00",
          message: "Sprzedaż z ostatniego tygodnia i aktualne stany magazynowe.",
          saved: "Łączy dane po kodzie produktu i liczy sumy",
          missing: "Wykrywa 2 pozycje bez dopasowania w ERP",
          draft: "Przygotowuje raport tygodniowy w Excelu",
          human: "Kierownik",
          humanText: "sprawdza 2 pozycje i wysyła raport zespołowi",
          approve: "Wyślij raport",
          link: "Automatyzacje i integracje: zakres i ceny",
          href: "/uslugi/automatyzacja-i-ai",
          service: "reports_integrations",
        },
        {
          id: "faktura",
          tab: "Faktura",
          inbox: "Nowa faktura w KSeF",
          time: "11:40",
          message: "Faktura od dostawcy materiałów, 4 182,00 zł brutto.",
          saved: "Odczytuje dostawcę, kwotę i termin płatności",
          missing: "Wykrywa: kwota inna niż w zamówieniu",
          draft: "Opisuje koszt i przygotowuje go do programu księgowego",
          human: "Księgowość",
          humanText: "zatwierdza wyjątek, zgodne faktury przechodzą same",
          approve: "Zatwierdź",
          link: "Faktury i KSeF: zakres i ceny",
          href: "/uslugi/automatyzacja-faktur-ksef",
          service: "invoices",
        },
        {
          id: "terminy",
          tab: "Terminy",
          inbox: "Terminy szkoleń klientów",
          time: "codziennie 6:00",
          message: "Szkolenie okresowe BHP 3 pracowników klienta wygasa za 30 dni.",
          saved: "Wylicza termin i wysyła klientowi przypomnienie z wyborem daty",
          missing: "Wykrywa: klient nie odpowiedział od 7 dni",
          draft: "Dodaje go do listy „do kontaktu” w panelu biura",
          human: "Biuro",
          humanText: "dzwoni tylko do klientów z tej listy",
          approve: "Zadzwoń",
          link: "Przypomnienia o terminach: zakres i ceny",
          href: "/uslugi/system-przypomnien-o-terminach",
          service: "deadline_reminders",
        },
        {
          id: "integracja",
          tab: "Integracja",
          inbox: "Nowe zamówienie w sklepie",
          time: "14:05",
          message: "Zamówienie nr 1042: 3 pozycje, dostawa kurierem, faktura na firmę.",
          saved: "Przenosi zamówienie do ERP i rezerwuje towar",
          missing: "Wykrywa: jednej pozycji brakuje na stanie",
          draft: "Przygotowuje fakturę w programie do faktur i list do wysyłki",
          human: "Obsługa sklepu",
          humanText: "decyduje: częściowa wysyłka albo kontakt z klientem",
          approve: "Zdecyduj",
          link: "Integracja systemów: od czego zacząć i ceny",
          href: "/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac",
          service: "reports_integrations",
        },
      ]
    : [
        {
          id: "enquiry",
          tab: "Enquiry",
          inbox: "New email from a customer",
          time: "09:12",
          message: "“Hello, could you quote 40 units with installation by the end of the month?”",
          saved: "Saves to the CRM: 40 units, installation, due by month end",
          missing: "Spots what's missing: the installation site",
          draft: "Drafts a question for the customer: “Where should the installation take place?”",
          human: "Salesperson",
          humanText: "checks the draft and approves sending",
          approve: "Approve and send",
          link: "Enquiry handling: scope and pricing",
          href: "/en/services/quote-request-automation",
          service: "quote_requests",
        },
        {
          id: "report",
          tab: "Report",
          inbox: "ERP export and a CSV file from the store",
          time: "Mon 7:00",
          message: "Last week's sales and current stock levels.",
          saved: "Joins the data by product code and checks totals",
          missing: "Spots 2 items with no match in the ERP",
          draft: "Builds the weekly report in Excel",
          human: "Manager",
          humanText: "checks the 2 items and sends the report to the team",
          approve: "Send report",
          link: "Automation and integrations: scope and pricing",
          href: "/en/services/automation-and-ai",
          service: "reports_integrations",
        },
        {
          id: "invoice",
          tab: "Invoice",
          inbox: "New invoice in KSeF",
          time: "11:40",
          message: "An invoice from a materials supplier, PLN 4,182.00 gross.",
          saved: "Reads the supplier, amount, and due date",
          missing: "Spots: the amount differs from the order",
          draft: "Describes the cost and prepares it for the accounting software",
          human: "Accounting",
          humanText: "approves the exception; matching invoices go through on their own",
          approve: "Approve",
          link: "Invoices and KSeF: scope and pricing",
          href: "/en/services/invoice-automation-ksef",
          service: "invoices",
        },
        {
          id: "deadlines",
          tab: "Deadlines",
          inbox: "Client training deadlines",
          time: "daily 6:00",
          message: "Periodic safety training for 3 of a client's employees expires in 30 days.",
          saved: "Calculates the deadline and sends the client a reminder with date options",
          missing: "Spots: the client hasn't replied for 7 days",
          draft: "Adds them to the “follow up” list in the office panel",
          human: "Office",
          humanText: "only calls clients on that list",
          approve: "Call",
          link: "Deadline reminders: scope and pricing",
          href: "/en/services/deadline-reminder-system",
          service: "deadline_reminders",
        },
        {
          id: "integration",
          tab: "Integration",
          inbox: "New order in the online store",
          time: "14:05",
          message: "Order no. 1042: 3 items, courier delivery, company invoice.",
          saved: "Moves the order to the ERP and reserves stock",
          missing: "Spots: one item is out of stock",
          draft: "Prepares the invoice in the invoicing software and the shipping list",
          human: "Store staff",
          humanText: "decide: partial shipment or contact the customer",
          approve: "Decide",
          link: "System integration: where to start and pricing",
          href: "/en/blog/business-system-integration-api-crm-erp-how-to-start",
          service: "reports_integrations",
        },
      ];

  // Strzałki w lewo/prawo przełączają zakładki (wzorzec ARIA Tabs).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + examples.length) % examples.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const Connector = ({ delay = "" }: { delay?: string }) => (
    <div className="relative mx-auto my-2 h-6 w-px overflow-hidden bg-ink/10" aria-hidden="true">
      <span className={`absolute inset-x-0 top-0 h-[200%] animate-flow bg-gradient-to-b from-transparent via-primary to-transparent motion-reduce:animate-none ${delay}`} />
    </div>
  );

  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none" aria-labelledby="hero-example-title">
      <div className="relative rounded-2xl border border-ink/10 bg-paper p-5 md:p-6">
        <div>
          <figcaption id="hero-example-title" className="font-display text-lg font-semibold text-ink">
            {title}
          </figcaption>
          {/* Pięć zakładek: pod tytułem, zawijają się na wąskim ekranie (bez przewijania w bok). */}
          <div role="tablist" aria-label={title} className="mt-3 flex flex-wrap gap-1 rounded-xl border border-ink/10 bg-ink/[0.03] p-1">
            {examples.map((example, index) => (
              <button
                key={example.id}
                ref={(el) => {
                  tabsRef.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`hero-tab-${example.id}`}
                aria-selected={active === index}
                aria-controls={`hero-panel-${example.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active === index ? "bg-primary text-paper" : "text-ink-soft hover:text-ink"
                }`}
              >
                {example.tab}
              </button>
            ))}
          </div>
        </div>

        {examples.map((example, index) => (
          <div key={example.id} role="tabpanel" id={`hero-panel-${example.id}`} aria-labelledby={`hero-tab-${example.id}`} hidden={active !== index}>
            <ol className="mt-4 list-none p-0">
              <li className="rounded-2xl border border-ink/[0.08] bg-ink/[0.03] p-4">
                <p className="flex items-center gap-2 text-xs font-medium text-muted">
                  <MailIcon size={15} className="text-ink-soft" aria-hidden="true" />
                  {example.inbox}
                  <span className="ml-auto tabular-nums text-muted">{example.time}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{example.message}</p>
              </li>

              <Connector />

              <li className="rounded-2xl border border-primary/30 bg-primary/[0.05] p-4">
                <p className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary" aria-hidden="true">
                    <SparkIcon size={16} />
                  </span>
                  <span className="text-sm font-semibold text-ink">{systemLabel}</span>
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                  <li className="flex items-start gap-2">
                    <CheckIcon size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                    {example.saved}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[0.45rem] h-2 w-2 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                    {example.missing}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                    {example.draft}
                  </li>
                </ul>
              </li>

              <Connector delay="[animation-delay:0.8s]" />

              <li className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/[0.08] bg-ink/[0.03] p-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink/10 text-ink" aria-hidden="true">
                  <UserIcon size={16} />
                </span>
                <p className="min-w-0 flex-1 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">{example.human}</span> {example.humanText}
                </p>
                <span className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-paper" aria-hidden="true">
                  {example.approve}
                </span>
              </li>
            </ol>

            <Link href={example.href} className="btn-link mt-5" data-cta="hero_example" data-service={example.service}>
              {example.link}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        ))}
      </div>
    </figure>
  );
}
