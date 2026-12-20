import { BhpPanelMock, BrowserFrame, ScreenshotHero } from "@/components/case-study/CaseVisuals";
import type { SiteLang } from "@/lib/services";
import type { SolutionId } from "@/lib/solutions";

/**
 * Widoki produktu w hero stron branżowych. Prawdziwe zrzuty tam, gdzie są (Planopia),
 * w pozostałych przypadkach wizualizacje na przykładowych danych (bez podpisu pod spodem).
 */

type Tone = "green" | "blue" | "amber" | "red" | "gray";
const tone: Record<Tone, string> = {
  green: "bg-[#dcf5e7] text-[#11663b]",
  blue: "bg-[#e6eefc] text-[#2a4f9a]",
  amber: "bg-[#fdf0d9] text-[#8a5a00]",
  red: "bg-[#fde2e0] text-[#9b2c22]",
  gray: "bg-[#eceeed] text-[#4f5853]",
};

function Pill({ t, children }: { t: Tone; children: React.ReactNode }) {
  return <span className={`inline-block max-w-full truncate rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${tone[t]}`}>{children}</span>;
}

function Shell({ url, title, stat, chips, children }: { url: string; title: string; stat?: [string, string]; chips?: string[]; children: React.ReactNode }) {
  return (
    <BrowserFrame url={url}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] text-[#1f2622]" aria-hidden="true">
        <div className="hidden w-11 flex-col items-center gap-3 border-r border-black/[0.06] bg-white/70 py-4 sm:flex">
          <span className="h-6 w-6 rounded-md bg-[#3fd68a]" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-5 w-5 rounded ${i === 0 ? "bg-[#1f2622]/80" : "bg-black/10"}`} />
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-[15px] font-bold leading-tight">{title}</p>
            {stat && (
              <div className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-right shadow-sm">
                <p className="text-[10px] leading-tight text-[#596360]">{stat[0]}</p>
                <p className="text-[13px] font-bold leading-tight text-[#11663b]">{stat[1]}</p>
              </div>
            )}
          </div>
          {chips && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {chips.map((c, i) => (
                <span key={c} className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${i === 0 ? "bg-[#1f2622] text-white" : "bg-white text-[#3d4541] shadow-sm"}`}>
                  {c}
                </span>
              ))}
            </div>
          )}
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Tabela: na telefonie tylko kolumna pierwsza i ostatnia. */
function Table({ head, rows, cols }: { head: string[]; rows: React.ReactNode[][]; cols: string }) {
  const cell = (i: number, n: number) => (i === 0 || i === n - 1 ? "" : "hidden sm:block");
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <div className={`grid grid-cols-[1.2fr_1fr] gap-2 border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-[#596360] ${cols}`}>
        {head.map((h, i) => (
          <span key={h} className={cell(i, head.length)}>
            {h}
          </span>
        ))}
      </div>
      {rows.map((row, r) => (
        <div key={r} className={`grid grid-cols-[1.2fr_1fr] items-center gap-2 border-b border-black/[0.04] px-3 py-2.5 text-[11.5px] last:border-0 ${cols}`}>
          {row.map((c, i) => (
            <span key={i} className={`min-w-0 truncate ${i === 0 ? "font-semibold" : "text-[#4f5853]"} ${cell(i, row.length)}`}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Bar({ value, warn }: { value: number; warn?: boolean }) {
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
      <span className={`block h-full rounded-full ${warn ? "bg-[#e9a400]" : "bg-[#3fd68a]"}`} style={{ width: `${value}%` }} />
    </span>
  );
}

/* ---------- Widoki ---------- */

function InvoiceMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  return (
    <Shell
      url={pl ? "faktury kosztowe · KSeF i e-mail" : "cost invoices · KSeF and email"}
      title={pl ? "Faktury kosztowe" : "Cost invoices"}
      stat={pl ? ["Pobrano dziś", "14 faktur"] : ["Collected today", "14 invoices"]}
      chips={pl ? ["Wszystkie · 14", "Z KSeF · 11", "Z maila · 3", "Do akceptacji · 2"] : ["All · 14", "From KSeF · 11", "From email · 3", "To approve · 2"]}
    >
      <Table
        cols="sm:grid-cols-[1.25fr_0.55fr_1fr_0.9fr]"
        head={pl ? ["Dostawca", "Źródło", "Opis (AI)", "Status"] : ["Supplier", "Source", "Description (AI)", "Status"]}
        rows={[
          [pl ? "Hurtownia budowlana" : "Building wholesaler", "KSeF", pl ? "Materiały · budowa 12" : "Materials · site 12", <Pill key="a" t="green">{pl ? "Zgodna" : "Matches"}</Pill>],
          [pl ? "Operator telefonii" : "Phone operator", "KSeF", pl ? "Telefony" : "Phones", <Pill key="b" t="green">{pl ? "Przekazana" : "Sent on"}</Pill>],
          [pl ? "Serwis samochodowy" : "Car service", "e-mail", pl ? "Flota" : "Fleet", <Pill key="c" t="amber">{pl ? "Inna kwota" : "Amount differs"}</Pill>],
          [pl ? "Dostawca IT" : "IT vendor", "KSeF", pl ? "Oprogramowanie" : "Software", <Pill key="d" t="red">{pl ? "Możliwy dubel" : "Duplicate?"}</Pill>],
        ]}
      />
    </Shell>
  );
}

function QuoteMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  return (
    <Shell
      url={pl ? "zapytania ofertowe · panel" : "quote requests · panel"}
      title={pl ? "Zapytania ofertowe" : "Quote requests"}
      stat={pl ? ["Średni czas do wyceny", "2 h 10 min"] : ["Average time to quote", "2 h 10 min"]}
      chips={pl ? ["Nowe · 4", "Szkic gotowy · 3", "Wysłane · 9", "Brak danych · 1"] : ["New · 4", "Draft ready · 3", "Sent · 9", "Missing data · 1"]}
    >
      <Table
        cols="sm:grid-cols-[1.1fr_1.3fr_0.8fr_1fr]"
        head={pl ? ["Klient", "Zapytanie", "Szkic (AI)", "Status"] : ["Client", "Request", "Draft (AI)", "Status"]}
        rows={[
          [pl ? "Firma meblowa" : "Furniture maker", pl ? "Profile alu, 400 mb, cięcie" : "Alu profiles, 400 m, cutting", "18 640 zł", <Pill key="a" t="green">{pl ? "Szkic gotowy" : "Draft ready"}</Pill>],
          [pl ? "Producent okien" : "Window maker", pl ? "Uszczelki EPDM, 2 000 szt." : "EPDM seals, 2,000 pcs", "6 920 zł", <Pill key="b" t="blue">{pl ? "Wysłana klientowi" : "Sent to client"}</Pill>],
          [pl ? "Hurtownia" : "Wholesaler", pl ? "Blacha 2 mm, 12 arkuszy" : "Steel sheet 2 mm, 12 pcs", "—", <Pill key="c" t="amber">{pl ? "Dopytaj o gatunek" : "Ask for grade"}</Pill>],
          [pl ? "Firma montażowa" : "Installer", pl ? "Wsporniki, rysunek PDF" : "Brackets, PDF drawing", "3 410 zł", <Pill key="d" t="green">{pl ? "Szkic gotowy" : "Draft ready"}</Pill>],
        ]}
      />
    </Shell>
  );
}

function EnrollmentMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  const groups: [string, string, number, number][] = pl
    ? [
        ["Angielski A1 · dzieci 7–9", "pon. i śr. 17:00", 7, 8],
        ["Angielski B1 · młodzież", "wt. i czw. 18:00", 5, 10],
        ["Niemiecki A2 · dorośli", "pt. 18:30", 9, 10],
      ]
    : [
        ["English A1 · kids 7–9", "Mon & Wed 5 pm", 7, 8],
        ["English B1 · teens", "Tue & Thu 6 pm", 5, 10],
        ["German A2 · adults", "Fri 6:30 pm", 9, 10],
      ];
  return (
    <Shell
      url={pl ? "zapisy · panel szkoły" : "enrolment · school panel"}
      title={pl ? "Grupy i lekcje próbne" : "Groups and trial lessons"}
      stat={pl ? ["Lekcje próbne w tym tyg.", "6"] : ["Trial lessons this week", "6"]}
      chips={pl ? ["Wolne miejsca", "Lekcje próbne", "Odrabianie · 3"] : ["Free seats", "Trial lessons", "Make-up · 3"]}
    >
      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        {groups.map(([name, when, taken, max]) => (
          <div key={name} className="border-b border-black/[0.04] px-3 py-2.5 text-[11.5px] last:border-0">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate font-semibold">{name}</span>
              <span className="shrink-0 tabular-nums text-[#4f5853]">
                {taken}/{max} {pl ? "miejsc" : "seats"}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-3">
              <span className="hidden w-28 shrink-0 text-[10.5px] text-[#596360] sm:block">{when}</span>
              <Bar value={(taken / max) * 100} warn={taken / max > 0.85} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Pill t="green">{pl ? "Rodzic potwierdził lekcję próbną · śr. 17:00" : "Parent confirmed trial · Wed 5 pm"}</Pill>
        <Pill t="blue">{pl ? "Przypomnienie SMS wysłane" : "SMS reminder sent"}</Pill>
      </div>
    </Shell>
  );
}

function ConstructionMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  const sites: [string, string, number, string, boolean][] = pl
    ? [
        ["Dom jednorodzinny · ul. Lipowa", "Etap: dach", 62, "186 400 / 300 000 zł", false],
        ["Remont biura · 2. piętro", "Etap: wykończenie", 91, "77 350 / 85 000 zł", true],
        ["Hala magazynowa · elewacja", "Etap: ocieplenie", 38, "121 900 / 320 000 zł", false],
      ]
    : [
        ["Family house · Lipowa St.", "Stage: roof", 62, "186,400 / 300,000 PLN", false],
        ["Office renovation · 2nd floor", "Stage: finishing", 91, "77,350 / 85,000 PLN", true],
        ["Warehouse · facade", "Stage: insulation", 38, "121,900 / 320,000 PLN", false],
      ];
  return (
    <div className="relative sm:pb-20 sm:pl-10">
      <Shell
        url={pl ? "budowy · panel biura" : "sites · office panel"}
        title={pl ? "Budowy w toku" : "Active sites"}
        stat={pl ? ["Faktury z KSeF dziś", "9 przypisanych"] : ["KSeF invoices today", "9 assigned"]}
        chips={pl ? ["W toku · 3", "Do odbioru · 1", "Kaucje do zwrotu · 2"] : ["Active · 3", "To sign off · 1", "Deposits due · 2"]}
      >
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          {sites.map(([name, stage, pct, money, warn]) => (
            <div key={name} className="border-b border-black/[0.04] px-3 py-2.5 text-[11.5px] last:border-0">
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 truncate font-semibold">{name}</span>
                <span className="hidden shrink-0 text-[10.5px] text-[#596360] sm:block">{stage}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <Bar value={pct} warn={warn} />
                <span className="shrink-0 tabular-nums text-[10.5px] text-[#4f5853]">{money}</span>
              </div>
            </div>
          ))}
        </div>
      </Shell>
      {/* Telefon ekipy */}
      <div className="absolute bottom-0 left-0 hidden w-[23%] overflow-hidden sm:block rounded-[1.3rem] border-[5px] border-[#1d2320] bg-white text-[#1f2622] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.7)]" aria-hidden="true">
        <div className="bg-[#1f2622] px-2.5 py-2 text-[10px] font-semibold text-white">{pl ? "Plan dnia · ekipa 2" : "Today · crew 2"}</div>
        <div className="space-y-1.5 p-2">
          <p className="text-[10.5px] font-semibold leading-tight">{pl ? "ul. Lipowa · dach" : "Lipowa St. · roof"}</p>
          {(pl ? ["Zdjęcie", "Godziny", "Materiał", "Uwaga"] : ["Photo", "Hours", "Material", "Note"]).map((b, i) => (
            <span key={b} className={`block rounded-md px-2 py-1 text-center text-[10px] font-semibold ${i === 0 ? "bg-[#3fd68a] text-[#0a0c0b]" : "border border-black/10"}`}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  return (
    <Shell
      url={pl ? "raport tygodniowy · sprzedaż i stany" : "weekly report · sales and stock"}
      title={pl ? "Raport tygodniowy" : "Weekly report"}
      stat={pl ? ["Sumy zgodne ze źródłem", "tak"] : ["Totals match source", "yes"]}
      chips={pl ? ["Połączone · 3", "Do sprawdzenia · 2"] : ["Matched · 3", "To review · 2"]}
    >
      <Table
        cols="sm:grid-cols-[0.9fr_1.3fr_0.6fr_0.6fr_1.1fr]"
        head={pl ? ["SKU", "Produkt", "Sprzedaż", "Stan", "Status"] : ["SKU", "Product", "Sales", "Stock", "Status"]}
        rows={[
          ["SKU-1042", pl ? "Uszczelka 20 mm" : "Seal 20 mm", "120", "410", <Pill key="a" t="green">{pl ? "Połączone" : "Matched"}</Pill>],
          ["SKU-3301", pl ? "Kolano 90°" : "Elbow 90°", "64", "0", <Pill key="b" t="amber">{pl ? "Brak na stanie" : "Out of stock"}</Pill>],
          ["SKU-2210", pl ? "Zawór kulowy" : "Ball valve", "35", "22", <Pill key="c" t="red">{pl ? "Sprzedaż > stan" : "Sales > stock"}</Pill>],
          ["SKU-9999", pl ? "Taśma teflonowa" : "PTFE tape", "18", "—", <Pill key="d" t="red">{pl ? "Brak w ERP" : "Missing in ERP"}</Pill>],
        ]}
      />
    </Shell>
  );
}

function IntegrationMock({ lang }: { lang: SiteLang }) {
  const pl = lang === "pl";
  return (
    <Shell
      url={pl ? "integracje · monitoring" : "integrations · monitoring"}
      title={pl ? "Synchronizacja systemów" : "System sync"}
      stat={pl ? ["Ostatnia synchronizacja", "2 min temu"] : ["Last sync", "2 min ago"]}
      chips={pl ? ["Wszystkie", "Wyjątki · 3", "Błędy · 0"] : ["All", "Exceptions · 3", "Errors · 0"]}
    >
      <Table
        cols="sm:grid-cols-[1.25fr_0.9fr_0.6fr_1fr]"
        head={pl ? ["Przepływ", "Kierunek", "Dziś", "Status"] : ["Flow", "Direction", "Today", "Status"]}
        rows={[
          [pl ? "Zamówienia" : "Orders", pl ? "sklep → ERP" : "store → ERP", "48", <Pill key="a" t="green">{pl ? "Działa" : "Running"}</Pill>],
          [pl ? "Stany magazynowe" : "Stock levels", pl ? "ERP → sklep" : "ERP → store", "312", <Pill key="b" t="amber">{pl ? "2 bez dopasowania" : "2 unmatched"}</Pill>],
          [pl ? "Faktury" : "Invoices", pl ? "ERP → program, KSeF" : "ERP → software, KSeF", "41", <Pill key="c" t="green">{pl ? "Działa" : "Running"}</Pill>],
          [pl ? "Leady" : "Leads", pl ? "formularz → CRM" : "form → CRM", "6", <Pill key="d" t="amber">{pl ? "1 duplikat?" : "1 duplicate?"}</Pill>],
        ]}
      />
    </Shell>
  );
}

/* ---------- Hero ---------- */

export default function SolutionHeroVisual({ id, lang }: { id: SolutionId; lang: SiteLang }) {
  const pl = lang === "pl";

  if (id === "time-tracking") {
    return (
      <ScreenshotHero desktop="/realizacje/planopia-app-schedule.webp" mobile="/realizacje/planopia-home-2026-10-mobile.webp" url="planopia.pl" alt={pl ? "Planopia: grafik pracy zespołu" : "Planopia: team work schedule"} />
    );
  }

  const view =
    id === "deadline-reminders" ? (
      <BhpPanelMock lang={lang} compact />
    ) : id === "invoice-ksef" ? (
      <InvoiceMock lang={lang} />
    ) : id === "quote-requests" ? (
      <QuoteMock lang={lang} />
    ) : id === "excel-reports" ? (
      <ReportMock lang={lang} />
    ) : id === "system-integration" ? (
      <IntegrationMock lang={lang} />
    ) : id === "class-enrollment" ? (
      <EnrollmentMock lang={lang} />
    ) : (
      <ConstructionMock lang={lang} />
    );

  const label =
    id === "deadline-reminders" ? (pl ? "Panel terminów szkoleń BHP" : "Safety training deadline panel")
    : id === "invoice-ksef" ? (pl ? "Panel faktur kosztowych z KSeF i e-maila" : "Cost invoice panel with KSeF and email")
    : id === "quote-requests" ? (pl ? "Panel zapytań ofertowych ze szkicami wycen" : "Quote request panel with draft quotes")
    : id === "class-enrollment" ? (pl ? "Panel zapisów: grupy i lekcje próbne" : "Enrolment panel: groups and trial lessons")
    : id === "system-integration" ? (pl ? "Panel synchronizacji systemów z listą wyjątków" : "System sync panel with an exception list")
    : id === "excel-reports" ? (pl ? "Raport tygodniowy z listą pozycji do sprawdzenia (dane przykładowe)" : "Weekly report with items to review (sample data)")
    : pl ? "Panel budów i aplikacja dla ekip" : "Site panel and crew app";
  return (
    <div role="img" aria-label={label}>
      {view}
    </div>
  );
}
