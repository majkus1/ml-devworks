import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBand from "@/components/ui/CtaBand";
import MobileContactBar from "@/components/ui/MobileContactBar";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import type { SiteLang } from "@/lib/services";
import { getSolution, type SolutionId } from "@/lib/solutions";
import SolutionHeroVisual from "@/components/visuals/SolutionVisuals";

const BASE_URL = "https://ml-devworks.com";

/** Metadane strony rozwiązania: tytuł, opis, canonical i wersje językowe. */
export function solutionMetadata(id: SolutionId, lang: SiteLang): Metadata {
  const solution = getSolution(id);
  const content = solution.content[lang];
  const url = `${BASE_URL}${solution.href[lang]}`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: {
      canonical: url,
      languages: {
        pl: `${BASE_URL}${solution.href.pl}`,
        en: `${BASE_URL}${solution.href.en}`,
        "x-default": `${BASE_URL}${solution.href.pl}`,
      },
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url,
      type: "website",
      locale: lang === "pl" ? "pl_PL" : "en_US",
    },
    twitter: { card: "summary_large_image", title: content.metaTitle, description: content.metaDescription },
  };
}

export default function SolutionPage({ id, lang }: { id: SolutionId; lang: SiteLang }) {
  const solution = getSolution(id);
  const t = solution.content[lang];
  const isEnglish = lang === "en";
  const url = `${BASE_URL}${solution.href[lang]}`;
  const homeHref = isEnglish ? "/en" : "/";
  const servicesHref = isEnglish ? "/en/services" : "/uslugi";
  const contactHref = isEnglish ? "/en/contact" : "/kontakt";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.breadcrumb,
    description: t.metaDescription,
    url,
    serviceType: t.breadcrumb,
    audience: { "@type": "BusinessAudience", audienceType: t.audience.join(", ") },
    provider: {
      "@type": "ProfessionalService",
      "@id": "https://ml-devworks.com/#organization",
      name: "ML DevWorks",
      url: BASE_URL,
      telephone: "+48 516 598 792",
      email: "office@ml-devworks.com",
      address: { "@type": "PostalAddress", addressLocality: "Kraków", addressCountry: "PL" },
    },
    areaServed: [
      { "@type": "Country", name: isEnglish ? "Poland" : "Polska" },
      { "@type": "City", name: "Kraków" },
    ],
    offers: { "@type": "Offer", priceCurrency: "PLN", price: String(solution.priceFrom ?? 2500), description: t.priceLine },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isEnglish ? "Home" : "Strona główna", item: `${BASE_URL}${isEnglish ? "/en" : ""}` },
      { "@type": "ListItem", position: 2, name: isEnglish ? "Services" : "Usługi", item: `${BASE_URL}${servicesHref}` },
      { "@type": "ListItem", position: 3, name: t.breadcrumb, item: url },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <StructuredData lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar lang={lang} />

      <main className="min-h-screen">
        <PageHero
          lang={lang}
          breadcrumbs={[
            { label: isEnglish ? "Home" : "Strona główna", href: homeHref },
            { label: isEnglish ? "Services" : "Usługi", href: servicesHref },
            { label: t.breadcrumb },
          ]}
          eyebrow={t.eyebrow}
          title={
            <>
              {t.h1} <span className="text-primary">{t.h1Highlight}</span>
            </>
          }
          lead={t.lead}
          primaryCta={{ label: t.ctaPrimary, href: contactHref }}
          aside={<SolutionHeroVisual id={id} lang={lang} />}
        >
          <p className="mt-8 flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-muted">
            <CheckIcon size={18} className="mt-0.5 shrink-0 text-primary" />
            {t.priceLine}
          </p>
        </PageHero>

        {/* W skrócie: odpowiedź dla czytelnika i wyszukiwarek AI (komu, co, cena i od czego zależy, gdzie decyduje człowiek). */}
        <section aria-labelledby="solution-summary-heading" className="relative">
          <div className="container-site">
            <h2 id="solution-summary-heading" className="sr-only">
              {isEnglish ? "In short" : "W skrócie"}
            </h2>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-ink/[0.08] bg-ink/[0.06] md:grid-cols-2 lg:grid-cols-4">
              {(
                [
                  [isEnglish ? "Who it helps" : "Komu pomaga", t.summary.who],
                  [isEnglish ? "What you get" : "Co dostajesz", t.summary.what],
                  [isEnglish ? "Price and what it depends on" : "Cena i od czego zależy", t.summary.price],
                  [isEnglish ? "Where a person decides" : "Gdzie decyduje człowiek", t.summary.human],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="bg-background/90 px-5 py-5">
                  <dt className="text-sm font-semibold text-ink">{label}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Problem */}
        <Section id="pains" labelledBy="solution-pains-heading">
          <SectionHeader id="solution-pains-heading" eyebrow={isEnglish ? "The problem" : "Problem"} title={t.painsHeading} />
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-3">
            {t.pains.map((pain) => (
              <li key={pain} className="border-t border-ink/15 pt-5 text-[1.05rem] leading-relaxed text-ink">
                {pain}
              </li>
            ))}
          </ul>
        </Section>

        {/* Przepływ */}
        <Section id="flow" tone="muted" labelledBy="solution-flow-heading">
          <SectionHeader id="solution-flow-heading" eyebrow={isEnglish ? "How it works" : "Jak to działa"} title={t.flowHeading} lead={t.flowIntro} />
          <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {t.flow.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-t border-ink/15 pt-5">
                <span className="font-display text-4xl font-bold leading-none text-primary" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Funkcje */}
        <Section id="features" labelledBy="solution-features-heading">
          <SectionHeader id="solution-features-heading" eyebrow={isEnglish ? "Features" : "Funkcje"} title={t.featuresHeading} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.map((feature) => (
              <article key={feature.title} className="card-interactive">
                <h3 className="font-sans text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{feature.text}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Dla kogo + integracje */}
        <Section id="audience" tone="muted" labelledBy="solution-audience-heading">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeader id="solution-audience-heading" eyebrow={isEnglish ? "For whom" : "Dla kogo"} title={t.audienceHeading} className="!mb-8" />
              <ul className="flex flex-wrap gap-2.5">
                {t.audience.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-accent">
              <h2 className="font-sans text-xl font-semibold text-ink">{t.integrationsHeading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{t.integrations}</p>
            </div>
          </div>
        </Section>

        {/* Przykład */}
        <Section id="example" labelledBy="solution-example-heading">
          <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-primary/[0.05] p-7 md:p-12">
            <h2 id="solution-example-heading" className="section-heading max-w-3xl">
              <span className="text-primary">{t.example.label}: </span>
              {t.example.title}
            </h2>
            <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink-soft">{t.example.text}</p>
            {t.example.linkHref && t.example.linkLabel ? (
              <Link href={t.example.linkHref} className="btn-link mt-6">
                {t.example.linkLabel}
                <ArrowRightIcon size={16} />
              </Link>
            ) : null}
          </div>
        </Section>

        {/* Koszty */}
        <Section id="pricing" tone="muted" labelledBy="solution-pricing-heading">
          <SectionHeader id="solution-pricing-heading" eyebrow={isEnglish ? "Pricing" : "Ceny"} title={t.pricingHeading} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.pricing.map((item, index) => (
              <article
                key={item.title}
                className={`flex flex-col rounded-2xl border p-7 ${index === 0 ? "border-primary/40 bg-primary/[0.05]" : "border-ink/[0.08] bg-ink/[0.025]"}`}
              >
                <h3 className="font-sans text-base font-semibold text-ink-soft">{item.title}</h3>
                <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">{item.value}</p>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* FAQ + powiązane */}
        <Section id="faq" labelledBy="solution-faq-heading">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader id="solution-faq-heading" eyebrow="FAQ" title={t.faqHeading} className="!mb-8" />
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.relatedHeading}</p>
              <ul className="space-y-2">
                {t.related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between gap-3 rounded-xl border border-ink/[0.08] bg-ink/[0.02] px-4 py-3 text-sm text-ink-soft transition-colors hover:border-primary/35 hover:text-ink"
                    >
                      {item.label}
                      <ArrowRightIcon size={15} className="text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <FaqAccordion items={t.faq} />
          </div>
        </Section>

        <CtaBand lang={lang} title={t.ctaHeading} text={t.ctaText} />
        <MobileContactBar lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
