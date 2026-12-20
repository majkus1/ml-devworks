import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBand from "@/components/ui/CtaBand";
import MobileContactBar from "@/components/ui/MobileContactBar";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { PRICE_FACTORS, PRICE_GROUPS } from "@/lib/pricing";
import { OFFER } from "@/lib/offer";

export const pricingFaq = {
  pl: [
    {
      q: "Ile kosztuje automatyzacja procesu w firmie?",
      a: "Automatyzacja jednego procesu, np. zapytań do CRM, faktur z maila albo raportu, kosztuje od 2 500 zł netto i zwykle trwa 3–14 dni roboczych. Agent AI z bazą wiedzy firmy kosztuje od ok. 8 000 zł netto, a integracja kilku systemów zwykle 8 000–18 000 zł netto.",
    },
    {
      q: "Ile kosztuje wdrożenie automatyzacji procesów biznesowych?",
      a: "Zależy od liczby procesów i systemów. Zwykle zaczyna się od jednego procesu (od 2 500 zł netto), a kolejne dochodzą etapami, gdy pierwszy działa. Dokładną cenę i zakres znasz przed startem: w 2–5 dni od otrzymania opisu wracam z propozycją.",
    },
    {
      q: "Czy oprócz wdrożenia płaci się abonament?",
      a: "Utrzymanie (hosting, monitoring, poprawki) to osobna, stała opłata miesięczna ustalona w wycenie. Koszty usług zewnętrznych, np. API modeli AI albo płatne API dostawców, zależą od skali i pokazuję je przed startem.",
    },
    {
      q: "Czy ceny są netto?",
      a: "Tak, wszystkie ceny na stronie są cenami netto, bez podatku VAT.",
    },
    {
      q: "Czy dostanę bezpłatny prototyp?",
      a: "W ciągu 2–5 dni od otrzymania opisu wracam z propozycją rozwiązania. Jeśli da się ją pokazać na prostym przykładzie, np. na kilku Twoich zapytaniach albo fakturach, przygotowuję bezpłatny prototyp. Przy większych systemach prototyp powstaje w ramach wdrożenia.",
    },
    {
      q: "Jak policzyć, czy automatyzacja się opłaci?",
      a: "Policz godziny, które proces zabiera zespołowi, i pomnóż przez koszt godziny pracy. Kalkulator na blogu pokazuje, po ilu miesiącach zwraca się wdrożenie, i rozróżnia wartość odzyskanego czasu od oszczędności gotówki.",
    },
  ],
  en: [
    {
      q: "How much does automating a business process cost?",
      a: "Automating one process, e.g. enquiries to a CRM, invoices from email, or a report, costs from PLN 2,500 net and usually takes 3–14 business days. An AI agent with a company knowledge base costs from about PLN 8,000 net, and integrating several systems usually PLN 8,000–18,000 net.",
    },
    {
      q: "How much does business process automation cost overall?",
      a: "It depends on the number of processes and systems. It usually starts with one process (from PLN 2,500 net), and more are added in stages once the first one works. You know the exact price and scope before we start: within 2–5 days of receiving your description I come back with a proposal.",
    },
    {
      q: "Is there a subscription on top of the implementation?",
      a: "Maintenance (hosting, monitoring, fixes) is a separate fixed monthly fee agreed in the quote. External service costs, such as AI model APIs or paid vendor APIs, depend on volume and I show them before we start.",
    },
    { q: "Are the prices net?", a: "Yes, all prices on this page are net, excluding VAT." },
    {
      q: "Will I get a free prototype?",
      a: "Within 2–5 days of receiving your description I come back with a proposed solution. If it can be shown on a simple example, e.g. a few of your enquiries or invoices, I build a free prototype. For larger systems the prototype is part of the implementation.",
    },
    {
      q: "How do I check whether automation pays off?",
      a: "Count the hours the process takes your team and multiply by the cost of a working hour. The calculator on the blog shows how many months the implementation takes to pay back, and separates the value of time won back from cash savings.",
    },
  ],
};

/** Cennik: wszystkie ceny „od” z zakresem i czasem, czynniki ceny, utrzymanie, FAQ. */
export default function PricingPageContent({ lang }: { lang: "pl" | "en" }) {
  const isPl = lang === "pl";
  const labels = isPl
    ? { service: "Usługa", scope: "Zakres", price: "Cena", time: "Czas", details: "Szczegóły" }
    : { service: "Service", scope: "Scope", price: "Price", time: "Timeline", details: "Details" };

  return (
    <>
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: isPl ? "Strona główna" : "Home", href: isPl ? "/" : "/en" }, { label: isPl ? "Cennik" : "Pricing" }]}
        title={
          isPl ? (
            <>
              Cennik: ile kosztuje <span className="text-primary">automatyzacja, integracja i aplikacja</span>
            </>
          ) : (
            <>
              Pricing: what <span className="text-primary">automation, integration, and apps</span> cost
            </>
          )
        }
        lead={
          isPl
            ? "Ceny netto „od” dla konkretnego zakresu, z typowym czasem realizacji. Dokładną kwotę znasz przed startem, a utrzymanie i koszty zewnętrzne są opisane osobno."
            : "Net 'from' prices for a specific scope, with typical timelines. You know the exact amount before we start, and maintenance and external costs are described separately."
        }
        primaryCta={{ label: OFFER[lang].ctaPrimary, href: isPl ? "/kontakt#contact" : "/en/contact#contact" }}
      >
        <p className="mt-8 flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-muted">
          <CheckIcon size={18} className="mt-0.5 shrink-0 text-primary" />
          {OFFER[lang].rule}
        </p>
      </PageHero>

      {PRICE_GROUPS.map((group, gi) => (
        <Section key={group.id} id={group.id} tone={gi % 2 ? "muted" : "default"} spacing="tight" labelledBy={`${group.id}-heading`}>
          <h2 id={`${group.id}-heading`} className="section-heading mb-6 !text-3xl md:!text-[2rem]">
            {group.title[lang]}
          </h2>
          {/* Telefon: karty zamiast tabeli przewijanej w bok. */}
          <ul className="space-y-3 md:hidden">
            {group.rows.map((row) => (
              <li key={row.name.pl} className="rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-4">
                <Link href={row.href[lang]} className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:text-primary">
                  {row.name[lang]}
                </Link>
                <p className="mt-1 text-sm text-muted">{row.scope[lang]}</p>
                <p className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 text-[0.95rem]">
                  <span className="font-semibold text-primary">{row.price[lang]}</span>
                  <span className="text-muted">{row.time[lang]}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-hidden rounded-2xl border border-ink/[0.08] md:block">
            <table className="w-full text-left text-[0.95rem]">
              <thead className="bg-ink/[0.04] text-xs uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">{labels.service}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{labels.scope}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{labels.price}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{labels.time}</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => (
                  <tr key={row.name.pl} className="border-t border-ink/[0.06] align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">
                      <Link href={row.href[lang]} className="underline decoration-ink/25 underline-offset-4 hover:text-primary">
                        {row.name[lang]}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-ink-soft">{row.scope[lang]}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-primary">{row.price[lang]}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-ink-soft">{row.time[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ))}

      <Section id="od-czego-zalezy" labelledBy="factors-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeader id="factors-heading" title={isPl ? "Od czego zależy cena" : "What the price depends on"} className="!mb-6" />
            <ul className="space-y-3">
              {PRICE_FACTORS[lang].map((factor) => (
                <li key={factor} className="flex items-start gap-3 leading-relaxed text-ink-soft">
                  <CheckIcon size={18} className="mt-1 shrink-0 text-primary" />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-accent h-fit">
            <h2 className="font-sans text-xl font-semibold text-ink">{isPl ? "Utrzymanie i koszty zewnętrzne" : "Maintenance and external costs"}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              {isPl
                ? "Utrzymanie (hosting, monitoring, poprawki i dostosowanie do zmian w systemach dostawców) to osobna, stała opłata miesięczna ustalona w wycenie. Koszty usług zewnętrznych, np. API modeli AI albo płatne API dostawców, zależą od skali i pokazuję je przed startem. Prawa do kodu określa umowa, a konta i dane są po Twojej stronie."
                : "Maintenance (hosting, monitoring, fixes, and adapting to vendor system changes) is a separate fixed monthly fee agreed in the quote. External service costs, such as AI model APIs or paid vendor APIs, depend on volume and I show them before we start. Code rights are set out in the contract, and accounts and data stay on your side."}
            </p>
            <Link
              href={isPl ? "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi" : "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi"}
              className="btn-link mt-5"
            >
              {isPl ? "Kalkulator: po ilu miesiącach zwróci się automatyzacja" : "Calculator: how many months until automation pays back"}
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="faq" tone="muted" labelledBy="pricing-faq-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeader id="pricing-faq-heading" title={isPl ? "Pytania o ceny" : "Pricing questions"} className="!mb-6" />
          <FaqAccordion items={pricingFaq[lang]} />
        </div>
      </Section>

      <CtaBand
        lang={lang}
        title={isPl ? "Poznaj cenę dla swojego procesu" : "Get a price for your process"}
        text={isPl ? "Opisz w kilku zdaniach, co robicie ręcznie i w jakich narzędziach. W 2–5 dni wrócę z zakresem i ceną." : "Describe in a few sentences what you do manually and in which tools. Within 2–5 days I'll come back with a scope and a price."}
      />
      <MobileContactBar lang={lang} />
    </>
  );
}
