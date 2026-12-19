import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import AiAssistantSection from "@/components/ai-assistant/AiAssistantSection";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import OpenAssistantButton from "@/components/ai-assistant/OpenAssistantButton";
import { ArrowRightIcon, MailIcon, PhoneIcon, PinIcon, SparkIcon } from "@/components/ui/icons";
import { OFFER } from "@/lib/offer";

const MAPS_URL =
  "https://www.google.com/maps/place/ML+Devworks/@50.0624834,19.9337611,17z/data=!3m1!4b1!4m6!3m5!1s0x425626465742ffe9:0xa1672c4591c41c29!8m2!3d50.06248!4d19.936336!16s%2Fg%2F11yrt8l9fl?entry=ttu";

/** Strona kontaktu: dane i dwa wejścia (formularz, asystent) pod nagłówkiem, potem formularz, asystent AI i wskazówki. */
export default function ContactPageContent({ lang, briefTips }: { lang: "pl" | "en"; briefTips: string[][] }) {
  const isPl = lang === "pl";

  const cards = [
    { icon: MailIcon, label: "E-mail", value: "office@ml-devworks.com", href: "mailto:office@ml-devworks.com", external: false },
    { icon: PhoneIcon, label: isPl ? "Telefon" : "Phone", value: "+48 516 598 792", href: "tel:+48516598792", external: false },
    { icon: PinIcon, label: isPl ? "Adres (Kraków)" : "Address (Krakow)", value: "Rynek Główny 34/15, 31-010 Kraków", href: MAPS_URL, external: true },
  ];

  return (
    <>
      <header className="relative overflow-hidden pt-24 md:pt-36">
        <div className="container-site relative pb-10 md:pb-16">
          <Breadcrumbs className="mb-5 md:mb-8" items={[{ label: isPl ? "Strona główna" : "Home", href: isPl ? "/" : "/en" }, { label: isPl ? "Kontakt" : "Contact" }]} />
          <h1 className="font-display text-[2.2rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {isPl ? "Kontakt z ML DevWorks" : "Contact ML DevWorks"}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft md:mt-6 md:text-xl">
            {/* Na telefonie skrócony tekst, żeby dane kontaktowe były od razu widoczne. */}
            {isPl ? "Napisz, zadzwoń albo zapytaj asystenta AI, co da się zautomatyzować w Twojej firmie." : "Write, call, or ask the AI advisor what can be automated in your company."}
            <span className="hidden md:inline">
              {isPl
                ? " Pracujesz bezpośrednio ze mną, Michałem Lipką — programistą z Krakowa."
                : " You work directly with me, Michał Lipka, a developer from Krakow."}
            </span>
          </p>

          {/* Dwie osobne drogi od razu na górze: formularz albo rozmowa z asystentem. */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
            <a href="#contact" className="btn-primary" data-cta="contact_top">
              {OFFER[lang].ctaPrimary}
              <ArrowRightIcon size={18} />
            </a>
            <OpenAssistantButton fallbackHref="#ai-advisor" className="btn-secondary">
              <SparkIcon size={18} className="text-primary" />
              {isPl ? "Zacznij rozmowę z asystentem AI" : "Start a chat with the AI assistant"}
            </OpenAssistantButton>
          </div>

          <div className="mt-6 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.label}
                  href={card.href}
                  {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card-interactive group flex items-center gap-4 !p-4 md:!p-5"
                >
                  <span className="icon-tile">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted">{card.label}</span>
                    <span className="mt-0.5 block break-words text-base font-semibold text-ink transition-colors group-hover:text-primary">{card.value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </header>

      <Contact lang={lang} />

      <AiAssistantSection lang={lang} />

      <Section id="brief" tone="muted" labelledBy="brief-heading">
        <SectionHeader
          id="brief-heading"
          eyebrow={isPl ? "Dobry opis" : "A good brief"}
          title={isPl ? "Co napisać, żeby szybciej dostać propozycję" : "What to write to get a proposal faster"}
          lead={
            isPl
              ? "Im lepszy opis, tym szybciej wracam z konkretem. Nie potrzebuję specyfikacji — wystarczą odpowiedzi na cztery pytania:"
              : "The better the description, the faster I come back with something concrete. No specification needed — answers to four questions are enough:"
          }
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {briefTips.map(([title, text], index) => (
            <li key={title} className="card">
              <span className="font-display text-sm font-semibold text-primary" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-sans text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-muted">
          {isPl ? "Nie wiesz, którą usługę wybrać? Zobacz " : "Not sure which service to choose? See "}
          <Link href={isPl ? "/uslugi" : "/en/services"} className="text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary">
            {isPl ? "wszystkie usługi i ceny" : "all services and prices"}
          </Link>
          {isPl ? " albo przeczytaj, jak " : " or read how to "}
          <Link
            href={
              isPl
                ? "/blog/kompleksowe-uslugi-programistyczne-dla-firm-jak-dobrac-rozwiazanie-do-branzy"
                : "/en/blog/comprehensive-software-services-for-businesses-how-to-match-solutions-to-industry"
            }
            className="text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
          >
            {isPl ? "dobrać rozwiązanie do branży" : "match the solution to your industry"}
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
