import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import AboutPageContent from "@/components/pages/AboutPageContent";

const BASE = "https://ml-devworks.com";
const PATH = { pl: "/o-mnie", en: "/en/about" } as const;
const META = {
  pl: {
    title: "Michał Lipka, programista z Krakowa | ML DevWorks",
    description: "Michał Lipka, programista i analityk biznesowy z Krakowa (ML DevWorks): automatyzacje, integracje systemów i aplikacje dla firm. Realizacje i sposób pracy.",
  },
  en: {
    title: "Michał Lipka, Developer in Krakow | ML DevWorks",
    description: "Michał Lipka, developer and business analyst in Krakow (ML DevWorks): process automation, system integration, and business apps. Work and approach.",
  },
};

export function aboutMetadata(lang: "pl" | "en"): Metadata {
  const url = `${BASE}${PATH[lang]}`;
  return {
    title: { absolute: META[lang].title },
    description: META[lang].description,
    alternates: { canonical: url, languages: { pl: `${BASE}${PATH.pl}`, en: `${BASE}${PATH.en}`, "x-default": `${BASE}${PATH.pl}` } },
    openGraph: { title: META[lang].title, description: META[lang].description, url, type: "profile", locale: lang === "pl" ? "pl_PL" : "en_US", images: [{ url: `${BASE}/ja.webp` }] },
    twitter: { card: "summary_large_image", title: META[lang].title, description: META[lang].description },
  };
}

export default function AboutRoute({ lang }: { lang: "pl" | "en" }) {
  const isPl = lang === "pl";
  const url = `${BASE}${PATH[lang]}`;
  // ProfilePage z osobą jako głównym tematem (ta sama osoba #person co w StructuredData).
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: META[lang].title,
    inLanguage: isPl ? "pl-PL" : "en",
    mainEntity: { "@id": `${BASE}/#person` },
    about: { "@id": `${BASE}/#organization` },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isPl ? "Strona główna" : "Home", item: isPl ? BASE : `${BASE}/en` },
      { "@type": "ListItem", position: 2, name: isPl ? "O mnie" : "About", item: url },
    ],
  };
  return (
    <>
      <StructuredData lang={lang} />
      {[profile, breadcrumb].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <Navbar lang={lang} />
      <main className="min-h-screen">
        <AboutPageContent lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
