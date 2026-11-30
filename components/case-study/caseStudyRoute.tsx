import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import CaseStudiesIndex from "@/components/case-study/CaseStudiesIndex";
import { caseStudies, caseStudyHref, getCaseStudy } from "@/lib/case-studies";
import { projects } from "@/lib/projects";
import { LINKEDIN_URL } from "@/lib/profile";
import type { SiteLang } from "@/lib/services";

/** Wspólne trasy case studies dla /realizacje (PL) i /en/case-studies (EN). */
const BASE = "https://ml-devworks.com";

export function caseStudyParams(lang: SiteLang) {
  return caseStudies.map((item) => ({ slug: item.slug[lang] }));
}

export function caseStudyMetadata(slug: string, lang: SiteLang): Metadata {
  const item = getCaseStudy(slug, lang);
  if (!item) return { title: lang === "pl" ? "Nie znaleziono" : "Not found" };
  const url = `${BASE}${caseStudyHref(item, lang)}`;
  const project = item.projectId ? projects.find((p) => p.id === item.projectId) : undefined;
  const image = project?.images?.[0] ? `${BASE}${project.images[0]}` : `${BASE}/ogimg.png`;
  return {
    title: item.metaTitle[lang],
    description: item.metaDescription[lang],
    alternates: {
      canonical: url,
      languages: { pl: `${BASE}${caseStudyHref(item, "pl")}`, en: `${BASE}${caseStudyHref(item, "en")}`, "x-default": `${BASE}${caseStudyHref(item, "pl")}` },
    },
    openGraph: {
      title: item.metaTitle[lang],
      description: item.metaDescription[lang],
      url,
      type: "article",
      locale: lang === "pl" ? "pl_PL" : "en_GB",
      images: [{ url: image, width: 1600, height: 1000, alt: item.name[lang] }],
    },
    twitter: { card: "summary_large_image", title: item.metaTitle[lang], description: item.metaDescription[lang], images: [image] },
  };
}

export function caseStudyIndexMetadata(lang: SiteLang): Metadata {
  const isPl = lang === "pl";
  const url = `${BASE}${isPl ? "/realizacje" : "/en/case-studies"}`;
  const title = isPl ? "Realizacje i case studies: aplikacje, panele, strony" : "Case Studies: Apps, Panels, and Websites | ML DevWorks";
  const description = isPl
    ? "Case studies: Planopia, panel terminów szkoleń BHP, AGMAR i Sweet Steviam. Problem klienta, rozwiązanie i efekt w liczbach."
    : "Case studies: Planopia, a safety training deadline panel, AGMAR, and Sweet Steviam. The client's problem, the solution, and the result.";
  return {
    title,
    description,
    alternates: { canonical: url, languages: { pl: `${BASE}/realizacje`, en: `${BASE}/en/case-studies`, "x-default": `${BASE}/realizacje` } },
    openGraph: { title, description, url, type: "website", locale: isPl ? "pl_PL" : "en_GB" },
  };
}

function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CaseStudyRoute({ slug, lang }: { slug: string; lang: SiteLang }) {
  const item = getCaseStudy(slug, lang);
  if (!item) notFound();
  const isPl = lang === "pl";
  const url = `${BASE}${caseStudyHref(item, lang)}`;

  return (
    <>
      <StructuredData lang={lang} />
      <Schema
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: item.title[lang],
          description: item.metaDescription[lang],
          datePublished: item.publishedAt,
          author: { "@type": "Person", "@id": `${BASE}/#person`, name: "Michał Lipka", url: BASE, sameAs: [LINKEDIN_URL] },
          publisher: { "@type": "Organization", "@id": `${BASE}/#organization`, name: "ML DevWorks" },
          mainEntityOfPage: url,
          inLanguage: isPl ? "pl-PL" : "en",
        }}
      />
      <Schema
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: isPl ? "Strona główna" : "Home", item: isPl ? BASE : `${BASE}/en` },
            { "@type": "ListItem", position: 2, name: isPl ? "Realizacje" : "Case studies", item: `${BASE}${isPl ? "/realizacje" : "/en/case-studies"}` },
            { "@type": "ListItem", position: 3, name: item.name[lang], item: url },
          ],
        }}
      />
      <Navbar lang={lang} />
      <main className="min-h-screen">
        <CaseStudyPage item={item} lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function CaseStudiesIndexRoute({ lang }: { lang: SiteLang }) {
  return (
    <>
      <StructuredData lang={lang} />
      <Navbar lang={lang} />
      <main className="min-h-screen">
        <CaseStudiesIndex lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
