import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CtaBand from "@/components/ui/CtaBand";
import MobileContactBar from "@/components/ui/MobileContactBar";
import { ArrowRightIcon } from "@/components/ui/icons";
import { caseStudies, caseStudyHref, type CaseStudy } from "@/lib/case-studies";
import { projects } from "@/lib/projects";
import type { SiteLang } from "@/lib/services";
import { BhpHeroVisual, BhpScreens, ScreenshotHero } from "@/components/case-study/CaseVisuals";

/** Zrzut w hero: najlepiej pokazujący produkt (dla aplikacji widok z wnętrza, nie strona marketingowa). */
const HERO_SHOT: Record<string, string> = {
  planopia: "/realizacje/planopia-app-dashboard.webp",
  "agmar-paliwa": "/realizacje/agmar-home-desktop.webp",
  sweetsteviam: "/realizacje/sweetsteviam-home-desktop.webp",
};

/** Case study: problem → rozwiązanie → efekt w liczbach → opinia → usługa i kontakt. */
export default function CaseStudyPage({ item, lang }: { item: CaseStudy; lang: SiteLang }) {
  const isPl = lang === "pl";
  const project = item.projectId ? projects.find((p) => p.id === item.projectId) : undefined;
  const heroShot = project ? (HERO_SHOT[project.id] ?? project.images?.[0]) : undefined;
  const shots = (project?.images ?? []).filter((src) => !src.includes("-mobile") && src !== heroShot).slice(0, 4);
  const others = caseStudies.filter((other) => other.id !== item.id);
  const isBhp = item.id === "bhp-deadlines";
  const heroVisual = isBhp ? (
    <BhpHeroVisual lang={lang} />
  ) : project && heroShot ? (
    <ScreenshotHero
      desktop={heroShot}
      mobile={project.images?.find((src) => src.includes("-mobile"))}
      url={project.url.replace("https://", "")}
      alt={`${item.name[lang]} — ${isPl ? "widok aplikacji" : "app view"}`}
    />
  ) : undefined;

  return (
    <>
      <PageHero
        lang={lang}
        breadcrumbs={[
          { label: isPl ? "Strona główna" : "Home", href: isPl ? "/" : "/en" },
          { label: isPl ? "Realizacje" : "Case studies", href: isPl ? "/realizacje" : "/en/case-studies" },
          { label: item.name[lang] },
        ]}
        title={item.title[lang]}
        lead={item.lead[lang]}
        primaryCta={{ label: isPl ? "Opisz podobny projekt" : "Describe a similar project", href: isPl ? "/kontakt" : "/en/contact" }}
        aside={heroVisual}
        facts={[
          { label: isPl ? "Klient" : "Client", value: item.client[lang] },
          { label: isPl ? "Zakres" : "Scope", value: item.scope[lang] },
          ...(project ? [{ label: isPl ? "Strona" : "Website", value: project.url.replace("https://", "") }] : []),
        ]}
      />

      {/* Efekty w liczbach */}
      <section className="relative" aria-label={isPl ? "Efekty" : "Results"}>
        <div className="container-site">
          <dl className={`grid grid-cols-2 border-y border-ink/15 ${item.results.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {item.results.map((result, index) => (
              <div key={result.label.pl} className={`py-6 pr-4 lg:py-7 ${index > 0 ? "border-l border-ink/10 pl-4 lg:pl-6" : ""} ${index === 2 ? "max-lg:border-l-0 max-lg:border-t max-lg:pl-0" : ""} ${index === 3 ? "max-lg:border-t" : ""}`}>
                <dt className="sr-only">{result.label[lang]}</dt>
                <dd>
                  <span className="block font-display text-[1.75rem] font-bold leading-none tracking-tight text-primary">{result.value[lang]}</span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{result.label[lang]}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {isBhp && (
        <Section id="screenshots" spacing="tight" labelledBy="case-screens-heading">
          <SectionHeader id="case-screens-heading" title={isPl ? "Jak to wygląda w praktyce" : "What it looks like in practice"} />
          <BhpScreens lang={lang} />
        </Section>
      )}

      {shots.length > 0 && project && (
        <Section id="screenshots" spacing="tight" ariaLabel={isPl ? "Zrzuty ekranu" : "Screenshots"}>
          <div className="grid gap-5 sm:grid-cols-2">
            {shots.map((src, index) => (
              <figure key={src} className="overflow-hidden rounded-xl border border-ink/10 bg-background-lighter">
                <Image
                  src={src}
                  alt={`${item.name[lang]} — ${isPl ? "zrzut ekranu" : "screenshot"} ${index + 1}`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10] h-auto w-full object-cover object-top"
                />
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section id="challenge" labelledBy="case-challenge-heading">
        <SectionHeader id="case-challenge-heading" title={isPl ? "Problem" : "The problem"} />
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-3">
          {item.challenge[lang].map((text) => (
            <li key={text} className="border-t border-ink/15 pt-5 text-[1.05rem] leading-relaxed text-ink">
              {text}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="solution" tone="muted" labelledBy="case-solution-heading">
        <SectionHeader id="case-solution-heading" title={isPl ? "Rozwiązanie" : "The solution"} />
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {item.solution[lang].map((step, index) => (
            <li key={step.title} className="flex gap-5 border-t border-ink/15 pt-5">
              <span className="font-display text-4xl font-bold leading-none text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {project && (
          <p className="mt-10 text-sm text-muted">
            {isPl ? "Technologie: " : "Technologies: "}
            {project.technologies.map((tech) => tech.name).join(", ")}
          </p>
        )}
      </Section>

      <Section id="next" labelledBy="case-next-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            {item.quote ? (
              <figure>
                <blockquote className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem]">„{item.quote.text[lang]}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted">{item.quote.author}</figcaption>
              </figure>
            ) : (
              <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem]">
                {isPl ? "Masz podobny proces w swojej firmie?" : "Have a similar process in your company?"}
              </p>
            )}
          </div>
          <div className="card-accent">
            <h2 id="case-next-heading" className="font-display text-xl font-semibold text-ink">
              {item.service.label[lang]}
            </h2>
            <p className="mt-2 text-ink-soft">
              {isPl
                ? "Zobacz zakres, ceny i odpowiedzi na najczęstsze pytania. Propozycję dla Twojej firmy przygotuję w 2–5 dni."
                : "See the scope, pricing, and answers to common questions. I prepare a proposal for your company within 2–5 days."}
            </p>
            <Link href={item.service.href[lang]} className="btn-primary mt-5">
              {isPl ? "Zobacz usługę i ceny" : "See the service and pricing"}
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="more-cases" tone="muted" labelledBy="case-more-heading">
        <SectionHeader id="case-more-heading" title={isPl ? "Inne realizacje" : "Other case studies"} />
        <ul className="border-b border-ink/15" role="list">
          {others.map((other) => (
            <li key={other.id} className="border-t border-ink/15">
              <Link href={caseStudyHref(other, lang)} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_1.5rem] md:items-baseline">
                <span className="font-display text-lg font-semibold text-ink group-hover:text-primary">{other.name[lang]}</span>
                <span className="text-muted">{other.title[lang]}</span>
                <ArrowRightIcon size={18} className="hidden text-faint group-hover:text-primary md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand lang={lang} />
      <MobileContactBar lang={lang} />
    </>
  );
}
