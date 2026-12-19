import Link from "next/link";
import OpenAssistantButton from "@/components/ai-assistant/OpenAssistantButton";
import { ArrowRightIcon, CheckIcon, MailIcon, PhoneIcon, SparkIcon } from "@/components/ui/icons";

interface CtaBandProps {
  lang?: "pl" | "en";
  title?: string;
  text?: string;
}

/**
 * Końcowe wezwanie do działania: ta sama obietnica na każdej podstronie.
 * Klient ma od razu dwie drogi: formularz albo asystent AI, plus telefon i e-mail.
 */
export default function CtaBand({ lang = "pl", title, text }: CtaBandProps) {
  const isPl = lang === "pl";
  const points = isPl
    ? ["Propozycja w 2–5 dni", "Bezpłatny prototyp, gdy da się go pokazać na przykładzie", "Cena znana przed startem"]
    : ["A proposal in 2–5 days", "A free prototype when it can be shown on an example", "Price agreed before we start"];

  return (
    <section className="section-y relative" aria-labelledby="cta-band-heading">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-primary/[0.05] px-6 py-12 md:px-14 md:py-16">
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <h2 id="cta-band-heading" className="section-heading">
                {title ?? (isPl ? "Opisz proces. Wrócę z propozycją, zanim cokolwiek zapłacisz." : "Describe the process. I'll come back with a proposal before you pay anything.")}
              </h2>
              <p className="section-lead mt-4">
                {text ??
                  (isPl
                    ? "Wystarczy kilka zdań: co dziś robicie ręcznie i ile to zajmuje. Wrócę z zakresem, ceną i — gdy to możliwe — prostym prototypem."
                    : "A few sentences are enough: what you do manually today and how long it takes. I'll come back with a scope, a price, and — where possible — a simple prototype.")}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-ink">
                    <CheckIcon size={16} className="text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <Link href={isPl ? "/kontakt" : "/en/contact"} className="btn-primary w-full">
                {isPl ? "Opisz projekt" : "Describe your project"}
                <ArrowRightIcon size={18} />
              </Link>
              <OpenAssistantButton fallbackHref={isPl ? "/kontakt#ai-advisor" : "/en/contact#ai-advisor"} className="btn-secondary w-full">
                <SparkIcon size={18} className="text-primary" />
                {isPl ? "Zapytaj asystenta AI" : "Ask the AI advisor"}
              </OpenAssistantButton>
              <Link href={isPl ? "/kontakt#booking" : "/en/contact#booking"} className="btn-link justify-center">
                {isPl ? "Wolisz rozmowę? Umów 15 minut" : "Prefer a call? Book 15 minutes"}
                <ArrowRightIcon size={16} />
              </Link>
              <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-muted">
                <a href="tel:+48516598792" className="inline-flex items-center gap-1.5 hover:text-ink">
                  <PhoneIcon size={15} />
                  +48 516 598 792
                </a>
                <a href="mailto:office@ml-devworks.com" className="inline-flex items-center gap-1.5 hover:text-ink">
                  <MailIcon size={15} />
                  office@ml-devworks.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
