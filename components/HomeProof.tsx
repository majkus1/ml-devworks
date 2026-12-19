import Image from "next/image";
import Link from "next/link";
import { BhpPanelMock, BrowserFrame } from "@/components/case-study/CaseVisuals";
import { ArrowRightIcon } from "@/components/ui/icons";
import { contactHrefWithTopic } from "@/lib/contact-topics";

/**
 * Dowód zaraz po pierwszym ekranie: najpierw realizacja najbliższa kupującemu automatyzację (panel terminów BHP,
 * klient anonimowy), potem Planopia (produkt własny). Linki są zwykłymi <a>, formularz dostaje wybrany temat.
 */
export default function HomeProof({ lang = "pl" }: { lang?: "pl" | "en" }) {
  const isPl = lang === "pl";
  const t = isPl
    ? {
        heading: "Jak firma szkoleniowa pilnuje terminów BHP",
        text: "Wcześniej biuro ręcznie sprawdzało, komu kończy się szkolenie. Teraz panel wylicza terminy, wysyła przypomnienia 60 i 30 dni wcześniej, a klient wybiera termin z wiadomości.",
        human: "Biuro decyduje tylko tam, gdzie klient nie odpowiedział.",
        caseLink: "Zobacz, jak działa panel",
        caseHref: "/realizacje/panel-terminow-szkolen-bhp",
        similar: "Potrzebuję podobnego rozwiązania",
        service: "System przypomnień o terminach: zakres i ceny",
        serviceHref: "/uslugi/system-przypomnien-o-terminach",
        planopiaHeading: "Planopia: ewidencja czasu i eksport miesięczny",
        planopiaText: "Moja aplikacja do ewidencji czasu pracy, urlopów i grafików. Raport miesięczny w PDF lub Excelu powstaje jednym kliknięciem, zamiast składania arkuszy od kierowników.",
        planopiaReady: "Sprawdź gotową Planopię",
        planopiaOwn: "Porozmawiaj o własnym systemie",
        planopiaCase: "Opis realizacji",
        planopiaCaseHref: "/realizacje/planopia-ewidencja-czasu-pracy",
        planopiaAlt: "Planopia: statystyki czasu pracy zespołu",
      }
    : {
        heading: "How a training company keeps safety training deadlines",
        text: "The office used to check by hand whose training was expiring. Now the panel calculates the deadlines, sends reminders 60 and 30 days ahead, and the client picks a date straight from the message.",
        human: "The office only steps in where a client hasn't replied.",
        caseLink: "See how the panel works",
        caseHref: "/en/case-studies/health-and-safety-training-deadline-panel",
        similar: "I need a similar solution",
        service: "Deadline reminder system: scope and pricing",
        serviceHref: "/en/services/deadline-reminder-system",
        planopiaHeading: "Planopia: time tracking and monthly export",
        planopiaText: "My app for time tracking, leave, and schedules. The monthly report in PDF or Excel takes one click instead of merging spreadsheets from managers.",
        planopiaReady: "Try the ready-made Planopia",
        planopiaOwn: "Talk about your own system",
        planopiaCase: "Case study",
        planopiaCaseHref: "/en/case-studies/planopia-time-tracking-app",
        planopiaAlt: "Planopia: team time statistics",
      };

  const arrow = <ArrowRightIcon size={16} />;

  return (
    <section id="dowod" className="section-y relative scroll-mt-24" aria-labelledby="proof-heading">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="proof-heading" className="section-heading max-w-xl">
              {t.heading}
            </h2>
            <p className="section-lead mt-4 max-w-xl">{t.text}</p>
            <p className="mt-3 max-w-xl text-[0.95rem] text-muted">{t.human}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={contactHrefWithTopic("terminy", lang, true)} className="btn-primary" data-cta="proof_bhp" data-service="deadline_reminders">
                {t.similar}
                {arrow}
              </a>
              <Link href={t.caseHref} className="btn-secondary">
                {t.caseLink}
                {arrow}
              </Link>
            </div>
            <Link href={t.serviceHref} className="mt-5 inline-block text-sm font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 hover:text-primary">
              {t.service}
            </Link>
          </div>
          <BhpPanelMock lang={lang} compact />
        </div>

        <div className="mt-14 grid items-center gap-8 border-t border-ink/10 pt-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
          <BrowserFrame url="planopia.pl" className="hidden md:block">
            <Image
              src="/realizacje/planopia-app-dashboard-stats.webp"
              alt={t.planopiaAlt}
              width={1600}
              height={879}
              sizes="(min-width: 768px) 35vw, 90vw"
              className="aspect-[16/9] h-auto w-full object-cover object-top"
            />
          </BrowserFrame>
          <div>
            <h3 className="font-display text-2xl font-semibold text-ink">{t.planopiaHeading}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{t.planopiaText}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="https://planopia.pl" target="_blank" rel="noopener noreferrer" className="btn-link">
                {t.planopiaReady}
                {arrow}
              </a>
              <a href={contactHrefWithTopic("ewidencja", lang, true)} className="btn-link" data-cta="proof_planopia" data-service="time_tracking">
                {t.planopiaOwn}
                {arrow}
              </a>
              <Link href={t.planopiaCaseHref} className="text-sm font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 hover:text-primary">
                {t.planopiaCase}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
