import { caseStudies } from "@/lib/case-studies";
/**
 * Route mapping PL ↔ EN for language switcher.
 * Add new routes here when adding new pages.
 */
import { blogPosts } from "@/lib/blog";

const ROUTE_MAP: Record<string, string> = {
  "/": "/en",
  "/en": "/",
  "/blog": "/en/blog",
  "/en/blog": "/blog",
  "/programista-krakow": "/en/software-developer-krakow",
  "/en/software-developer-krakow": "/programista-krakow",
  "/uslugi": "/en/services",
  "/en/services": "/uslugi",
  "/uslugi/strony-internetowe": "/en/services/web-development",
  "/en/services/web-development": "/uslugi/strony-internetowe",
  "/uslugi/aplikacje-internetowe-i-mobilne": "/en/services/web-and-mobile-applications",
  "/en/services/web-and-mobile-applications": "/uslugi/aplikacje-internetowe-i-mobilne",
  "/uslugi/aplikacje-mobilne-dla-firm": "/en/services/mobile-apps-for-companies",
  "/en/services/mobile-apps-for-companies": "/uslugi/aplikacje-mobilne-dla-firm",
  "/kontakt": "/en/contact",
  "/en/contact": "/kontakt",
  "/uslugi/automatyzacja-i-ai": "/en/services/automation-and-ai",
  "/en/services/automation-and-ai": "/uslugi/automatyzacja-i-ai",
  "/uslugi/sklepy-internetowe-systemy-rezerwacji": "/en/services/online-stores-booking-systems",
  "/en/services/online-stores-booking-systems": "/uslugi/sklepy-internetowe-systemy-rezerwacji",
  "/uslugi/systemy-rezerwacji-online": "/en/services/online-booking-systems",
  "/en/services/online-booking-systems": "/uslugi/systemy-rezerwacji-online",
  "/uslugi/devops-wdrozenia": "/en/services/devops-deployment",
  "/en/services/devops-deployment": "/uslugi/devops-wdrozenia",
  "/uslugi/naprawa-optymalizacja-utrzymanie": "/en/services/fixes-optimization-maintenance",
  "/en/services/fixes-optimization-maintenance": "/uslugi/naprawa-optymalizacja-utrzymanie",
  "/uslugi/system-zapisow-na-zajecia": "/en/services/class-enrollment-system",
  "/en/services/class-enrollment-system": "/uslugi/system-zapisow-na-zajecia",
  "/uslugi/system-przypomnien-o-terminach": "/en/services/deadline-reminder-system",
  "/en/services/deadline-reminder-system": "/uslugi/system-przypomnien-o-terminach",
  "/uslugi/automatyzacja-faktur-ksef": "/en/services/invoice-automation-ksef",
  "/en/services/invoice-automation-ksef": "/uslugi/automatyzacja-faktur-ksef",
  "/uslugi/aplikacja-ewidencja-czasu-pracy": "/en/services/time-tracking-app",
  "/en/services/time-tracking-app": "/uslugi/aplikacja-ewidencja-czasu-pracy",
  "/uslugi/automatyzacja-zapytan-ofertowych": "/en/services/quote-request-automation",
  "/en/services/quote-request-automation": "/uslugi/automatyzacja-zapytan-ofertowych",
  "/uslugi/aplikacja-dla-firmy-budowlanej": "/en/services/construction-company-app",
  "/en/services/construction-company-app": "/uslugi/aplikacja-dla-firmy-budowlanej",
  "/uslugi/integracja-systemow": "/en/services/system-integration",
  "/en/services/system-integration": "/uslugi/integracja-systemow",
  "/uslugi/automatyzacja-raportow-excel": "/en/services/excel-report-automation",
  "/en/services/excel-report-automation": "/uslugi/automatyzacja-raportow-excel",
  "/cennik": "/en/pricing",
  "/en/pricing": "/cennik",
  "/o-mnie": "/en/about",
  "/en/about": "/o-mnie",
  "/realizacje": "/en/case-studies",
  "/en/case-studies": "/realizacje",
};

/**
 * Returns the equivalent path in the other language.
 * For dynamic routes (e.g. /blog/slug), maps the base and preserves the rest.
 */
export function getAlternateLangPath(currentPath: string): string {
  // Remove trailing slash for consistent matching
  const path = currentPath === "/" ? "/" : currentPath.replace(/\/$/, "");

  // Exact match
  if (ROUTE_MAP[path]) {
    return ROUTE_MAP[path];
  }

  // Dynamic routes: /blog/[slug] ↔ /en/blog/[slug]
  if (path.startsWith("/blog/")) {
    const slug = path.slice(6); // everything after "/blog/"
    const post = blogPosts.find((entry) => entry.slug === slug);
    return post ? `/en/blog/${post.slugEn}` : `/en/blog/${slug}`;
  }
  if (path.startsWith("/en/blog/")) {
    const slug = path.slice(9); // everything after "/en/blog/"
    const post = blogPosts.find((entry) => entry.slugEn === slug || entry.slug === slug);
    return post ? `/blog/${post.slug}` : `/blog/${slug}`;
  }

  // Case studies: /realizacje/[slug] ↔ /en/case-studies/[slug]
  if (path.startsWith("/realizacje/")) {
    const item = caseStudies.find((entry) => entry.slug.pl === path.slice(12));
    return item ? `/en/case-studies/${item.slug.en}` : "/en/case-studies";
  }
  if (path.startsWith("/en/case-studies/")) {
    const item = caseStudies.find((entry) => entry.slug.en === path.slice(17));
    return item ? `/realizacje/${item.slug.pl}` : "/realizacje";
  }

  // Fallback to homepage
  return path.startsWith("/en") ? "/" : "/en";
}
