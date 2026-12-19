/**
 * SZKIC — poza publicznym routingiem (folder drafts/ nie jest częścią app/, więc nie powstaje z niego strona).
 * Strona: /uslugi/automatyzacja-raportow-excel (EN: /en/services/excel-report-automation).
 *
 * Zanim zostanie opublikowana (decyzja właściciela):
 * 1. Potwierdź ofertę: zakres, ceny „od” i czas realizacji (poniżej są oznaczone jako DO POTWIERDZENIA).
 * 2. Sprawdź w GSC, czy witryna już zbiera zapytania o raporty Excel (żeby nie tworzyć drugiej strony o tej samej intencji).
 * 3. Publikacja: przenieś ten plik do app/uslugi/automatyzacja-raportow-excel/page.tsx (+ wersja EN), dodaj adresy do
 *    lib/i18n-routes.ts, app/sitemap.ts, app/llms.txt/route.ts i podlinkuj z /uslugi/automatyzacja-i-ai oraz
 *    z wpisu o integracji systemów.
 *
 * Przykład demonstracyjny jest na FIKCYJNYCH danych i nie jest realizacją.
 */
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CtaBand from "@/components/ui/CtaBand";

export const draftMetadata: Metadata = {
  title: "Automatyzacja raportów Excel i danych z ERP | ML DevWorks",
  description:
    "Raporty z Excela, CSV i ERP bez ręcznego łączenia plików: import, łączenie po kodzie produktu, kontrola sum i lista wyjątków do sprawdzenia.",
};

const sales = [
  ["SKU-1042", "Uszczelka 20 mm", "120"],
  ["SKU-2210", "Zawór kulowy ½”", "35"],
  ["SKU-3301", "Kolano 90°", "64"],
  ["SKU-9999", "Taśma teflonowa", "18"],
];
const stock = [
  ["SKU-1042", "410"],
  ["SKU-2210", "22"],
  ["SKU-3301", "0"],
];

export default function ExcelReportsDraft({ lang = "pl" }: { lang?: "pl" | "en" }) {
  const isPl = lang === "pl";
  return (
    <>
      <PageHero
        lang={lang}
        title={isPl ? "Raporty z Excela i ERP bez ręcznego łączenia plików" : "Reports from Excel and your ERP without merging files by hand"}
        lead={
          isPl
            ? "Pokaż, z jakich plików powstaje raport i kto z niego korzysta. Sprawdzę, czy wystarczy Power Query, czy potrzebne będzie połączenie z bazą lub API."
            : "Show me which files the report is built from and who uses it. I'll check whether Power Query is enough or a database or API connection is needed."
        }
        primaryCta={{ label: isPl ? "Opisz, jak powstaje Twój raport" : "Describe how your report is built", href: isPl ? "/kontakt?temat=raporty#contact" : "/en/contact?topic=raporty#contact" }}
      />

      <Section id="przyklad" labelledBy="excel-example-heading">
        <SectionHeader
          id="excel-example-heading"
          title={isPl ? "Przykład demonstracyjny (dane fikcyjne)" : "Demo example (fictitious data)"}
          lead={
            isPl
              ? "Sprzedaż z pliku CSV, stany z eksportu ERP, połączenie po kodzie SKU. Rekordy bez dopasowania trafiają na listę do sprawdzenia, zamiast znikać z raportu."
              : "Sales from a CSV file, stock from an ERP export, joined by SKU. Unmatched records go to a review list instead of disappearing from the report."
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-semibold text-ink">{isPl ? "Wejście 1: sprzedaż (CSV)" : "Input 1: sales (CSV)"}</caption>
            <thead className="text-muted">
              <tr>
                <th className="py-1.5 pr-3">SKU</th>
                <th className="py-1.5 pr-3">{isPl ? "Produkt" : "Product"}</th>
                <th className="py-1.5">{isPl ? "Szt." : "Qty"}</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {sales.map((r) => (
                <tr key={r[0]} className="border-t border-ink/10">
                  {r.map((c) => (
                    <td key={c} className="py-1.5 pr-3">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-semibold text-ink">{isPl ? "Wejście 2: stany (eksport ERP)" : "Input 2: stock (ERP export)"}</caption>
            <thead className="text-muted">
              <tr>
                <th className="py-1.5 pr-3">SKU</th>
                <th className="py-1.5">{isPl ? "Stan" : "Stock"}</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {stock.map((r) => (
                <tr key={r[0]} className="border-t border-ink/10">
                  {r.map((c) => (
                    <td key={c} className="py-1.5 pr-3">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div>
            <p className="mb-2 font-semibold text-ink">{isPl ? "Wynik" : "Result"}</p>
            <ul className="space-y-1.5 text-sm text-ink-soft">
              <li>{isPl ? "3 pozycje połączone: sprzedaż, stan i alert, gdy stan jest zerowy (SKU-3301)." : "3 items joined: sales, stock, and an alert when stock is zero (SKU-3301)."}</li>
              <li className="text-amber-300">
                {isPl ? "Do sprawdzenia: SKU-9999 (brak w ERP) i SKU-2210 (sprzedaż większa niż stan)." : "To review: SKU-9999 (missing in the ERP) and SKU-2210 (sales above stock)."}
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="jak" tone="muted" labelledBy="excel-how-heading">
        <SectionHeader id="excel-how-heading" title={isPl ? "Co ustalamy przed wdrożeniem" : "What we agree before implementation"} />
        <dl className="grid gap-6 md:grid-cols-2">
          {(isPl
            ? [
                ["Sposób integracji", "Power Query w Excelu, gdy pliki mają stały układ i raport odświeża jedna osoba. Połączenie z bazą lub API, gdy dane muszą być aktualne bez ręcznego eksportu."],
                ["Kontrola sum", "Raport porównuje sumy z plikami źródłowymi. Różnica oznacza błąd importu, a nie „zgubione” dane."],
                ["Braki danych", "Rekordy bez dopasowania trafiają na osobną listę z powodem, np. brak kodu w ERP."],
                ["Harmonogram", "Odświeżanie ręczne, codzienne albo po każdym eksporcie z ERP."],
                ["Uprawnienia", "Dostęp tylko do odczytu do źródeł danych. Raport nie zmienia danych w ERP."],
                ["Awaria importu", "Ustalamy, kto dostaje powiadomienie, gdy plik się nie wczyta, i kto poprawia źródło."],
                ["Czynniki ceny", "Liczba źródeł, stabilność układu plików, potrzeba API lub bazy, liczba odbiorców. DO POTWIERDZENIA: ceny „od” i czas realizacji."],
              ]
            : [
                ["Integration approach", "Power Query in Excel when files have a stable layout and one person refreshes the report. A database or API connection when data must be current without manual exports."],
                ["Total checks", "The report compares totals with the source files. A difference means an import error, not “lost” data."],
                ["Missing data", "Unmatched records go to a separate list with the reason, e.g. a code missing in the ERP."],
                ["Schedule", "Manual refresh, daily, or after each ERP export."],
                ["Permissions", "Read-only access to data sources. The report doesn't change data in the ERP."],
                ["Import failures", "We agree who gets notified when a file fails to load and who fixes the source."],
                ["Price factors", "Number of sources, file layout stability, need for an API or database, number of recipients. TO CONFIRM: 'from' prices and timeline."],
              ]
          ).map(([title, text]) => (
            <div key={title}>
              <dt className="font-semibold text-ink">{title}</dt>
              <dd className="mt-1 leading-relaxed text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand
        lang={lang}
        title={isPl ? "Opisz, jak powstaje Twój raport" : "Describe how your report is built"}
        text={isPl ? "Z jakich plików lub systemów, jak często i kto z niego korzysta. Nie musisz przesyłać plików." : "From which files or systems, how often, and who uses it. You don't need to send files."}
      />
    </>
  );
}
