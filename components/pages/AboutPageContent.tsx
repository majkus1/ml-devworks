import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CtaBand from "@/components/ui/CtaBand";
import ProcessSteps from "@/components/ui/ProcessSteps";
import { ArrowRightIcon, CheckIcon, LinkedInIcon } from "@/components/ui/icons";
import { caseStudies, caseStudyHref } from "@/lib/case-studies";
import { LINKEDIN_URL } from "@/lib/profile";
import { OFFER } from "@/lib/offer";

/**
 * O mnie (E-E-A-T, odpowiedzi asystentów AI na pytanie „kto”): kim jestem, czym się zajmuję, jak pracuję,
 * realizacje z linkami i kontakt. Tylko sprawdzalne fakty — bez lat doświadczenia i liczb, których nie podano.
 */
export default function AboutPageContent({ lang }: { lang: "pl" | "en" }) {
  const isPl = lang === "pl";
  const t = isPl
    ? {
        crumbs: [{ label: "Strona główna", href: "/" }, { label: "O mnie" }],
        h1: "Michał Lipka — programista i analityk biznesowy, ML DevWorks",
        lead: "Automatyzuję obsługę zapytań, raporty, faktury i terminy oraz łączę systemy firmowe dla małych i średnich firm. Pracujesz bezpośrednio ze mną: od analizy procesu, przez wdrożenie, po utrzymanie.",
        facts: [
          ["Marka", "ML DevWorks"],
          ["Biuro", "Rynek Główny 34/15, 31-010 Kraków"],
          ["Współpraca", "na miejscu w Krakowie lub zdalnie, Polska i UE, po polsku i angielsku"],
          ["Opinie", "5,0 w opiniach Google"],
        ],
        whatTitle: "Czym się zajmuję",
        what: [
          "Automatyzacje procesów: zapytania i wyceny, faktury i KSeF, raporty, przypomnienia o terminach.",
          "Integracje systemów: sklep, ERP, program do faktur, CRM, arkusze — przez API albo wymianę plików.",
          "Aplikacje i panele dla firm: web i mobile, role, raporty, powiadomienia, asystent AI.",
          "Strony firmowe, sklepy i systemy rezerwacji, wdrożenia w chmurze i utrzymanie.",
        ],
        approachTitle: "Jak podchodzę do projektów",
        approach: [
          "Najpierw proces, potem technologia: liczę, gdzie ginie czas i pieniądze, i zaczynam od jednego procesu.",
          "System robi powtarzalną część, a decyzje i wyjątki zostają u ludzi — z jasną listą tego, co wymaga sprawdzenia.",
          "Narzędzia AI przyspieszają moją pracę, ale za architekturę, bezpieczeństwo i działanie u klienta odpowiadam ja.",
          "Konta i dane są po stronie klienta, prawa do kodu określa umowa, a utrzymanie ma stałą, znaną opłatę.",
        ],
        workTitle: "Wybrane realizacje",
        workLead: "Aplikacje własne i wdrożenia dla klientów, z opisem problemu, rozwiązania i efektu.",
        ownLabel: "Projekty własne: ",
        own: "Planopia (aplikacja do ewidencji czasu pracy, urlopów i grafików) oraz Czat Sportowy (aplikacja z AI, w rozwoju).",
        allWork: "Wszystkie realizacje",
        contact: "Kontakt",
        linkedin: "Profil na LinkedIn",
        imgAlt: "Michał Lipka, programista, ML DevWorks",
      }
    : {
        crumbs: [{ label: "Home", href: "/en" }, { label: "About" }],
        h1: "Michał Lipka — developer and business analyst, ML DevWorks",
        lead: "I automate enquiry handling, reports, invoices, and deadlines, and connect company systems for small and mid-sized businesses. You work directly with me: from process analysis through implementation to maintenance.",
        facts: [
          ["Brand", "ML DevWorks"],
          ["Office", "Rynek Główny 34/15, 31-010 Krakow, Poland"],
          ["Cooperation", "on site in Krakow or remotely, Poland and the EU, in Polish and English"],
          ["Reviews", "5.0 on Google reviews"],
        ],
        whatTitle: "What I do",
        what: [
          "Process automation: enquiries and quotes, invoices and KSeF, reports, deadline reminders.",
          "System integration: online store, ERP, invoicing software, CRM, spreadsheets — via API or file exchange.",
          "Business apps and portals: web and mobile, roles, reports, notifications, an AI assistant.",
          "Business websites, online stores, and booking systems, cloud deployment, and maintenance.",
        ],
        approachTitle: "How I approach projects",
        approach: [
          "Process first, technology second: I work out where time and money are lost and start with one process.",
          "The system does the repetitive part, and decisions and exceptions stay with people — with a clear list of what needs checking.",
          "AI tools speed up my work, but I'm responsible for architecture, security, and whether it works for the client.",
          "Accounts and data stay on the client's side, code rights are set out in the contract, and maintenance has a known fixed fee.",
        ],
        workTitle: "Selected work",
        workLead: "Own products and client projects, with the problem, the solution, and the result.",
        ownLabel: "Own products: ",
        own: "Planopia (time tracking, leave, and scheduling app) and Czat Sportowy (an AI app, in development).",
        allWork: "All case studies",
        contact: "Contact",
        linkedin: "LinkedIn profile",
        imgAlt: "Michał Lipka, developer, ML DevWorks",
      };

  return (
    <>
      <header className="relative overflow-hidden pt-28 md:pt-36">
        <div className="container-site relative pb-14 md:pb-20">
          <Breadcrumbs className="mb-8" items={t.crumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
            <div>
              <h1 className="font-display text-[2.2rem] font-semibold leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl">{t.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{t.lead}</p>
              <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink/[0.08] bg-ink/[0.06] sm:grid-cols-2">
                {t.facts.map(([label, value]) => (
                  <div key={label} className="bg-background/90 px-5 py-4">
                    <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{label}</dt>
                    <dd className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={isPl ? "/kontakt#contact" : "/en/contact#contact"} className="btn-primary" data-cta="about">
                  {OFFER[lang].ctaPrimary}
                  <ArrowRightIcon size={18} />
                </Link>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" className="btn-secondary">
                  <LinkedInIcon size={18} className="text-[#0a66c2]" />
                  {t.linkedin}
                </a>
              </div>
            </div>
            <Image src="/ja.webp" alt={t.imgAlt} width={720} height={900} priority sizes="(min-width: 1024px) 30vw, 80vw" className="mx-auto w-full max-w-sm rounded-2xl border border-ink/10 object-cover" />
          </div>
        </div>
      </header>

      <Section id="co-robie" labelledBy="about-what-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeader id="about-what-heading" title={t.whatTitle} className="!mb-6" />
            <ul className="space-y-3">
              {t.what.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-soft">
                  <CheckIcon size={18} className="mt-1 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader id="about-approach-heading" title={t.approachTitle} className="!mb-6" />
            <ul className="space-y-3">
              {t.approach.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-soft">
                  <CheckIcon size={18} className="mt-1 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="realizacje" tone="muted" labelledBy="about-work-heading">
        <SectionHeader
          id="about-work-heading"
          title={t.workTitle}
          lead={t.workLead}
          action={
            <Link href={isPl ? "/realizacje" : "/en/case-studies"} className="btn-link">
              {t.allWork}
              <ArrowRightIcon size={16} />
            </Link>
          }
        />
        <ul className="border-b border-ink/15" role="list">
          {caseStudies.map((item) => (
            <li key={item.id} className="grid gap-x-8 gap-y-2 border-t border-ink/15 py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,1fr)] md:items-baseline">
              <h3 className="font-display text-xl font-semibold text-ink">
                <Link href={caseStudyHref(item, lang)} className="hover:text-primary">
                  {item.name[lang]}
                </Link>
              </h3>
              <p className="text-[0.98rem] leading-relaxed text-ink-soft">{item.title[lang]}</p>
              <p className="text-sm text-muted">
                <span className="font-display text-lg font-semibold text-primary">{item.results[0].value[lang]}</span> {item.results[0].label[lang]}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-soft">
          <span className="font-semibold text-ink">{t.ownLabel}</span>
          {t.own}
        </p>
      </Section>

      <ProcessSteps lang={lang} />
      <CtaBand lang={lang} />
    </>
  );
}
