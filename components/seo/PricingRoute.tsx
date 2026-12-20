import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import PricingPageContent, { pricingFaq } from "@/components/pages/PricingPageContent";
import { PRICE_GROUPS } from "@/lib/pricing";

const BASE = "https://ml-devworks.com";
const PATH = { pl: "/cennik", en: "/en/pricing" } as const;

const META = {
  pl: {
    title: "Cennik automatyzacji, integracji i aplikacji | ML DevWorks",
    description: "Ile kosztuje automatyzacja procesu, integracja systemów, aplikacja albo strona: ceny netto „od” z zakresem i czasem realizacji. Automatyzacje od 2 500 zł netto.",
  },
  en: {
    title: "Pricing: Automation, Integrations, and Apps | ML DevWorks",
    description: "What process automation, system integration, an app, or a website costs: net 'from' prices with scope and timelines. Automation from PLN 2,500 net.",
  },
};

export function pricingMetadata(lang: "pl" | "en"): Metadata {
  const url = `${BASE}${PATH[lang]}`;
  return {
    title: { absolute: META[lang].title },
    description: META[lang].description,
    alternates: { canonical: url, languages: { pl: `${BASE}${PATH.pl}`, en: `${BASE}${PATH.en}`, "x-default": `${BASE}${PATH.pl}` } },
    openGraph: { title: META[lang].title, description: META[lang].description, url, type: "website", locale: lang === "pl" ? "pl_PL" : "en_US" },
    twitter: { card: "summary_large_image", title: META[lang].title, description: META[lang].description },
  };
}

/** Najniższa kwota z opisu ceny („od 2 500 zł”, „zwykle 6 000–12 000 zł”) do danych strukturalnych. */
function minPrice(text: string) {
  const m = text.replace(/[\u00a0 ,]/g, "").match(/\d{3,6}/);
  return m ? Number(m[0]) : undefined;
}

export default function PricingRoute({ lang }: { lang: "pl" | "en" }) {
  const isPl = lang === "pl";
  const url = `${BASE}${PATH[lang]}`;
  const catalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: isPl ? "Cennik ML DevWorks" : "ML DevWorks pricing",
    url,
    itemListElement: PRICE_GROUPS.flatMap((group) =>
      group.rows.map((row) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: row.name[lang], description: row.scope[lang], url: `${BASE}${row.href[lang]}`, provider: { "@id": `${BASE}/#organization` } },
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "PLN", minPrice: minPrice(row.price.pl), valueAddedTaxIncluded: false },
        description: `${row.price[lang]} · ${row.time[lang]}`,
      })),
    ),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isPl ? "Strona główna" : "Home", item: isPl ? BASE : `${BASE}/en` },
      { "@type": "ListItem", position: 2, name: isPl ? "Cennik" : "Pricing", item: url },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingFaq[lang].map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
  return (
    <>
      <StructuredData lang={lang} />
      {[catalog, breadcrumb, faq].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <Navbar lang={lang} />
      <main className="min-h-screen">
        <PricingPageContent lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
