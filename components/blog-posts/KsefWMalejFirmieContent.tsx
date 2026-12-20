import Link from "next/link";

interface Props {
  lang: "pl" | "en";
}

/**
 * Wpis: KSeF w małej firmie — co się zmienia i które kroki z fakturami da się zautomatyzować.
 * Fakty o KSeF ogólnie i z odesłaniem do oficjalnego źródła (ksef.podatki.gov.pl); bez porad podatkowych.
 * Prowadzi do /uslugi/automatyzacja-faktur-ksef i formularza.
 */
export default function KsefWMalejFirmieContent({ lang }: Props) {
  const isPl = lang === "pl";

  const steps = isPl
    ? [
        ["Faktury kosztowe pobierają się z KSeF", "Nowe faktury od dostawców pojawiają się w systemie same, zamiast czekać na maila albo ręczne logowanie do KSeF.", "Nikt — to krok w pełni automatyczny."],
        ["Opis i przypisanie kosztu", "Kategoria, projekt, budowa albo MPK według Twoich reguł, z porównaniem do zamówienia lub umowy.", "Księgowość lub biuro zatwierdza tylko faktury, które się nie zgadzają."],
        ["Przekazanie do programu księgowego", "Opisane dokumenty trafiają do programu, z którego korzysta Twoja księgowość, w ustalonym rytmie.", "Księgowość decyduje o ujęciu podatkowym."],
        ["Faktura sprzedażowa po zamówieniu", "Zamówienie ze sklepu, CRM albo protokół wykonanej usługi tworzy fakturę w programie do faktur, który wysyła ją do KSeF.", "Ktoś zatwierdza nietypowe przypadki, np. inne warunki płatności."],
        ["Przypomnienia o płatnościach", "Klient dostaje przypomnienie przed i po terminie, a Ty listę zaległości.", "Ty decydujesz, kiedy dzwonić albo wstrzymać współpracę."],
      ]
    : [
        ["Cost invoices download from KSeF", "New supplier invoices appear in your system on their own instead of waiting for email or logging in to KSeF by hand.", "Nobody — this step is fully automatic."],
        ["Describing and assigning the cost", "Category, project, site, or cost centre by your rules, compared with the order or contract.", "Accounting or the office approves only invoices that don't match."],
        ["Handover to accounting software", "Described documents go to the software your accountant uses, on an agreed schedule.", "Accounting decides on the tax treatment."],
        ["Sales invoice after an order", "An order from the store or CRM, or a completed-service report, creates the invoice in invoicing software that sends it to KSeF.", "Someone approves unusual cases, e.g. different payment terms."],
        ["Payment reminders", "The customer gets a reminder before and after the due date, and you get a list of overdue invoices.", "You decide when to call or pause cooperation."],
      ];

  const costs = isPl
    ? [
        ["Pobieranie i opis faktur kosztowych", "od 2 500 zł netto", "1–2 tygodnie"],
        ["Wystawianie sprzedaży po zamówieniu", "wycena po analizie", "zależnie od źródła zamówień"],
        ["Kontrola z zamówieniami i przypomnienia", "wycena po analizie", "etapami, po pierwszym kroku"],
      ]
    : [
        ["Collecting and describing cost invoices", "from PLN 2,500 net", "1–2 weeks"],
        ["Issuing sales invoices after orders", "quoted after analysis", "depends on the order source"],
        ["Order matching and reminders", "quoted after analysis", "in stages, after the first step"],
      ];

  const serviceHref = isPl ? "/uslugi/automatyzacja-faktur-ksef" : "/en/services/invoice-automation-ksef";
  const contactHref = isPl ? "/kontakt?temat=terminy#contact" : "/en/contact?topic=terminy#contact";
  const pricingHref = isPl ? "/cennik" : "/en/pricing";
  const integrationHref = isPl ? "/uslugi/integracja-systemow" : "/en/services/system-integration";

  return (
    <div className="space-y-12 leading-relaxed text-ink-soft">
      <div className="rounded-2xl border border-primary/30 bg-primary/[0.06] p-6 md:p-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{isPl ? "Krótka odpowiedź" : "Short answer"}</p>
        <p className="text-lg text-ink">
          {isPl
            ? "KSeF zmienia sposób, w jaki faktury krążą między firmami: zamiast PDF-ów w mailach są ustrukturyzowane faktury w jednym systemie Ministerstwa Finansów. Dla małej firmy to dobra okazja do automatyzacji, bo dane z faktur kosztowych są w jednym miejscu i w stałym formacie. Najczęściej automatyzuje się pobieranie i opis faktur kosztowych, przekazanie ich do programu księgowego i wystawianie faktur sprzedażowych po zamówieniu. Pierwszy krok kosztuje od 2 500 zł netto, a decyzje podatkowe zostają po stronie księgowości."
            : "KSeF changes how invoices move between companies in Poland: instead of PDFs in emails, there are structured invoices in one Ministry of Finance system. For a small business it's a good moment to automate, because cost invoice data is in one place and in a fixed format. The most common automations are collecting and describing cost invoices, passing them to accounting software, and issuing sales invoices after an order. The first step costs from PLN 2,500 net, and tax decisions stay with your accountant."}
        </p>
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Co KSeF zmienia w małej firmie" : "What KSeF changes for a small business"}</h2>
        <ul className="ml-2 list-inside list-disc space-y-2">
          {(isPl
            ? [
                "Faktury wystawia się i odbiera przez Krajowy System e-Faktur, w ustrukturyzowanym formacie, a nie jako dowolny PDF.",
                "Faktury kosztowe od dostawców są dostępne w KSeF — nie trzeba czekać, aż ktoś je prześle mailem.",
                "Dostęp do KSeF działa na uprawnieniach, które firma nadaje np. księgowości albo integracji, w ograniczonym zakresie.",
                "Obowiązek wszedł w 2026 roku etapami: najpierw największe firmy, potem pozostałe, z przejściowymi ułatwieniami dla części najmniejszych.",
              ]
            : [
                "Invoices are issued and received through the National e-Invoicing System (KSeF), in a structured format rather than any PDF.",
                "Supplier cost invoices are available in KSeF — no need to wait for someone to email them.",
                "Access to KSeF works through permissions the company grants, e.g. to its accountant or an integration, with a limited scope.",
                "The obligation came in stages in 2026: the largest companies first, then the rest, with transitional relief for some of the smallest.",
              ]
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-4 text-sm">
          {isPl
            ? "Terminy i zasady dla Twojej firmy sprawdź w oficjalnych informacjach Ministerstwa Finansów na ksef.podatki.gov.pl i potwierdź z księgowością. Ten tekst opisuje automatyzację techniczną, a nie doradztwo podatkowe."
            : "Check the dates and rules for your company in the official Ministry of Finance information at ksef.podatki.gov.pl and confirm them with your accountant. This article describes technical automation, not tax advice."}
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Co można zautomatyzować (i kto decyduje)" : "What can be automated (and who decides)"}</h2>
        <ol className="space-y-4">
          {steps.map(([title, text, human], index) => (
            <li key={title} className="flex gap-4 rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-5">
              <span className="font-display text-2xl font-bold leading-none text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                <span className="mt-1 block text-[0.95rem]">{text}</span>
                <span className="mt-2 block text-sm text-muted">
                  <span className="font-semibold text-ink">{isPl ? "Człowiek: " : "Person: "}</span>
                  {human}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Czego nie automatyzować" : "What not to automate"}</h2>
        <ul className="ml-2 list-inside list-disc space-y-2">
          {(isPl
            ? [
                "Decyzji podatkowych: stawki VAT, ujęcia kosztu, korekt — to rola księgowości. Automatyzacja przygotowuje dane i pokazuje wątpliwe przypadki.",
                "Akceptacji faktur, które nie zgadzają się z zamówieniem albo umową — trafiają do człowieka, zamiast przechodzić same.",
                "Dostępu „do wszystkiego”: integracja dostaje tylko uprawnienia potrzebne do swojego zadania.",
              ]
            : [
                "Tax decisions: VAT rates, cost treatment, corrections — that's the accountant's role. Automation prepares the data and flags doubtful cases.",
                "Approving invoices that don't match the order or contract — they go to a person instead of passing on their own.",
                "Access to “everything”: the integration gets only the permissions its task needs.",
              ]
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Jak wdrożyć to w małej firmie" : "How to roll it out in a small business"}</h2>
        <ol className="ml-2 list-inside list-decimal space-y-2">
          {(isPl
            ? [
                "Zacznij od faktur kosztowych: policz, ile ich jest miesięcznie i ile czasu zajmuje opis jednej.",
                "Ustal z księgowością reguły opisu (kategorie, projekty, MPK) i format przekazania do programu.",
                "Prototyp na kilkunastu prawdziwych fakturach pokaże jakość odczytu i opisu przed decyzją.",
                "Po kilku tygodniach dołóż wystawianie sprzedaży po zamówieniu albo przypomnienia o płatnościach.",
              ]
            : [
                "Start with cost invoices: count how many you get monthly and how long describing one takes.",
                "Agree description rules (categories, projects, cost centres) and the handover format with your accountant.",
                "A prototype on a dozen real invoices shows the reading and description quality before you decide.",
                "After a few weeks add sales invoicing after orders or payment reminders.",
              ]
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p className="mt-4">
          {isPl ? "Jeśli faktury mają łączyć się ze sklepem, ERP albo CRM, zobacz też " : "If invoices should connect with a store, ERP, or CRM, see also "}
          <Link href={integrationHref}>{isPl ? "integrację systemów" : "system integration"}</Link>.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Ile kosztuje automatyzacja faktur z KSeF" : "What KSeF invoice automation costs"}</h2>
        <ul className="space-y-3 sm:hidden">
          {costs.map(([scope, price, time]) => (
            <li key={scope} className="rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-4">
              <p className="font-semibold text-ink">{scope}</p>
              <p className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3 text-[0.95rem]">
                <span className="font-semibold text-primary">{price}</span>
                <span className="text-muted">{time}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-2xl border border-ink/[0.08] sm:block">
          <table className="w-full min-w-[560px] text-left text-[0.95rem]">
            <thead className="bg-ink/[0.04] text-xs uppercase tracking-[0.1em] text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">{isPl ? "Zakres" : "Scope"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Koszt" : "Cost"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Czas" : "Time"}</th>
              </tr>
            </thead>
            <tbody>
              {costs.map(([scope, price, time]) => (
                <tr key={scope} className="border-t border-ink/[0.06]">
                  <td className="px-5 py-3.5 font-semibold text-ink">{scope}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-primary">{price}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          {isPl
            ? "Do tego stała opłata za utrzymanie (hosting, monitoring, poprawki), a koszty modeli AI zależą od liczby faktur. Wszystkie ceny: "
            : "Plus a fixed maintenance fee (hosting, monitoring, fixes), while AI model costs depend on invoice volume. All prices: "}
          <Link href={pricingHref}>{isPl ? "cennik" : "pricing"}</Link>.
        </p>
      </section>

      <section className="card-accent">
        <h2 className="mb-3 text-2xl font-semibold text-ink">{isPl ? "Zobacz to na swoich fakturach" : "See it on your own invoices"}</h2>
        <p className="mb-5 text-ink-soft">
          {isPl
            ? "Napisz, ile faktur miesięcznie dostajecie, z jakiego programu korzysta księgowość i co dziś robicie ręcznie. W 2–5 dni wrócę z propozycją, a prototyp na kilku przykładowych fakturach przygotuję bez opłat."
            : "Tell me how many invoices you receive monthly, which software your accountant uses, and what you do by hand today. Within 2–5 days I'll come back with a proposal, and I'll build a prototype on a few sample invoices free of charge."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={contactHref} data-cta="blog_ksef" data-service="invoices" className="btn-primary !text-paper !no-underline">
            {isPl ? "Opisz swój proces faktur" : "Describe your invoice process"}
          </Link>
          <Link href={serviceHref} className="btn-secondary !text-ink !no-underline">
            {isPl ? "Automatyzacja faktur i KSeF — usługa" : "Invoice automation and KSeF — service"}
          </Link>
        </div>
      </section>
    </div>
  );
}
