import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRightIcon, ChartIcon, ChatIcon, DocIcon } from "@/components/ui/icons";
import { contactHrefWithTopic, type ContactTopic } from "@/lib/contact-topics";
import { QUOTE_PRICING } from "@/lib/offer";

/**
 * Trzy ścieżki na stronie głównej (id „automatyzacje” zachowane dla starych linków):
 * wejście → wynik → wyjątek, który zostaje u człowieka → link do usługi i do formularza z tematem.
 */
/** Polska typografia: jednoliterowy spójnik nie zostaje na końcu linii. */
const keepShortWords = (t: string) =>
  t
    .replace(/(^|\s)([aiouwzAIOUWZ])\s/g, "$1$2\u00a0")
    // kwoty nie łamią się w środku: „6 000–12 000 zł netto”, „PLN 2,500 net”
    .replace(/(\d) (?=\d)/g, "$1\u00a0")
    .replace(/(\d) (zł|net)/g, "$1\u00a0$2")
    .replace(/(PLN) (\d)/g, "$1\u00a0$2");

export default function HomePaths({ lang = "pl" }: { lang?: "pl" | "en" }) {
  const isPl = lang === "pl";
  const q = QUOTE_PRICING[lang];

  const paths: {
    topic: ContactTopic;
    icon: typeof ChatIcon;
    title: string;
    input: string;
    output: string;
    human: string;
    price: string;
    priceNote: string;
    links: { label: string; href: string }[];
  }[] = isPl
    ? [
        {
          topic: "zapytania",
          icon: ChatIcon,
          title: "Zapytania i wyceny",
          input: "E-maile i formularze z zapytaniami od klientów.",
          output: "Zapytanie w CRM z danymi, zadanie dla handlowca i szkic odpowiedzi albo wyceny.",
          human: "Handlowiec zatwierdza wycenę i odpowiada, gdy w zapytaniu brakuje danych.",
          price: q.intake,
          priceNote: `Przyjęcie zgłoszenia i zadanie w CRM. Z kalkulacją, ofertą PDF i przypomnieniami: ${q.calc}.`,
          links: [{ label: "Zakres i ceny obsługi zapytań", href: "/uslugi/automatyzacja-zapytan-ofertowych" }],
        },
        {
          topic: "raporty",
          icon: ChartIcon,
          title: "Raporty i integracje",
          input: "Eksporty z ERP, pliki CSV i Excel, dane z CRM albo sklepu.",
          output: "Raport składa się sam, a dane przechodzą między systemami bez przepisywania.",
          human: "Ktoś sprawdza tylko rekordy bez dopasowania, np. pozycje z nieznanym kodem SKU.",
          price: "od 2 500 zł netto",
          priceNote: "Za jeden raport albo proces. Integracja kilku systemów: wycena po analizie.",
          links: [
            { label: "Integracja systemów: zakres i ceny", href: "/uslugi/integracja-systemow" },
            { label: "Automatyzacja raportów Excel", href: "/uslugi/automatyzacja-raportow-excel" },
          ],
        },
        {
          topic: "terminy",
          icon: DocIcon,
          title: "Dokumenty i terminy",
          input: "Faktury z KSeF i maila, terminy szkoleń, przeglądów i umów.",
          output: "Dokumenty opisane i przekazane do programu, przypomnienia wysłane na czas.",
          human: "Księgowość albo biuro zatwierdza faktury, które nie zgadzają się z zamówieniem.",
          price: "od 2 500 zł netto",
          priceNote: "Za pierwszy proces: opis faktur albo przypomnienia o terminach.",
          links: [
            { label: "Przypomnienia o terminach", href: "/uslugi/system-przypomnien-o-terminach" },
            { label: "Faktury i KSeF", href: "/uslugi/automatyzacja-faktur-ksef" },
          ],
        },
      ]
    : [
        {
          topic: "zapytania",
          icon: ChatIcon,
          title: "Enquiries and quotes",
          input: "Emails and forms with customer enquiries.",
          output: "The enquiry in your CRM with its data, a task for sales, and a draft reply or quote.",
          human: "A salesperson approves the quote and replies when the enquiry is missing data.",
          price: q.intake,
          priceNote: `Receiving the request and a CRM task. With calculation, PDF quote, and reminders: ${q.calc}.`,
          links: [{ label: "Scope and pricing for enquiry handling", href: "/en/services/quote-request-automation" }],
        },
        {
          topic: "raporty",
          icon: ChartIcon,
          title: "Reports and integrations",
          input: "ERP exports, CSV and Excel files, CRM or store data.",
          output: "The report builds itself, and data moves between systems without retyping.",
          human: "Someone checks only unmatched records, e.g. items with an unknown SKU.",
          price: "from PLN 2,500 net",
          priceNote: "For one report or process. Multi-system integration: quoted after analysis.",
          links: [
            { label: "System integration: scope and pricing", href: "/en/services/system-integration" },
            { label: "Excel report automation", href: "/en/services/excel-report-automation" },
          ],
        },
        {
          topic: "terminy",
          icon: DocIcon,
          title: "Documents and deadlines",
          input: "Invoices from KSeF and email, training, inspection, and contract deadlines.",
          output: "Documents described and passed to your software, reminders sent on time.",
          human: "Accounting or the office approves invoices that don't match the order.",
          price: "from PLN 2,500 net",
          priceNote: "For the first process: invoice descriptions or deadline reminders.",
          links: [
            { label: "Deadline reminders", href: "/en/services/deadline-reminder-system" },
            { label: "Invoices and KSeF", href: "/en/services/invoice-automation-ksef" },
          ],
        },
      ];

  const labels = isPl
    ? { input: "Na wejściu", output: "System robi", human: "Człowiek decyduje", price: "Cena", see: "Szczegóły", describe: "Opisz taki proces", more: "Zobacz 12 przykładów automatyzacji z budżetami" }
    : { input: "Input", output: "The system does", human: "A person decides", price: "Price", see: "Details", describe: "Describe a process like this", more: "See 12 automation examples with budgets" };

  return (
    <section id="automatyzacje" className="section-y relative scroll-mt-24" aria-labelledby="paths-heading">
      <div className="container-site">
        <SectionHeader
          id="paths-heading"
          title={isPl ? "Co najczęściej automatyzuję w małych i średnich firmach" : "What I automate most often in small and mid-sized companies"}
          lead={
            isPl
              ? "Trzy rodzaje pracy, które wracają co tydzień. System robi powtarzalną część, a decyzje zostają u ludzi."
              : "Three kinds of work that come back every week. The system does the repetitive part, and decisions stay with people."
          }
        />
        <ul className="grid gap-5 lg:grid-cols-3" role="list">
          {paths.map((path) => {
            const Icon = path.icon;
            return (
              <li
                key={path.title}
                className="group flex flex-col rounded-2xl border border-ink/[0.1] bg-gradient-to-b from-ink/[0.045] to-ink/[0.015] p-6 transition-colors duration-200 hover:border-primary/35 md:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/[0.12] text-primary" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-sans text-xl font-semibold text-ink">{path.title}</h3>
                </div>

                <ol className="relative mt-6 space-y-5 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-ink/15" role="list">
                  {(
                    [
                      ["input", path.input, "border-ink/40 bg-paper", "text-ink-soft"],
                      ["output", path.output, "border-primary bg-primary", "text-ink"],
                      ["human", path.human, "border-primary bg-paper", "text-ink-soft"],
                    ] as const
                  ).map(([key, text, dot, tone]) => (
                    <li key={key} className="relative pl-7">
                      <span className={`absolute left-0 top-[0.3rem] h-[11px] w-[11px] rounded-full border-2 ${dot}`} aria-hidden="true" />
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">{labels[key]}</p>
                      <p className={`mt-1 text-[0.95rem] leading-relaxed ${tone}`}>{keepShortWords(text)}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-auto pt-7">
                  <div className="rounded-xl border border-primary/20 bg-primary/[0.06] px-4 py-3.5">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">{labels.price}</p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-primary">{path.price}</p>
                    <p className="mt-1 text-sm leading-snug text-ink-soft lg:min-h-[3.625rem]">{keepShortWords(path.priceNote)}</p>
                  </div>

                  <ul className="mt-5 space-y-1.5 lg:min-h-[3.25rem]" role="list" aria-label={labels.see}>
                    {path.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft no-underline transition-colors hover:text-primary"
                        >
                          <ArrowRightIcon size={14} className="text-primary/70" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={contactHrefWithTopic(path.topic, lang, true)}
                    className="btn-secondary mt-5 w-full group-hover:border-primary/50"
                    data-cta={`path_${path.topic}`}
                  >
                    {labels.describe}
                    <ArrowRightIcon size={16} />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href={isPl ? "/uslugi/automatyzacja-i-ai#co-mozna-zautomatyzowac" : "/en/services/automation-and-ai#co-mozna-zautomatyzowac"} className="btn-link mt-8">
          {labels.more}
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    </section>
  );
}
