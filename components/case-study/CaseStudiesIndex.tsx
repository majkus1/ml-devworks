import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowRightIcon } from "@/components/ui/icons";
import { caseStudies, caseStudyHref } from "@/lib/case-studies";
import { projects } from "@/lib/projects";
import type { SiteLang } from "@/lib/services";
import { BhpPanelMock } from "@/components/case-study/CaseVisuals";

/** Lista case studies: co było problemem, co zbudowałem i jaki jest efekt. */
export default function CaseStudiesIndex({ lang }: { lang: SiteLang }) {
  const isPl = lang === "pl";

  return (
    <>
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: isPl ? "Strona główna" : "Home", href: isPl ? "/" : "/en" }, { label: isPl ? "Realizacje" : "Case studies" }]}
        title={isPl ? "Realizacje: problem, rozwiązanie i efekt" : "Case studies: problem, solution, and result"}
        lead={
          isPl
            ? "Aplikacje, panele i strony, które zaprojektowałem, napisałem i utrzymuję. Przy każdej: co klient miał na głowie, co zbudowałem i co się zmieniło."
            : "Apps, panels, and websites I designed, built, and maintain. For each: what the client struggled with, what I built, and what changed."
        }
        primaryCta={{ label: isPl ? "Opisz swój projekt" : "Describe your project", href: isPl ? "/kontakt" : "/en/contact" }}
      />

      <Section id="case-list" spacing="tight" ariaLabel={isPl ? "Lista realizacji" : "Case study list"}>
        <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2" role="list">
          {caseStudies.map((item) => {
            const project = item.projectId ? projects.find((p) => p.id === item.projectId) : undefined;
            const cover = project?.images?.[0];
            return (
              <li key={item.id}>
                <Link href={caseStudyHref(item, lang)} className="group block">
                  {cover ? (
                    <span className="block overflow-hidden rounded-xl border border-ink/10 bg-background-lighter">
                      <Image
                        src={cover}
                        alt={`${item.name[lang]} — ${isPl ? "zrzut ekranu" : "screenshot"}`}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </span>
                  ) : (
                    <span className="flex aspect-[16/10] items-start overflow-hidden rounded-xl border border-ink/10 bg-background-lighter p-4 sm:p-6">
                      <span className="block w-full transition-transform duration-500 group-hover:scale-[1.02]">
                        <BhpPanelMock lang={lang} compact />
                      </span>
                    </span>
                  )}
                  <h2 className="mt-5 font-display text-2xl font-semibold text-ink group-hover:text-primary">{item.name[lang]}</h2>
                  <p className="mt-1 text-sm text-muted">{item.client[lang]}</p>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">{item.title[lang]}</p>
                  <span className="btn-link mt-4">
                    {isPl ? "Czytaj case study" : "Read the case study"}
                    <ArrowRightIcon size={16} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-14 border-t border-ink/15 pt-6 text-ink-soft">
          {isPl ? "Więcej: " : "More: "}
          <Link
            href={isPl ? "/blog/panel-zapisow-dla-szkoly-jezykowej-studium-przypadku" : "/en/blog/enrollment-panel-for-a-language-school-case-study"}
            className="btn-link"
          >
            {isPl ? "Panel zapisów dla szkoły językowej — studium przypadku" : "Enrollment panel for a language school — case study"}
          </Link>
        </p>
      </Section>

      <CtaBand lang={lang} />
    </>
  );
}
