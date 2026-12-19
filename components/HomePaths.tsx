import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRightIcon, ChartIcon, ChatIcon, DocIcon } from "@/components/ui/icons";
import { contactHrefWithTopic, type ContactTopic } from "@/lib/contact-topics";
import { QUOTE_PRICING } from "@/lib/offer";

/**
 * Trzy ścieżki na stronie głównej (id „automatyzacje” zachowane dla starych linków):
 * wejście → wynik → wyjątek, który zostaje u człowieka → link do usługi i do formularza z tematem.
 */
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
          price: `${q.intakeScope}: ${q.intake}; ${q.calcScope}: ${q.calc}`,
          links: [{ label: "Zakres i ceny obsługi zapytań", href: "/uslugi/automatyzacja-zapytan-ofertowych" }],
        },
        {
          topic: "raporty",
          icon: ChartIcon,
          title: "Raporty i integracje",
          input: "Eksporty z ERP, pliki CSV i Excel, dane z CRM albo sklepu.",
          output: "Raport składa się sam, a dane przechodzą między systemami bez przepisywania.",
          human: "Ktoś sprawdza tylko rekordy bez dopasowania, np. pozycje z nieznanym kodem SKU.",
          price: "Automatyzacja jednego procesu od 2 500 zł netto, integracja kilku systemów po analizie",
          links: [
            { label: "Automatyzacje i integracje: przykłady", href: "/uslugi/automatyzacja-i-ai" },
            { label: "Od czego zacząć łączenie systemów", href: "/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac" },
          ],
        },
        {
          topic: "terminy",
          icon: DocIcon,
          title: "Dokumenty i terminy",
          input: "Faktury z KSeF i maila, terminy szkoleń, przeglądów i umów.",
          output: "Dokumenty opisane i przekazane do programu, przypomnienia wysłane na czas.",
          human: "Księgowość albo biuro zatwierdza faktury, które nie zgadzają się z zamówieniem.",
          price: "Od 2 500 zł netto za pierwszy proces",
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
          price: `${q.intakeScope}: ${q.intake}; ${q.calcScope}: ${q.calc}`,
          links: [{ label: "Scope and pricing for enquiry handling", href: "/en/services/quote-request-automation" }],
        },
        {
          topic: "raporty",
          icon: ChartIcon,
          title: "Reports and integrations",
          input: "ERP exports, CSV and Excel files, CRM or store data.",
          output: "The report builds itself, and data moves between systems without retyping.",
          human: "Someone checks only unmatched records, e.g. items with an unknown SKU.",
          price: "One process from PLN 2,500 net, multi-system integration after analysis",
          links: [
            { label: "Automation and integrations: examples", href: "/en/services/automation-and-ai" },
            { label: "Where to start with system integration", href: "/en/blog/business-system-integration-api-crm-erp-how-to-start" },
          ],
        },
        {
          topic: "terminy",
          icon: DocIcon,
          title: "Documents and deadlines",
          input: "Invoices from KSeF and email, training, inspection, and contract deadlines.",
          output: "Documents described and passed to your software, reminders sent on time.",
          human: "Accounting or the office approves invoices that don't match the order.",
          price: "From PLN 2,500 net for the first process",
          links: [
            { label: "Deadline reminders", href: "/en/services/deadline-reminder-system" },
            { label: "Invoices and KSeF", href: "/en/services/invoice-automation-ksef" },
          ],
        },
      ];

  const labels = isPl
    ? { input: "Wejście", output: "Wynik", human: "Zostaje u człowieka", price: "Cena", describe: "Opisz taki proces", more: "Zobacz 12 przykładów automatyzacji z budżetami" }
    : { input: "Input", output: "Result", human: "Stays with a person", price: "Price", describe: "Describe a process like this", more: "See 12 automation examples with budgets" };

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
              <li key={path.title} className="flex flex-col rounded-2xl border border-ink/[0.08] bg-ink/[0.025] p-6 md:p-7">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-sans text-xl font-semibold text-ink">{path.title}</h3>
                <dl className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
                  <div>
                    <dt className="font-semibold text-ink">{labels.input}</dt>
                    <dd className="text-ink-soft">{path.input}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">{labels.output}</dt>
                    <dd className="text-ink-soft">{path.output}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">{labels.human}</dt>
                    <dd className="text-ink-soft">{path.human}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">{labels.price}</dt>
                    <dd className="text-ink-soft">{path.price}</dd>
                  </div>
                </dl>
                <div className="mt-auto space-y-2 pt-6">
                  {path.links.map((link) => (
                    <Link key={link.href} href={link.href} className="flex items-center gap-1.5 text-sm font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 hover:text-primary">
                      {link.label}
                    </Link>
                  ))}
                  <a href={contactHrefWithTopic(path.topic, lang, true)} className="btn-link pt-2" data-cta={`path_${path.topic}`}>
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
