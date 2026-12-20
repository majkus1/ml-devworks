import Link from "next/link";
import OpenAssistantButton from "@/components/ai-assistant/OpenAssistantButton";
import HeroWorkflow from "@/components/HeroWorkflow";
import { ArrowRightIcon, SparkIcon, StarIcon } from "@/components/ui/icons";
import { OFFER } from "@/lib/offer";

interface HeroProps {
  lang?: "pl" | "en";
}

export default function Hero({ lang = "pl" }: HeroProps) {
  const isPl = lang === "pl";
  const offer = OFFER[lang];
  const t = isPl
    ? {
        titleStart: "Automatyzacje AI dla firm. ",
        titleHighlight: "Mniej ręcznej pracy: zapytania, raporty, dokumenty.",
        lead: "Łączę pocztę, Excel, KSeF i systemy firmowe: obsługa zapytań, raporty, faktury, terminy i przepisywanie danych. Pokaż mi, co robicie ręcznie. W ciągu 2–5 dni wrócę z propozycją rozwiązania, a jeśli da się je pokazać na prostym przykładzie, przygotuję bezpłatny prototyp.",
        price: "Proste wdrożenie od 2 500 zł netto",
        priceNote: "cena znana przed startem",
        rating: "5,0 w opiniach Google",
        person: "Michał Lipka · programista i analityk biznesowy",
      }
    : {
        titleStart: "AI automation for companies. ",
        titleHighlight: "Less manual work: enquiries, reports, documents.",
        lead: "I connect email, spreadsheets, KSeF, and company systems: enquiry handling, reports, invoices, deadlines, and copying data. Show me what you do manually. Within 2–5 days I'll come back with a proposed solution, and if it can be shown on a simple example, I'll build a free prototype.",
        price: "Simple implementation from PLN 2,500 net",
        priceNote: "price agreed before we start",
        rating: "5.0 on Google reviews",
        person: "Michał Lipka · developer and business analyst",
      };

  return (
    <header className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36" role="banner">
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <h1 className="font-display text-[2.35rem] font-semibold leading-[1.06] tracking-tight text-ink text-balance sm:text-[3.4rem] lg:text-[3.5rem] xl:text-[3.8rem]">
            {t.titleStart}
            <span className="text-primary">{t.titleHighlight}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty md:text-xl">{t.lead}</p>

          <nav aria-label={isPl ? "Główne wezwania do działania" : "Primary calls to action"} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary !px-7 !py-4" data-cta="hero">
              {offer.ctaPrimary}
              <ArrowRightIcon size={18} />
            </a>
            <OpenAssistantButton fallbackHref={isPl ? "/kontakt#ai-advisor" : "/en/contact#ai-advisor"} className="btn-secondary !px-7 !py-4">
              <SparkIcon size={18} className="text-primary" />
              {offer.ctaAssistant}
            </OpenAssistantButton>
          </nav>

          {/* Jedna linia z ceną zamiast listy faktów, która powtarzała się w pasku pod hero. */}
          <p className="mt-7 text-[0.95rem] text-ink-soft">
            <span className="font-semibold text-ink">{t.price}</span>
            <span className="text-muted"> · {t.priceNote}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/[0.07] pt-6 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="flex text-amber-400" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((index) => (
                  <StarIcon key={index} size={14} />
                ))}
              </span>
              {t.rating}
            </span>
            <span className="hidden h-4 w-px bg-ink/10 sm:block" aria-hidden="true" />
            <span>{t.person}</span>
            <span className="hidden h-4 w-px bg-ink/10 sm:block" aria-hidden="true" />
            <Link href={isPl ? "/realizacje" : "/en/case-studies"} className="underline decoration-ink/25 underline-offset-4 hover:text-primary">
              {isPl ? "Realizacje i case studies" : "Work and case studies"}
            </Link>
          </div>
        </div>

        <HeroWorkflow lang={lang} />
      </div>
    </header>
  );
}
