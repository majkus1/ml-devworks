import type { CSSProperties, ReactNode } from "react";
import type { HeroLang, SceneId } from "./content";

/**
 * Pięć scen w hero. Każda pokazuje inny dokument (e-mail, arkusze, faktura, kalendarz, zamówienie),
 * z którego system wyjmuje dane. Jasny „papier” = to, co przychodzi do firmy; ciemne tło = system.
 * Sceny tylko czytają numer fazy — czas i przeloty wartości prowadzi HeroWorkflow.
 */
interface SceneProps {
  lang: HeroLang;
  phase: number;
  /** Numer wybranej decyzji po zatwierdzeniu, wcześniej null. */
  choice: number | null;
}

const on = (condition: boolean) => (condition ? " is-on" : "");
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Miejsce, w którym ląduje przelatująca wartość. */
function Slot({ id, show, index = 0, className = "", children }: { id: string; show: boolean; index?: number; className?: string; children: ReactNode }) {
  return (
    <span data-to={id} className={`hd-slot${on(show)} ${className}`} style={delay(index * 130)}>
      {children}
    </span>
  );
}

function Reveal({ show, at = 0, className = "", children }: { show: boolean; at?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`hd-reveal${on(show)} ${className}`} style={delay(at)}>
      {children}
    </div>
  );
}

/* ---------- 1. Zapytanie: słowa z e-maila stają się polami w CRM ---------- */

function EnquiryScene({ lang, phase, choice }: SceneProps) {
  const pl = lang === "pl";
  const mark = (id: string, i: number, text: string) => (
    <mark data-from={id} className={`hd-mark${on(phase >= 1)}`} style={delay(i * 200)}>
      {text}
    </mark>
  );
  const question = pl ? "Dziękuję za zapytanie. Gdzie ma się odbyć montaż?" : "Thank you for your enquiry. Where should the installation take place?";
  const sent = choice !== null;
  return (
    <>
      <div className="hd-paper -rotate-1 px-5 py-4 sm:px-6 sm:py-5">
        <p className="flex justify-between text-[0.8125rem] text-[#55625b]">
          <span>{pl ? "Od: klient" : "From: customer"}</span>
          <span className="tabular-nums">09:12</span>
        </p>
        <p className="mt-2 text-[1.125rem] leading-[1.6] sm:text-[1.3125rem]">
          {pl ? "Dzień dobry, proszę o wycenę " : "Hello, could you quote "}
          {mark("qty", 0, pl ? "40\u00a0szt." : "40 units")} {mark("scope", 1, pl ? "z\u00a0montażem" : "with installation")}{" "}
          {mark("due", 2, pl ? "do końca miesiąca" : "by the end of the month")}
          {pl ? "." : "?"}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5 sm:mt-8">
        {[
          { id: "qty", label: pl ? "Ilość" : "Quantity", value: pl ? "40 szt." : "40 units" },
          { id: "scope", label: pl ? "Usługa" : "Service", value: pl ? "Montaż" : "Installation" },
          { id: "due", label: pl ? "Termin" : "Due", value: pl ? "Koniec miesiąca" : "Month end" },
        ].map((field, i) => (
          <div key={field.id} className="border-b border-ink/[0.14] pb-2">
            <dt className="text-[0.8125rem] text-muted">{field.label}</dt>
            <dd className="mt-0.5 font-display text-lg font-semibold leading-snug text-ink sm:text-[1.375rem]">
              <Slot id={field.id} show={phase >= 2} index={i}>
                {field.value}
              </Slot>
            </dd>
          </div>
        ))}
        <div className={`hd-gap${on(phase >= 3)} border-b pb-2`}>
          <dt className="text-[0.8125rem] text-muted">{pl ? "Miejsce montażu" : "Installation site"}</dt>
          <dd className="mt-0.5 font-display text-lg font-semibold leading-snug text-amber-300 sm:text-[1.375rem]">
            <Reveal show={phase >= 3}>{sent ? (pl ? "Zapytano" : "Asked") : pl ? "Brakuje" : "Missing"}</Reveal>
          </dd>
        </div>
      </dl>

      <Reveal show={phase >= 4} className="mt-auto flex justify-end pt-5">
        <div className={`hd-letter${sent ? " is-sent" : ""} max-w-[23rem] rounded-2xl rounded-br-[2px] bg-primary px-5 py-3.5 text-paper`}>
          <p className="text-[0.8125rem] font-medium">{sent ? (pl ? "Wysłano do klienta" : "Sent to the customer") : pl ? "Szkic odpowiedzi" : "Draft reply"}</p>
          <p className="mt-1 text-[1.0625rem] font-medium leading-snug">
            {question.split(" ").map((word, i) => (
              <span key={i} className={`hd-word${on(phase >= 4)}`} style={delay(250 + i * 75)}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </Reveal>
    </>
  );
}

/* ---------- 2. Raport: dwa arkusze łączą się po kodzie produktu ---------- */

const SALES: [string, number][] = [
  ["2210", 35],
  ["9999", 18],
  ["1042", 120],
  ["7718", 9],
  ["3301", 64],
];
const STOCK: [string, number][] = [
  ["1042", 410],
  ["1180", 75],
  ["2210", 22],
  ["2954", 130],
  ["3301", 96],
];
const MATCH_PHASE: Record<string, number> = { "1042": 1, "2210": 2, "3301": 3 };

function Sheet({ name, unit, rows, prefix, phase, className = "" }: { name: string; unit: string; rows: [string, number][]; prefix: "s" | "e"; phase: number; className?: string }) {
  return (
    <div className={`hd-paper px-3.5 pb-3 pt-2.5 sm:px-4 ${className}`}>
      <p className="flex justify-between gap-2 border-b border-[#15201a]/20 pb-1.5 text-[0.8125rem] font-semibold">
        <span>{name}</span>
        <span className="font-normal text-[#55625b]">{unit}</span>
      </p>
      <ul className="mt-1 text-[0.8125rem] leading-[1.6] tabular-nums sm:text-[0.9375rem]">
        {rows.map(([code, value]) => {
          const at = MATCH_PHASE[code];
          const orphan = prefix === "s" && at === undefined;
          const lit = at !== undefined ? phase >= at : orphan && phase >= 4;
          return (
            <li key={code} className="flex justify-between">
              <span className={`hd-mark${orphan ? " hd-mark-warn" : ""}${on(lit)}`}>{code}</span>
              <span data-from={`${prefix}${code}`}>{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ReportScene({ lang, phase, choice }: SceneProps) {
  const pl = lang === "pl";
  const rows = [
    { code: "1042", name: pl ? "Uszczelka 20 mm" : "Seal 20 mm", sales: 120, stock: "410", at: 1 },
    { code: "3301", name: pl ? "Kolano 90°" : "Elbow 90°", sales: 64, stock: "96", at: 3 },
    { code: "2210", name: pl ? "Zawór kulowy" : "Ball valve", sales: 35, stock: "22", at: 2 },
    { code: "9999", name: pl ? "Taśma teflonowa" : "PTFE tape", sales: 18, stock: null, at: 4 },
    { code: "7718", name: pl ? "Klucz nasadowy" : "Socket wrench", sales: 9, stock: null, at: 4 },
  ];
  return (
    <>
      <div className="flex gap-3 sm:gap-4">
        <Sheet name={pl ? "Sklep" : "Store"} unit={pl ? "sprzedaż" : "sales"} rows={SALES} prefix="s" phase={phase} className="flex-1 -rotate-1" />
        <Sheet name="ERP" unit={pl ? "stan" : "stock"} rows={STOCK} prefix="e" phase={phase} className="mt-3 flex-1 rotate-1" />
      </div>

      <div className="mt-auto pt-6">
        <div className="flex items-end justify-between gap-3 border-b border-ink/20 pb-2">
          <p className="whitespace-nowrap font-display text-base font-semibold leading-tight text-ink sm:text-lg">
            {pl ? "Raport tygodniowy" : "Weekly report"}
            {choice !== null && <span className="ml-2 text-sm font-medium text-primary max-[359px]:hidden">{pl ? "wysłany" : "sent"}</span>}
          </p>
          <Reveal show={phase >= 5} className="whitespace-nowrap font-display text-base font-semibold leading-tight text-primary sm:text-lg">
            {pl ? "246 szt." : "246 pcs"}
          </Reveal>
        </div>
        <table className="w-full text-[0.875rem] tabular-nums">
          <thead className="sr-only">
            <tr>
              <th>{pl ? "Produkt" : "Product"}</th>
              <th>{pl ? "Sprzedaż" : "Sales"}</th>
              <th>{pl ? "Stan" : "Stock"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.code} className="border-b border-ink/[0.08] last:border-0">
                <td className="relative py-[0.4rem] sm:py-[0.5rem] pr-3">
                  {/* Słupek pod nazwą: udział w sprzedaży. */}
                  <span
                    className={`hd-bar${on(phase >= 5)} ${row.stock ? "bg-primary/25" : "bg-amber-300/25"}`}
                    style={{ ...delay(i * 70), width: `${(row.sales / 120) * 100}%` }}
                    aria-hidden="true"
                  />
                  <span className={`hd-reveal relative block pl-2 ${row.stock ? "text-ink" : "text-amber-300"}${on(phase >= row.at)}`} style={delay(380)}>
                    {row.name}
                  </span>
                </td>
                <td className="w-12 py-[0.4rem] sm:py-[0.5rem] text-right font-semibold text-ink">
                  <Slot id={`s${row.code}`} show={phase >= row.at} index={row.code === "7718" ? 1 : 0}>
                    {row.sales}
                  </Slot>
                </td>
                <td className="w-24 py-[0.4rem] sm:py-[0.5rem] text-right text-ink-soft">
                  {row.stock ? (
                    <Slot id={`e${row.code}`} show={phase >= row.at} index={1}>
                      {row.stock}
                    </Slot>
                  ) : (
                    <span className={`hd-reveal inline-block text-amber-300${on(phase >= 4)}`} style={delay(650)}>
                      {pl ? "brak w ERP" : "not in ERP"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------- 3. Faktura: kwota nie zgadza się z zamówieniem o transport ---------- */

function InvoiceScene({ lang, phase, choice }: SceneProps) {
  const pl = lang === "pl";
  // 3 400,00 netto + 23% VAT = 4 182,00; bez transportu (162,60 netto = 200,00 brutto) = 3 982,00 z zamówienia.
  const n = (value: string) => (pl ? value : value.replace(/ /g, ",").replace(/,(\d\d)$/, ".$1"));
  const items: [string, string, boolean][] = [
    [pl ? "Profile stalowe" : "Steel profiles", "2 100,00", false],
    [pl ? "Blacha 2 mm" : "Sheet metal 2 mm", "1 137,40", false],
    ["Transport", "162,60", true],
  ];
  const cur = (value: string) => (pl ? `${n(value)} zł` : `PLN ${n(value)}`);
  return (
    <>
      <div className="hd-paper relative overflow-hidden px-5 py-4 sm:px-6">
        <span className={`hd-scan${phase === 1 ? " is-on" : ""}`} aria-hidden="true" />
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-lg font-semibold">{pl ? "Faktura" : "Invoice"}</p>
          <p className="text-[0.8125rem] text-[#55625b]">KSeF · 11:40</p>
        </div>
        <p className="mt-1 flex justify-between gap-3 text-[0.875rem] text-[#55625b]">
          <span data-from="supplier" className="text-[#15201a]">{pl ? "Hurtownia metali" : "Metal supplier"}</span>
          <span data-from="terms" className="whitespace-nowrap">{pl ? "płatność 14 dni" : "due in 14 days"}</span>
        </p>
        <ul className="mt-3 border-t border-[#15201a]/20 pt-2 text-[0.875rem] leading-[1.7] tabular-nums">
          {items.map(([name, value, extra]) => (
            <li key={name} className="flex justify-between">
              <span className={extra ? `hd-mark hd-mark-warn${on(phase >= 3)}` : ""} style={delay(700)}>
                {name}
              </span>
              <span>{n(value)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-baseline justify-between border-t border-[#15201a]/20 pt-2">
          <span className="text-[0.8125rem] text-[#55625b]">{pl ? "Brutto" : "Gross"}</span>
          <span data-from="total" className="font-display text-xl font-semibold">{cur("4 182,00")}</span>
        </p>
        <span className={`hd-stamp${on(choice !== null)}`} aria-hidden={choice === null}>
          {pl ? "Zatwierdzone" : "Approved"}
        </span>
      </div>

      <dl className="mt-6 font-display text-[1.375rem] font-semibold leading-tight sm:mt-7 sm:text-[1.75rem]">
        <div className="flex items-baseline justify-between py-1">
          <dt className="font-sans text-[0.875rem] font-normal text-muted">{pl ? "Na fakturze" : "On the invoice"}</dt>
          <dd className="text-ink">
            <Slot id="total" show={phase >= 2} index={1}>
              {cur("4 182,00")}
            </Slot>
          </dd>
        </div>
        <div className="flex items-baseline justify-between py-1">
          <dt className="font-sans text-[0.875rem] font-normal text-muted">{pl ? "W zamówieniu" : "In the order"}</dt>
          <dd className="text-ink-soft">
            <Reveal show={phase >= 3}>{cur("3 982,00")}</Reveal>
          </dd>
        </div>
        <div className={`hd-gap${on(phase >= 3)} mt-1 flex items-baseline justify-between border-t pt-2`}>
          <dt className="font-sans text-[0.875rem] font-normal text-muted">{pl ? "Różnica" : "Difference"}</dt>
          <dd className="text-amber-300">
            <Reveal show={phase >= 3} at={450}>
              +{cur("200,00")}
            </Reveal>
          </dd>
        </div>
      </dl>

      <dl className="mt-auto grid grid-cols-3 gap-3 pt-5 text-[0.875rem]">
        <div>
          <dt className="text-[0.8125rem] text-muted">{pl ? "Dostawca" : "Supplier"}</dt>
          <dd className="font-medium text-ink">
            <Slot id="supplier" show={phase >= 2}>{pl ? "Hurtownia" : "Metal supplier"}</Slot>
          </dd>
        </div>
        <div>
          <dt className="text-[0.8125rem] text-muted">{pl ? "Termin" : "Due"}</dt>
          <dd className="font-medium text-ink">
            <Slot id="terms" show={phase >= 2} index={2}>{pl ? "14 dni" : "14 days"}</Slot>
          </dd>
        </div>
        <div>
          <dt className="text-[0.8125rem] text-muted">{pl ? "Koszt" : "Cost"}</dt>
          <dd className="font-medium text-primary">
            <Reveal show={phase >= 4}>{pl ? "Materiały" : "Materials"}</Reveal>
          </dd>
        </div>
      </dl>
    </>
  );
}

/* ---------- 4. Terminy: dni mijają, a klient bez odpowiedzi trafia na listę ---------- */

function DeadlinesScene({ lang, phase, choice }: SceneProps) {
  const pl = lang === "pl";
  const passed = phase >= 2;
  return (
    <>
      <div className="hd-paper flex items-center gap-5 px-5 py-4 sm:gap-7 sm:px-6 sm:py-5">
        <div className="w-[5.5rem] shrink-0 sm:w-[6.5rem]">
          <span className="sr-only">{pl ? "Zostały 23 dni" : "23 days left"}</span>
          <div className="hd-odo font-display text-[4rem] font-bold tabular-nums sm:text-[4.75rem]" aria-hidden="true">
            <div className={`hd-odo-reel${on(passed)}`}>
              {[30, 29, 28, 27, 26, 25, 24, 23].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
          <p className="mt-1 text-[0.8125rem] leading-snug text-[#55625b]">{pl ? "dni do końca ważności" : "days until it expires"}</p>
        </div>
        <div className="min-w-0 flex-1">
          <p data-from="client" className="text-[0.9375rem] font-semibold leading-snug">
            {pl ? "Szkolenie BHP, 3 osoby" : "Safety training, 3 people"}
          </p>
          <div className="mt-3 grid grid-cols-10 gap-[3px] sm:gap-1" aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) => (
              <span
                key={i}
                className={`hd-day${i < 7 ? on(passed) : ""}${i === 29 ? " hd-day-end" : ""}${i === 16 && choice !== null ? " hd-day-booked" : ""}`}
                style={delay(i * 170)}
              />
            ))}
          </div>
        </div>
      </div>

      <Reveal show={phase >= 1} className="mt-6 flex justify-end">
        <div className="max-w-[21rem] rounded-2xl rounded-br-[2px] bg-primary px-4 py-3 text-paper">
          <p className="text-[0.975rem] font-medium leading-snug">
            {pl ? "Szkolenie 3 osób wygasa za 30 dni. Który termin pasuje?" : "Training for 3 people expires in 30 days. Which date works?"}
          </p>
          <p className="mt-2 flex flex-wrap gap-1.5 text-[0.8125rem] font-semibold">
            {(pl ? ["wt. 9:00", "czw. 9:00", "pt. 12:00"] : ["Tue 9:00", "Thu 9:00", "Fri 12:00"]).map((slot) => (
              <span key={slot} className="rounded-md bg-paper/[0.14] px-2 py-1">
                {slot}
              </span>
            ))}
          </p>
        </div>
      </Reveal>
      <Reveal show={phase >= 2} at={1250} className="mt-2 text-right text-[0.875rem] text-amber-300">
        {pl ? "Bez odpowiedzi od 7 dni" : "No reply for 7 days"}
      </Reveal>

      <div className="mt-auto pt-5">
        <p className="border-b border-ink/20 pb-2 font-display text-lg font-semibold text-ink">{pl ? "Do kontaktu" : "To follow up"}</p>
        <div className="flex min-h-[3rem] items-center justify-between gap-3 text-[0.9375rem]">
          <span className="font-medium text-ink">
            <Slot id="client" show={phase >= 3}>
              {pl ? "Szkolenie BHP, 3 osoby" : "Safety training, 3 people"}
            </Slot>
          </span>
          <Reveal show={phase >= 3} at={650} className={choice !== null ? "text-primary" : "text-amber-300"}>
            {choice !== null ? (pl ? "umówione" : "booked") : pl ? "zostały 23 dni" : "23 days left"}
          </Reveal>
        </div>
      </div>
    </>
  );
}

/* ---------- 5. Integracja: jedno zamówienie zasila trzy systemy ---------- */

function IntegrationScene({ lang, phase, choice }: SceneProps) {
  const pl = lang === "pl";
  const items: [string, boolean][] = [
    [pl ? "Zlew granitowy" : "Granite sink", true],
    [pl ? "Bateria kuchenna" : "Kitchen tap", false],
    [pl ? "Syfon z odpływem" : "Trap with drain", true],
  ];
  const partial = choice === 0;
  const systems = [
    { id: "order", at: 1, name: "ERP", value: pl ? "nr 1042" : "no. 1042", note: phase >= 2 ? (pl ? "2 z 3 na stanie" : "2 of 3 in stock") : pl ? "rezerwacja" : "reserving", warn: phase >= 2 && choice === null },
    { id: "invoice", at: 3, name: pl ? "Faktury" : "Invoicing", value: pl ? "szkic FV" : "draft", note: partial ? (pl ? "na 2 pozycje" : "for 2 items") : pl ? "dane firmy" : "company data", warn: false },
    { id: "parcel", at: 3, name: pl ? "Kurier" : "Courier", value: pl ? "list" : "label", note: partial ? (pl ? "do odbioru" : "ready to go") : pl ? "czeka" : "on hold", warn: false },
  ];
  return (
    <>
      <div className="hd-paper mx-auto w-full max-w-[22rem] rotate-[0.6deg] px-5 py-4">
        <div className="flex items-baseline justify-between gap-3 border-b border-[#15201a]/20 pb-2">
          <p data-from="order" className="font-display text-lg font-semibold">
            {pl ? "Zamówienie 1042" : "Order 1042"}
          </p>
          <span className="text-[0.8125rem] tabular-nums text-[#55625b]">14:05</span>
        </div>
        <ul className="mt-2 text-[0.9375rem] leading-[1.75]">
          {items.map(([name, inStock]) => (
            <li key={name} className="flex justify-between gap-3">
              <span className={inStock ? "" : `hd-mark hd-mark-warn${on(phase >= 2)}`}>{name}</span>
              {inStock ? (
                <span className="text-[#55625b]">1</span>
              ) : (
                <span className={`hd-reveal font-semibold${on(phase >= 2)}`} style={delay(350)}>
                  {pl ? "brak" : "none left"}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-2 flex justify-between border-t border-[#15201a]/20 pt-2 text-[0.8125rem] text-[#55625b]">
          <span data-from="invoice">{pl ? "Faktura na firmę" : "Company invoice"}</span>
          <span data-from="parcel">{pl ? "Kurier" : "Courier"}</span>
        </p>
      </div>

      {/* Trzy linie z zamówienia do systemów; rysują się, gdy dane ruszają. */}
      <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="my-2 block h-0 min-h-[4.5rem] w-full flex-auto" fill="none" aria-hidden="true">
        {["M150 0C150 45 50 35 50 80", "M150 0V80", "M150 0C150 45 250 35 250 80"].map((d, i) => (
          <g key={d} vectorEffect="non-scaling-stroke">
            <path d={d} stroke="rgba(236,238,235,0.16)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d={d} pathLength={1} className={`hd-wire${on(phase >= (i === 0 ? 1 : 3))}`} strokeWidth="2.5" />
          </g>
        ))}
      </svg>

      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {systems.map((system, i) => (
          <li key={system.id} className={`hd-node${on(phase >= system.at)}${system.warn ? " is-warn" : ""} min-w-0 rounded-xl border px-1 py-3 text-center sm:px-4 sm:py-4`}>
            <p className="text-[0.8125rem] text-muted">{system.name}</p>
            <p className="mt-1 whitespace-nowrap font-display text-[0.9375rem] font-semibold text-ink sm:text-lg">
              <Slot id={system.id} show={phase >= system.at} index={i === 2 ? 1 : 0}>
                {system.value}
              </Slot>
            </p>
            <Reveal show={phase >= system.at} at={650} className={`mt-0.5 text-[0.8125rem] leading-snug ${system.warn ? "text-amber-300" : "text-ink-soft"}`}>
              {system.note}
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}

const SCENES: Record<SceneId, (props: SceneProps) => ReactNode> = {
  enquiry: EnquiryScene,
  report: ReportScene,
  invoice: InvoiceScene,
  deadlines: DeadlinesScene,
  integration: IntegrationScene,
};

export default function Scene({ id, ...props }: SceneProps & { id: SceneId }) {
  const Component = SCENES[id];
  return <Component {...props} />;
}
