import Image from "next/image";
import Link from "next/link";
import { BhpPanelMock, BrowserFrame } from "@/components/case-study/CaseVisuals";
import { ArrowRightIcon } from "@/components/ui/icons";
import { contactHrefWithTopic } from "@/lib/contact-topics";

/**
 * Dwie realizacje w zwartej formie, tuż przed galerią: panel terminów BHP (klient anonimowy) i Planopia (produkt własny).
 * Na górze strony są konkrety (co automatyzuję i za ile), dowód stoi niżej i zajmuje mniej niż jeden ekran.
 */
export default function HomeProof({ lang = "pl" }: { lang?: "pl" | "en" }) {
  const isPl = lang === "pl";
  const t = isPl
    ? {
        section: "Dwa systemy, które już pracują",
        heading: "Jak firma szkoleniowa pilnuje terminów BHP",
        text: "Panel wylicza terminy, wysyła przypomnienia 60 i 30 dni wcześniej, a klient wybiera datę z wiadomości. Biuro dzwoni tylko tam, gdzie nie ma odpowiedzi.",
        caseLink: "Zobacz, jak działa panel",
        caseHref: "/realizacje/panel-terminow-szkolen-bhp",
        similar: "Potrzebuję podobnego rozwiązania",
        service: "Zakres i ceny",
        serviceHref: "/uslugi/system-przypomnien-o-terminach",
        planopiaHeading: "Planopia: ewidencja czasu i eksport miesięczny",
        planopiaText: "Moja aplikacja do ewidencji czasu pracy, urlopów i grafików. Raport miesięczny w PDF lub Excelu powstaje jednym kliknięciem.",
        planopiaReady: "Sprawdź gotową Planopię",
        planopiaOwn: "Porozmawiaj o własnym systemie",
        planopiaCase: "Opis realizacji",
        planopiaCaseHref: "/realizacje/planopia-ewidencja-czasu-pracy",
        planopiaAlt: "Planopia: statystyki czasu pracy zespołu",
      }
    : {
        section: "Two systems already at work",
        heading: "How a training company keeps safety training deadlines",
        text: "The panel calculates the deadlines, sends reminders 60 and 30 days ahead, and the client picks a date from the message. The office only calls where there's no reply.",
        caseLink: "See how the panel works",
        caseHref: "/en/case-studies/health-and-safety-training-deadline-panel",
        similar: "I need a similar solution",
        service: "Scope and pricing",
        serviceHref: "/en/services/deadline-reminder-system",
        planopiaHeading: "Planopia: time tracking and monthly export",
        planopiaText: "My app for time tracking, leave, and schedules. The monthly report in PDF or Excel takes one click.",
        planopiaReady: "Try the ready-made Planopia",
        planopiaOwn: "Talk about your own system",
        planopiaCase: "Case study",
        planopiaCaseHref: "/en/case-studies/planopia-time-tracking-app",
        planopiaAlt: "Planopia: team time statistics",
      };

  const arrow = <ArrowRightIcon size={16} />;
  const quiet = "text-sm font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 hover:text-primary";
  // Podglądy przycięte do tej samej wysokości, żeby oba bloki stały równo.
  const preview = "hidden h-52 overflow-hidden rounded-xl border-b border-ink/15 sm:block";

  return (
    <section id="dowod" className="relative scroll-mt-24 py-14 md:py-20" aria-labelledby="proof-heading">
      <div className="container-site">
        <h2 id="proof-heading" className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[2rem]">
          {t.section}
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          <article>
            <div className={preview}>
              <BhpPanelMock lang={lang} compact />
            </div>
            <h3 className="font-sans text-lg font-semibold text-ink sm:mt-5">{t.heading}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{t.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={contactHrefWithTopic("terminy", lang, true)} className="btn-link" data-cta="proof_bhp" data-service="deadline_reminders">
                {t.similar}
                {arrow}
              </a>
              <Link href={t.caseHref} className={quiet}>
                {t.caseLink}
              </Link>
              <Link href={t.serviceHref} className={quiet}>
                {t.service}
              </Link>
            </div>
          </article>

          <article>
            <div className={preview}>
              <BrowserFrame url="planopia.pl">
                <Image
                  src="/realizacje/planopia-app-dashboard-stats.webp"
                  alt={t.planopiaAlt}
                  width={1600}
                  height={879}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="h-auto w-full"
                />
              </BrowserFrame>
            </div>
            <h3 className="font-sans text-lg font-semibold text-ink sm:mt-5">{t.planopiaHeading}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{t.planopiaText}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="https://planopia.pl" target="_blank" rel="noopener noreferrer" className="btn-link">
                {t.planopiaReady}
                {arrow}
              </a>
              <a href={contactHrefWithTopic("ewidencja", lang, true)} className={quiet} data-cta="proof_planopia" data-service="time_tracking">
                {t.planopiaOwn}
              </a>
              <Link href={t.planopiaCaseHref} className={quiet}>
                {t.planopiaCase}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
