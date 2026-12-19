import Link from "next/link";
import { CheckIcon, MailIcon, SparkIcon, UserIcon } from "@/components/ui/icons";

interface HeroWorkflowProps {
  lang?: "pl" | "en";
}

/**
 * Przykład obsługi zapytania w hero: co robi system, a gdzie decyduje człowiek.
 * Treść dostępna dla czytników ekranu i wyszukiwarek (bez aria-hidden); ozdobne łączniki są ukryte.
 * Bez deklaracji oszczędności czasu — to opis działania, nie pomiar.
 */
export default function HeroWorkflow({ lang = "pl" }: HeroWorkflowProps) {
  const isPl = lang === "pl";
  const t = isPl
    ? {
        title: "Przykład obsługi zapytania",
        inbox: "Nowy e-mail od klienta",
        message: "„Dzień dobry, proszę o wycenę 40 szt. z montażem do końca miesiąca.”",
        system: "System",
        saved: "Zapisuje w CRM: 40 szt., montaż, termin do końca miesiąca",
        missing: "Wykrywa brak: miejsca montażu",
        draft: "Przygotowuje pytanie do klienta: „Gdzie ma się odbyć montaż?”",
        human: "Handlowiec",
        humanText: "sprawdza szkic i zatwierdza wysyłkę",
        approve: "Zatwierdź i wyślij",
        link: "Sprawdź zakres i ceny obsługi zapytań",
        href: "/uslugi/automatyzacja-zapytan-ofertowych",
      }
    : {
        title: "Example: handling an enquiry",
        inbox: "New email from a customer",
        message: "“Hello, could you quote 40 units with installation by the end of the month?”",
        system: "System",
        saved: "Saves to the CRM: 40 units, installation, due by month end",
        missing: "Spots what's missing: the installation site",
        draft: "Drafts a question for the customer: “Where should the installation take place?”",
        human: "Salesperson",
        humanText: "checks the draft and approves sending",
        approve: "Approve and send",
        link: "See scope and pricing for enquiry handling",
        href: "/en/services/quote-request-automation",
      };

  const Connector = ({ delay = "" }: { delay?: string }) => (
    <div className="relative mx-auto my-2 h-6 w-px overflow-hidden bg-ink/10" aria-hidden="true">
      <span className={`absolute inset-x-0 top-0 h-[200%] animate-flow bg-gradient-to-b from-transparent via-primary to-transparent motion-reduce:animate-none ${delay}`} />
    </div>
  );

  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none" aria-labelledby="hero-example-title">
      <div className="relative rounded-2xl border border-ink/10 bg-paper p-5 md:p-6">
        <figcaption id="hero-example-title" className="font-display text-lg font-semibold text-ink">
          {t.title}
        </figcaption>

        <ol className="mt-4 list-none p-0">
          {/* Wejście */}
          <li className="rounded-2xl border border-ink/[0.08] bg-ink/[0.03] p-4">
            <p className="flex items-center gap-2 text-xs font-medium text-muted">
              <MailIcon size={15} className="text-ink-soft" aria-hidden="true" />
              {t.inbox}
              <span className="ml-auto tabular-nums text-muted">09:12</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.message}</p>
          </li>

          <Connector />

          {/* System */}
          <li className="rounded-2xl border border-primary/30 bg-primary/[0.05] p-4">
            <p className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary" aria-hidden="true">
                <SparkIcon size={16} />
              </span>
              <span className="text-sm font-semibold text-ink">{t.system}</span>
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink-soft">
              <li className="flex items-start gap-2">
                <CheckIcon size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                {t.saved}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[0.45rem] h-2 w-2 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                {t.missing}
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                {t.draft}
              </li>
            </ul>
          </li>

          <Connector delay="[animation-delay:0.8s]" />

          {/* Człowiek */}
          <li className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/[0.08] bg-ink/[0.03] p-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink/10 text-ink" aria-hidden="true">
              <UserIcon size={16} />
            </span>
            <p className="min-w-0 flex-1 text-sm leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">{t.human}</span> {t.humanText}
            </p>
            <span className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-paper" aria-hidden="true">
              {t.approve}
            </span>
          </li>
        </ol>

        <Link href={t.href} className="btn-link mt-5" data-cta="hero_example" data-service="quote_requests">
          {t.link}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </figure>
  );
}
