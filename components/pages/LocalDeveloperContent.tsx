import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import AboutIntro from "@/components/AboutIntro";
import PricingSection from "@/components/PricingSection";
import CtaBand from "@/components/ui/CtaBand";
import { FeatureGrid } from "@/components/ServiceSections";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { ArrowRightIcon, CheckIcon, PinIcon, SparkIcon } from "@/components/ui/icons";
import { projects } from "@/lib/projects";
import { BhpPanelMock } from "@/components/case-study/CaseVisuals";

const MAPS_URL =
  "https://www.google.com/maps/place/ML+Devworks/@50.0624834,19.9337611,17z/data=!3m1!4b1!4m6!3m5!1s0x425626465742ffe9:0xa1672c4591c41c29!8m2!3d50.06248!4d19.936336!16s%2Fg%2F11yrt8l9fl?entry=ttu";

/** Pytania lokalne — te same treści trafiają do danych strukturalnych FAQ strony. */
export const localFaq = {
  pl: [
    { q: "Czy spotykasz się osobiście w Krakowie?", a: "Tak. Biuro jest przy Rynku Głównym 34/15. Pierwsze spotkanie może być u Ciebie w firmie albo w biurze, a wdrożenie i utrzymanie prowadzę zdalnie, żeby nie zabierać zespołowi czasu na dojazdy." },
    { q: "Ile kosztuje strona internetowa albo aplikacja w Krakowie?", a: "Prosta strona firmowa od 3 500 zł netto, automatyzacja jednego procesu od 2 500 zł netto, aplikacja lub panel dla firmy od 12 000 zł netto. Dokładną cenę podaję po bezpłatnym prototypie, przed startem prac." },
    { q: "Czy pracujesz z firmami spoza Krakowa?", a: "Tak. Większość projektów prowadzę zdalnie dla firm z całej Polski, m.in. ze Śląska, i z zagranicy. Z firmami z Krakowa i Małopolski chętnie spotykam się na miejscu." },
    { q: "Jak szybko możesz zacząć?", a: "Propozycję rozwiązania, a gdy to możliwe prosty prototyp albo makietę, pokazuję w 2–5 dni od opisu problemu. Pierwsza automatyzacja działa po 3–14 dniach roboczych, strona firmowa po 1–3 tygodniach." },
    { q: "Czy przejmiesz stronę albo aplikację po innym wykonawcy?", a: "Tak. Zaczynam od diagnozy (od 1 500 zł netto), naprawiam błędy i przyspieszam stronę, a potem mogę przejąć stałą opiekę: aktualizacje, kopie zapasowe i drobne zmiany." },
  ],
  en: [
    { q: "Do you meet in person in Krakow?", a: "Yes. The office is at Rynek Główny 34/15. The first meeting can be at your company or at the office, and delivery and maintenance run remotely so your team does not lose time travelling." },
    { q: "How much does a website or app cost in Krakow?", a: "A simple business website from PLN 3,500 net, automating one process from PLN 2,500 net, a business app or portal from PLN 12,000 net. I give the exact price after a free prototype, before work starts." },
    { q: "Do you work with companies outside Krakow?", a: "Yes. Most projects run remotely for companies across Poland and abroad. I am happy to meet companies from Krakow and Lesser Poland in person." },
    { q: "How fast can you start?", a: "I show a proposed solution, and where possible a simple prototype or mock-up, within 2–5 days of the brief. The first automation works after 3–14 business days, a business website after 1–3 weeks." },
    { q: "Will you take over a website or app from another vendor?", a: "Yes. I start with a diagnosis (from PLN 1,500 net), fix bugs and speed up the site, and then can take over ongoing care: updates, backups, and small changes." },
  ],
};

/** Strona lokalna „Programista Kraków” (PL) i „Software developer Krakow” (EN). */
export default function LocalDeveloperContent({ lang }: { lang: "pl" | "en" }) {
  const isPl = lang === "pl";

  const approach = isPl
    ? [
        { title: "Analiza celu", text: "Ustalam, co rozwiązanie ma realnie poprawić: sprzedaż, obsługę klienta, czas pracy albo jakość procesu." },
        { title: "Priorytety wdrożenia", text: "Wybieramy funkcje, które mają największy sens na start, zamiast budować wszystko naraz." },
        { title: "Technologia pod wynik", text: "Dobieram stronę, aplikację, integrację albo automatyzację AI do problemu, a nie odwrotnie." },
      ]
    : [
        { title: "Goal analysis", text: "I clarify what the solution should really improve: sales, customer service, team time, or process quality." },
        { title: "Implementation priorities", text: "We pick the features that make the most sense first instead of building everything at once." },
        { title: "Technology for the outcome", text: "I choose a website, app, integration, or AI automation for the problem, not the other way round." },
      ];

  const services = isPl
    ? [
        { title: "Automatyzacja AI", text: "Odpowiedzi na zapytania w kilka sekund, dane między programami bez przepisywania i raporty, które przychodzą same.", href: "/uslugi/automatyzacja-i-ai", highlight: true },
        { title: "Aplikacje dla firm", text: "Panel klienta, system wewnętrzny albo aplikacja mobilna zamiast arkuszy, maili i telefonów.", href: "/uslugi/aplikacje-internetowe-i-mobilne" },
        { title: "Strony internetowe", text: "Szybka strona, która pokazuje się w Google na lokalne zapytania i zamienia odwiedziny w telefony.", href: "/uslugi/strony-internetowe" },
        { title: "Systemy rezerwacji", text: "Kalendarz dostępności, płatności online, przypomnienia i integracje z CRM.", href: "/uslugi/systemy-rezerwacji-online" },
        { title: "DevOps", text: "Aktualizacje bez przestojów, kopie zapasowe i powiadomienia o awariach (CI/CD, chmura, Docker).", href: "/uslugi/devops-wdrozenia" },
        { title: "Utrzymanie i naprawy", text: "Przejmuję projekt po innym wykonawcy, naprawiam błędy, przyspieszam stronę i poprawiam widoczność w Google.", href: "/uslugi/naprawa-optymalizacja-utrzymanie" },
      ]
    : [
        { title: "AI automation", text: "Replies to enquiries in seconds, data between your software without retyping, and reports that arrive by themselves.", href: "/en/services/automation-and-ai", highlight: true },
        { title: "Business applications", text: "A customer portal, internal system, or mobile app instead of spreadsheets, emails, and phone calls.", href: "/en/services/web-and-mobile-applications" },
        { title: "Websites", text: "A fast website that shows up in local Google searches and turns visits into calls.", href: "/en/services/web-development" },
        { title: "Booking systems", text: "Availability calendar, online payments, reminders, and CRM integrations.", href: "/en/services/online-booking-systems" },
        { title: "DevOps", text: "Updates without downtime, backups, and outage alerts (CI/CD, cloud, Docker).", href: "/en/services/devops-deployment" },
        { title: "Maintenance and fixes", text: "I take over projects from other vendors, fix bugs, speed up the site, and improve Google visibility.", href: "/en/services/fixes-optimization-maintenance" },
      ];

  const localList = isPl
    ? ["Aplikacje mobilne dla pracowników terenowych i serwisu", "Systemy rezerwacji dla gabinetów, salonów i usług lokalnych", "Integracje CRM/ERP i panele klienta", "Strony firmowe pod lokalne SEO"]
    : ["Mobile apps for field staff and service teams", "Booking systems for clinics, salons, and local services", "CRM/ERP integrations and customer portals", "Business websites for local SEO"];

  return (
    <>
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: isPl ? "Strona główna" : "Home", href: isPl ? "/" : "/en" }, { label: isPl ? "Programista Kraków" : "Software developer Krakow" }]}
        eyebrow={isPl ? "Programista Kraków" : "Software developer · Krakow"}
        title={
          isPl ? (
            <>
              Usługi IT w Krakowie: programista, który <span className="text-primary">rozumie technologię i biznes</span>
            </>
          ) : (
            <>
              IT services in Krakow: a developer who <span className="text-primary">understands technology and business</span>
            </>
          )
        }
        lead={
          isPl
            ? "Strony internetowe, aplikacje, automatyzacje AI, systemy rezerwacji i integracje dla firm z Krakowa i Małopolski. Spotkanie na miejscu, bezpośredni kontakt z programistą i ceny znane przed startem."
            : "Websites, apps, AI automation, booking systems, and integrations for companies in Krakow and Lesser Poland. Meetings on site, direct contact with the developer, and prices known before we start."
        }
        facts={
          isPl
            ? [
                { label: "Biuro", value: "Rynek Główny 34/15, Kraków" },
                { label: "Współpraca", value: "na miejscu lub zdalnie" },
                { label: "Start", value: "propozycja w 2–5 dni" },
              ]
            : [
                { label: "Office", value: "Rynek Główny 34/15, Krakow" },
                { label: "Cooperation", value: "on site or remotely" },
                { label: "Start", value: "proposal in 2–5 days" },
              ]
        }
      />

      <AboutIntro lang={lang} />

      {/* Lokalny przykład z Krakowa (klient anonimowy): panel terminów szkoleń BHP. */}
      <Section id="krakow-case" labelledBy="krakow-case-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="krakow-case-heading" className="section-heading">
              {isPl ? "Przykład z Krakowa: firma szkoleniowa BHP" : "A Krakow example: a safety training company"}
            </h2>
            <p className="section-lead mt-4">
              {isPl
                ? "Krakowska firma szkoleniowa ręcznie sprawdzała, komu kończy się szkolenie. Panel wylicza terminy, wysyła klientom przypomnienia 60 i 30 dni wcześniej, a klient wybiera termin z wiadomości. Biuro zajmuje się tylko tymi, którzy nie odpowiedzieli."
                : "A Krakow training company checked by hand whose training was expiring. The panel calculates the deadlines, sends clients reminders 60 and 30 days ahead, and the client picks a date from the message. The office only deals with those who didn't reply."}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={isPl ? "/realizacje/panel-terminow-szkolen-bhp" : "/en/case-studies/health-and-safety-training-deadline-panel"} className="btn-secondary">
                {isPl ? "Zobacz opis realizacji" : "Read the case study"}
                <ArrowRightIcon size={16} />
              </Link>
              <Link href={isPl ? "/kontakt?temat=terminy#contact" : "/en/contact?topic=terminy#contact"} data-cta="local_case" className="btn-primary">
                {isPl ? "Potrzebuję podobnego rozwiązania" : "I need a similar solution"}
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
          <BhpPanelMock lang={lang} compact />
        </div>
      </Section>

      <Section id="local-work" labelledBy="local-work-heading">
        <SectionHeader
          id="local-work-heading"
          title={isPl ? "Realizacje, które działają u klientów" : "Projects running for real clients"}
          lead={
            isPl
              ? "Aplikacje i strony, które zaprojektowałem, napisałem i utrzymuję — od panelu z ceną dnia dla dostawcy paliwa po aplikację do ewidencji czasu pracy."
              : "Apps and websites I designed, built, and maintain — from a daily-price panel for a fuel supplier to a time-tracking app."
          }
          action={
            <Link href={isPl ? "/#realizations" : "/en#realizations"} className="btn-link">
              {isPl ? "Szczegóły i zrzuty ekranu" : "Details and screenshots"}
              <ArrowRightIcon size={16} />
            </Link>
          }
        />
        <ul className="border-b border-ink/15" role="list">
          {projects.map((project) => (
            <li key={project.id} className="grid gap-x-8 gap-y-2 border-t border-ink/15 py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,1fr)] md:items-baseline">
              <h3 className="font-display text-xl font-semibold text-ink">
                {project.name[lang]}
                <span className="block text-sm font-normal text-muted">{project.projectType[lang]}</span>
              </h3>
              <p className="text-[0.98rem] leading-relaxed text-ink-soft">{project.shortDescription[lang]}</p>
              <p className="text-sm text-muted">
                <span className="font-display text-lg font-semibold text-primary">{project.results[0].value[lang]}</span> {project.results[0].label[lang]}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <FeatureGrid
        id="local-services"
        eyebrow={isPl ? "Usługi" : "Services"}
        title={isPl ? "Co tworzę dla firm z Krakowa i okolic" : "What I build for companies in and around Krakow"}
        items={services}
        columns={3}
        moreLabel={isPl ? "Zobacz usługę" : "View service"}
      />

      <Section id="krakow-automation" tone="muted" labelledBy="krakow-automation-heading">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div>
            <SectionHeader
              id="krakow-automation-heading"
              eyebrow={isPl ? "Automatyzacja AI Kraków" : "AI automation Krakow"}
              title={isPl ? "Automatyzacja AI w Krakowie: wdrożenia dla lokalnych firm" : "AI automation in Krakow: implementations for local companies"}
              lead={
                isPl
                  ? "Firmy z Krakowa i Małopolski najczęściej pytają o automatyzację obsługi zapytań i zgłoszeń, integrację CRM z formularzami i sklepem, automatyczne raporty oraz agentów AI, którzy odciążają biuro. Wdrażam takie rozwiązania od 2 500 zł netto, a pierwsze efekty widać po 3–14 dniach roboczych."
                  : "Companies in Krakow and Lesser Poland most often ask about automating enquiries and tickets, connecting the CRM with forms and the store, automated reports, and AI agents that relieve the office. I deliver these from PLN 2,500 net, with first results after 3–14 business days."
              }
              className="!mb-8"
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={isPl ? "/uslugi/automatyzacja-i-ai" : "/en/services/automation-and-ai"} className="btn-primary">
                {isPl ? "Automatyzacje AI dla firm" : "AI automation for companies"}
                <ArrowRightIcon size={18} />
              </Link>
              <Link href={isPl ? "/kontakt#ai-advisor" : "/en/contact#ai-advisor"} className="btn-secondary">
                <SparkIcon size={18} className="text-primary" />
                {isPl ? "Zapytaj asystenta AI" : "Ask the AI advisor"}
              </Link>
            </div>
          </div>
          <div className="card">
            <h3 className="font-sans text-lg font-semibold text-ink">{isPl ? "Najczęściej dla firm z Krakowa" : "Most often for Krakow companies"}</h3>
            <ul className="mt-5 space-y-3">
              {localList.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
                  <CheckIcon size={16} className="mt-1 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-ink/[0.08] pt-5 text-sm leading-relaxed text-muted">
              {isPl
                ? "Mogę spotkać się na miejscu w Krakowie, żeby przejść przez proces z zespołem, a wdrożenie i utrzymanie prowadzić zdalnie."
                : "I can meet on site in Krakow to walk through the process with your team, and run delivery and maintenance remotely."}
            </p>
          </div>
        </div>
      </Section>

      <FeatureGrid
        id="business-approach"
        eyebrow={isPl ? "Podejście" : "Approach"}
        title={isPl ? "Biznesowe podejście do programowania" : "A business-first approach to software"}
        items={approach}
        columns={3}
      />

      <Section id="local-faq" tone="muted" labelledBy="local-faq-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <SectionHeader id="local-faq-heading" title={isPl ? "Pytania firm z Krakowa" : "Questions from Krakow companies"} className="!mb-6" />
            <p className="flex items-start gap-2 text-ink-soft">
              <PinIcon size={18} className="mt-1 shrink-0 text-primary" />
              <span>
                ML DevWorks, Rynek Główny 34/15, 31-010 Kraków
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-link mt-2 flex w-fit text-sm">
                  {isPl ? "Mapa i opinie w Google" : "Map and Google reviews"}
                  <ArrowRightIcon size={14} />
                </a>
              </span>
            </p>
            <p className="mt-4 text-ink-soft">
              <a href="tel:+48516598792" className="font-semibold text-ink hover:text-primary">
                +48 516 598 792
              </a>
              <span className="text-muted"> · </span>
              <a href="mailto:office@ml-devworks.com" className="hover:text-primary">
                office@ml-devworks.com
              </a>
            </p>
          </div>
          <FaqAccordion items={localFaq[lang]} />
        </div>
      </Section>

      <PricingSection lang={lang} />
      <CtaBand lang={lang} />
    </>
  );
}
