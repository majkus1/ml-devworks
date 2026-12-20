import Link from "next/link";

interface Props {
  lang: "pl" | "en";
}

/**
 * Wpis pod zapytania „program do zarządzania firmą budowlaną / aplikacja dla firmy budowlanej”:
 * funkcje, gotowy abonament vs aplikacja na zamówienie, KSeF i MPP, asystent AI, koszty etapami.
 * Prowadzi do strony usługi /uslugi/aplikacja-dla-firmy-budowlanej.
 */
export default function ProgramDlaFirmyBudowlanejContent({ lang }: Props) {
  const isPl = lang === "pl";

  const functions = isPl
    ? [
        ["Zlecenia i oferty", "Zapytanie, wycena, umowa i aneksy przy jednej budowie, a nie w pięciu miejscach. Widać, które oferty czekają na odpowiedź klienta."],
        ["Ekipy i harmonogram", "Kto, gdzie i kiedy pracuje. Zmiana terminu widoczna od razu u ekipy, bez dzwonienia do każdego po kolei."],
        ["Dokumentacja z budowy", "Zdjęcia przed i po, godziny, zużyty materiał i uwagi dodawane z telefonu w trakcie dnia, a nie odtwarzane z pamięci w piątek."],
        ["Protokoły odbioru", "Protokół i lista usterek z podpisem klienta na telefonie, z PDF-em wysłanym od razu. Koniec z niepodpisanymi kartkami w aucie."],
        ["Koszty i marża zlecenia", "Faktury za materiały i podwykonawców przypisane do budowy. Koszt na tle kosztorysu widać w trakcie prac, a nie po rozliczeniu."],
        ["Faktury, KSeF i MPP", "Wystawianie faktur po odbiorze etapu, pobieranie kosztów z KSeF i pilnowanie adnotacji o podzielonej płatności."],
        ["Terminy po zakończeniu", "Przeglądy gwarancyjne, zwrot kaucji gwarancyjnej, płatności etapów i ważność uprawnień pracowników (UDT, SEP, BHP)."],
      ]
    : [
        ["Jobs and quotes", "Enquiry, quote, contract, and change orders attached to one site instead of five places. You see which quotes are waiting for the client."],
        ["Crews and schedule", "Who works where and when. A date change is visible to the crew at once, without calling everyone one by one."],
        ["Site documentation", "Before-and-after photos, hours, materials used, and notes added from the phone during the day, not reconstructed from memory on Friday."],
        ["Sign-off reports", "Report and defect list with the client's signature on the phone and the PDF sent right away. No more unsigned sheets in the van."],
        ["Costs and job margin", "Material and subcontractor invoices assigned to the site. Cost against the estimate is visible during the work, not after settlement."],
        ["Invoices, KSeF, and split payment", "Invoicing after each stage is signed off, collecting costs from KSeF, and checking the split payment annotation."],
        ["Deadlines after handover", "Warranty inspections, retention deposit returns, stage payments, and staff certificate expiry."],
      ];

  const comparison = isPl
    ? [
        ["Start", "od razu, po rejestracji", "propozycja i makieta w 2–5 dni, pierwszy moduł w 4–8 tygodni"],
        ["Koszt", "abonament miesięczny, zwykle za użytkownika", "jednorazowo od 12 000 zł netto + stałe utrzymanie"],
        ["Dopasowanie do procesu", "pracujesz tak, jak przewidział producent", "aplikacja robi to, co robi Twoja firma"],
        ["Więcej pracowników", "rośnie abonament", "bez opłaty za użytkownika"],
        ["Integracje", "te, które oferuje producent", "Twój program do faktur, KSeF, kosztorysy, kalendarz"],
        ["Własność", "dane u dostawcy, eksport według jego zasad", "aplikacja i dane należą do Ciebie"],
      ]
    : [
        ["Start", "right away, after sign-up", "proposal and mock-up in 2–5 days, first module in 4–8 weeks"],
        ["Cost", "monthly subscription, usually per user", "one-off from PLN 12,000 net + fixed maintenance"],
        ["Fit to your process", "you work the way the vendor planned", "the app does what your company does"],
        ["More workers", "the subscription grows", "no per-user fee"],
        ["Integrations", "whatever the vendor offers", "your invoicing software, KSeF, estimates, calendar"],
        ["Ownership", "data with the vendor, export on their terms", "the app and data belong to you"],
      ];

  const costs = isPl
    ? [
        ["Prototyp na Twoich zleceniach", "bezpłatnie", "2–5 dni"],
        ["Moduł 1: zlecenia, ekipy, protokoły", "od 12 000 zł netto", "4–8 tygodni"],
        ["KSeF i koszty budów", "od 2 500 zł netto", "1–2 tygodnie"],
        ["Asystent AI w aplikacji", "od 4 000 zł netto", "2–3 tygodnie"],
        ["Przypomnienia: gwarancje, kaucje, uprawnienia", "od 2 500 zł netto", "około tygodnia"],
      ]
    : [
        ["Prototype on your jobs", "free", "2–5 days"],
        ["Module 1: jobs, crews, sign-off reports", "from PLN 12,000 net", "4–8 weeks"],
        ["KSeF and site costs", "from PLN 2,500 net", "1–2 weeks"],
        ["AI assistant in the app", "from PLN 4,000 net", "2–3 weeks"],
        ["Reminders: warranties, deposits, certificates", "from PLN 2,500 net", "about a week"],
      ];

  const serviceHref = isPl ? "/uslugi/aplikacja-dla-firmy-budowlanej" : "/en/services/construction-company-app";
  const ksefHref = isPl ? "/uslugi/automatyzacja-faktur-ksef" : "/en/services/invoice-automation-ksef";
  const timeHref = isPl ? "/uslugi/aplikacja-ewidencja-czasu-pracy" : "/en/services/time-tracking-app";
  const roiHref = isPl
    ? "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi"
    : "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi";
  const mobileHref = isPl
    ? "/blog/aplikacje-mobilne-dla-firm-przyklady-zastosowan-i-ceny"
    : "/en/blog/mobile-apps-for-business-examples-and-prices";
  const contactHref = isPl ? "/kontakt" : "/en/contact";

  const Check = () => (
    <svg className="mt-1 shrink-0 text-primary" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );

  return (
    <div className="space-y-12 leading-relaxed text-ink-soft">
      <div className="rounded-2xl border border-primary/30 bg-primary/[0.06] p-6 md:p-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{isPl ? "Krótka odpowiedź" : "Short answer"}</p>
        <p className="text-lg text-ink">
          {isPl
            ? "Dobry program do zarządzania firmą budowlaną łączy zlecenia, ekipy, dokumentację z budowy, protokoły odbioru, koszty budów i faktury z KSeF. Gotowy program z abonamentem wystarczy, gdy Twój sposób pracy pasuje do jego schematu. Aplikacja na zamówienie opłaca się, gdy masz własny proces, kilka narzędzi do połączenia albo wielu pracowników, za których płacisz abonament. Kosztuje od 12 000 zł netto za pierwszy moduł, a kolejne dochodzą etapami."
            : "Good construction management software connects jobs, crews, site documentation, sign-off reports, site costs, and KSeF invoices. Off-the-shelf software is enough when your way of working fits its template. A custom app pays off when you have your own process, several tools to connect, or many workers you pay a subscription for. It costs from PLN 12,000 net for the first module, with further modules added in stages."}
        </p>
      </div>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Co powinien robić program dla firmy budowlanej" : "What construction company software should do"}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {functions.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-5">
              <h3 className="font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-[0.95rem]">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4">
          {isPl
            ? "Nie każda firma potrzebuje wszystkiego od razu. Najczęściej zaczyna się od zleceń, ekip i protokołów, bo tam ginie najwięcej czasu kierownika."
            : "Not every company needs everything at once. Most start with jobs, crews, and sign-off reports, because that's where the manager loses the most time."}
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Gotowy program czy aplikacja na zamówienie" : "Off-the-shelf software or a custom app"}</h2>
        <ul className="space-y-3 sm:hidden">
          {comparison.map(([criterion, ready, custom]) => (
            <li key={criterion} className="rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-4">
              <p className="font-semibold text-ink">{criterion}</p>
              <p className="mt-1.5 text-[0.95rem]">
                <span className="text-muted">{isPl ? "Gotowy: " : "Off-the-shelf: "}</span>
                {ready}
              </p>
              <p className="mt-1 text-[0.95rem]">
                <span className="text-primary">{isPl ? "Na zamówienie: " : "Custom: "}</span>
                {custom}
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-2xl border border-ink/[0.08] sm:block">
          <table className="w-full min-w-[580px] text-left text-[0.95rem]">
            <thead className="bg-ink/[0.04] text-xs uppercase tracking-[0.1em] text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">{isPl ? "Kryterium" : "Criterion"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Gotowy program" : "Off-the-shelf"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Na zamówienie" : "Custom app"}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([criterion, ready, custom]) => (
                <tr key={criterion} className="border-t border-ink/[0.06]">
                  <td className="px-5 py-3.5 font-semibold text-ink">{criterion}</td>
                  <td className="px-5 py-3.5">{ready}</td>
                  <td className="px-5 py-3.5 text-ink">{custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-ink">{isPl ? "Gotowy program wystarczy, gdy:" : "Off-the-shelf is enough when:"}</h3>
            <ul className="mt-3 space-y-2">
              {(isPl
                ? ["masz 1–2 ekipy i prosty schemat zleceń,", "nie potrzebujesz połączenia z własnym programem do faktur,", "chcesz zacząć jutro i akceptujesz sposób pracy narzucony przez producenta."]
                : ["you have 1–2 crews and a simple job flow,", "you don't need a link to your own invoicing software,", "you want to start tomorrow and accept the vendor's way of working."]
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-ink">{isPl ? "Aplikacja na zamówienie, gdy:" : "A custom app when:"}</h3>
            <ul className="mt-3 space-y-2">
              {(isPl
                ? [
                    "pracujesz etapami, z podwykonawcami albo rozliczasz się z inwestorem po swojemu,",
                    "używasz kilku narzędzi (faktury, kosztorysy, Excel, WhatsApp) i chcesz je połączyć,",
                    "płacisz abonament za kilkunastu pracowników,",
                    "chcesz asystenta AI, który zna dane Twojej firmy.",
                  ]
                : [
                    "you work in stages, with subcontractors, or settle with the investor your own way,",
                    "you use several tools (invoicing, estimates, spreadsheets, WhatsApp) and want them connected,",
                    "you pay a subscription for a dozen or more workers,",
                    "you want an AI assistant that knows your company's data.",
                  ]
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "KSeF i podzielona płatność w firmie budowlanej" : "KSeF and split payment in a construction company"}</h2>
        <p>
          {isPl
            ? "Od 2026 roku faktury w Polsce wystawia się przez Krajowy System e-Faktur: największe firmy od 1 lutego, pozostałe od 1 kwietnia (według harmonogramu Ministerstwa Finansów; aktualne informacje: ksef.podatki.gov.pl, szczegóły dla Twojej firmy potwierdza księgowość). Dla firmy budowlanej to szansa, a nie tylko obowiązek. Faktury kosztowe są w jednym miejscu w ustrukturyzowanej formie, więc program może je sam pobrać i przypisać do budowy."
            : "Since 2026, invoices in Poland are issued through the National e-Invoicing System (KSeF): the largest companies from 1 February, the rest from 1 April (according to the Ministry of Finance schedule; current information: ksef.podatki.gov.pl, details for your company are confirmed by your accountant). For a construction company this is an opportunity, not just an obligation. Cost invoices are in one place in a structured format, so software can collect them and assign them to a site on its own."}
        </p>
        <ul className="mt-4 space-y-2.5">
          {(isPl
            ? [
                "Faktury kosztowe z KSeF pobierają się automatycznie i trafiają na budowę według dostawcy, numeru zamówienia albo adresu.",
                "Faktura sprzedażowa po odbiorze etapu powstaje w Twoim programie i trafia do KSeF bez przepisywania.",
                "Przy usługach budowlanych z załącznika nr 15 do ustawy o VAT faktura powyżej 15 000 zł brutto musi mieć adnotację „mechanizm podzielonej płatności”. Program pilnuje tego sam.",
                "Faktury od podwykonawców można od razu porównać z zakresem zlecenia i protokołem odbioru.",
              ]
            : [
                "Cost invoices from KSeF download automatically and land on the site by supplier, order number, or address.",
                "A sales invoice after each signed-off stage is created in your software and sent to KSeF without retyping.",
                "For construction services listed in Annex 15 to the Polish VAT Act, invoices above PLN 15,000 gross must carry the split payment annotation. The software checks it for you.",
                "Subcontractor invoices can be compared right away with the job scope and the sign-off report.",
              ]
          ).map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          {isPl ? "Szczegóły samej automatyzacji faktur opisuję na stronie " : "I describe invoice automation itself on the page "}
          <Link href={ksefHref}>{isPl ? "automatyzacja faktur i KSeF" : "invoice automation and KSeF"}</Link>.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Asystent AI w aplikacji budowlanej: co realnie robi" : "An AI assistant in a construction app: what it really does"}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-ink">{isPl ? "Robi" : "It does"}</h3>
            <ul className="mt-3 space-y-2">
              {(isPl
                ? [
                    "odpowiada na pytania typu: ile do tej pory kosztowała budowa na Lipowej?",
                    "pokazuje, które zlecenia czekają na protokół albo płatność,",
                    "z opisu i zdjęć klienta przygotowuje szkic wyceny,",
                    "odczytuje faktury i dokumenty i przypisuje je do budowy,",
                    "pisze wiadomości do klientów o terminach i odbiorach.",
                  ]
                : [
                    "answers questions like: what has the Lipowa Street site cost so far?",
                    "shows which jobs are waiting for sign-off or payment,",
                    "drafts a quote from the client's description and photos,",
                    "reads invoices and documents and assigns them to the site,",
                    "writes client messages about dates and sign-offs.",
                  ]
              ).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-ink/[0.08] bg-ink/[0.025] p-5">
            <h3 className="font-semibold text-ink">{isPl ? "Czego nie robi" : "What it doesn't do"}</h3>
            <p className="mt-2 text-[0.95rem]">
              {isPl
                ? "Nie wysyła wyceny ani faktury bez akceptacji człowieka i nie podpisuje protokołów. Widzi tylko dane, do których ma dostęp dana osoba: brygadzista swoje zlecenia, biuro koszty. Dane zostają na serwerach w UE, a modele AI nie uczą się na nich."
                : "It doesn't send a quote or invoice without a person's approval and doesn't sign reports. It sees only the data the user can access: a foreman sees their jobs, the office sees costs. Data stays on EU servers, and AI models don't train on it."}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Ile kosztuje aplikacja dla firmy budowlanej" : "What a construction company app costs"}</h2>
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
          <table className="w-full min-w-[580px] text-left text-[0.95rem]">
            <thead className="bg-ink/[0.04] text-xs uppercase tracking-[0.1em] text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">{isPl ? "Etap" : "Stage"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Koszt" : "Cost"}</th>
                <th className="px-5 py-3 font-semibold">{isPl ? "Czas" : "Time"}</th>
              </tr>
            </thead>
            <tbody>
              {costs.map(([scope, price, time]) => (
                <tr key={scope} className="border-t border-ink/[0.06]">
                  <td className="px-5 py-3.5 font-semibold text-ink">{scope}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-primary">{price}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-ink-soft">{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          {isPl
            ? "Do tego stała opłata miesięczna za hosting, kopie zapasowe i poprawki, bez opłat za każdego pracownika. Jak sprawdzić, czy to się zwróci, pokazuję w artykule "
            : "Add a fixed monthly fee for hosting, backups, and fixes, with no per-user charges. I show how to check whether it pays back in "}
          <Link href={roiHref}>{isPl ? "ile kosztuje automatyzacja i jak liczyć zwrot" : "automation cost and how to calculate payback"}</Link>
          {isPl ? ", a ewidencję godzin ekip opisuję na stronie " : ", and crew time tracking on the page "}
          <Link href={timeHref}>{isPl ? "aplikacja do ewidencji czasu pracy" : "time tracking app"}</Link>.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{isPl ? "Jak wdrożyć program, żeby ekipy z niego korzystały" : "How to roll it out so crews actually use it"}</h2>
        <ol className="space-y-3">
          {(isPl
            ? [
                ["Zacznij od jednej rzeczy, która boli najbardziej", "Najczęściej to zbieranie informacji z budów albo protokoły odbioru, a nie od razu cała firma."],
                ["Daj ekipie minimum", "Plan dnia i cztery przyciski: zdjęcie, godziny, materiał, uwaga. Każde dodatkowe pole to powód, żeby wrócić do WhatsAppa."],
                ["Testuj na jednej ekipie przez 2 tygodnie", "Poprawki z prawdziwej budowy są cenniejsze niż każde założenie z biura."],
                ["Dokładaj moduły, gdy pierwszy działa", "KSeF i koszty, asystent AI i przypomnienia dochodzą, gdy zespół już używa aplikacji na co dzień."],
              ]
            : [
                ["Start with the one thing that hurts most", "Usually collecting information from sites or sign-off reports, not the whole company at once."],
                ["Give crews the minimum", "A daily plan and four buttons: photo, hours, material, note. Every extra field is a reason to go back to WhatsApp."],
                ["Test with one crew for 2 weeks", "Fixes from a real site are worth more than any assumption made in the office."],
                ["Add modules once the first one works", "KSeF and costs, the AI assistant, and reminders come once the team uses the app daily."],
              ]
          ).map(([title, text], index) => (
            <li key={title} className="flex gap-4 border-t border-ink/10 pt-3">
              <span className="font-display text-2xl font-bold leading-none text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                <span className="mt-1 block text-[0.95rem]">{text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4">
          {isPl ? "Więcej przykładów aplikacji dla ekip w terenie znajdziesz w tekście " : "You'll find more examples of field crew apps in "}
          <Link href={mobileHref}>{isPl ? "aplikacje mobilne dla firm: przykłady i ceny" : "mobile apps for business: examples and prices"}</Link>.
        </p>
      </section>

      <section className="card-accent">
        <h2 className="mb-3 text-2xl font-semibold text-ink">{isPl ? "Zobacz prototyp na swoich zleceniach" : "See a prototype on your own jobs"}</h2>
        <p className="mb-5 text-ink-soft">
          {isPl
            ? "Opisz, jak dziś prowadzicie zlecenia: skąd przychodzą, ile macie ekip i w czym liczycie koszty. W 2–5 dni pokażę działający prototyp i podam cenę pierwszego modułu, za darmo i bez zobowiązań."
            : "Describe how you run jobs today: where they come from, how many crews you have, and what you track costs in. Within 2–5 days I'll show a working prototype and price the first module, free and with no commitment."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={contactHref} className="btn-primary !text-paper !no-underline">
            {isPl ? "Opisz swoją firmę" : "Describe your company"}
          </Link>
          <Link href={serviceHref} className="btn-secondary !text-ink !no-underline">
            {isPl ? "Aplikacja dla firmy budowlanej — usługa" : "App for construction companies — service"}
          </Link>
        </div>
      </section>
    </div>
  );
}
