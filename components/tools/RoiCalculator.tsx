"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { track } from "@/lib/analytics";

interface RoiCalculatorProps {
  lang?: "pl" | "en";
  className?: string;
}

/** Średnio 4,33 tygodnia w miesiącu. */
const WEEKS_PER_MONTH = 4.33;

type Field = "people" | "hours" | "rate" | "share" | "cost" | "monthly";

/**
 * Kalkulator opłacalności automatyzacji: ile godzin i złotych miesięcznie odzyskuje firma i po ilu miesiącach
 * zwraca się wdrożenie. Wartości domyślne odpowiadają typowej małej automatyzacji (od 2 500 zł netto).
 */
export default function RoiCalculator({ lang = "pl", className = "" }: RoiCalculatorProps) {
  const isPl = lang === "pl";
  const id = useId();
  const used = useRef(false);
  const [values, setValues] = useState<Record<Field, number>>({
    people: 2,
    hours: 5,
    rate: 60,
    share: 70,
    cost: 4000,
    monthly: 100,
  });

  const fields: { key: Field; label: string; suffix: string; min: number; max: number; step: number }[] = isPl
    ? [
        { key: "people", label: "Ile osób wykonuje to zadanie", suffix: "os.", min: 1, max: 50, step: 1 },
        { key: "hours", label: "Ile godzin tygodniowo na osobę", suffix: "h", min: 1, max: 40, step: 1 },
        { key: "rate", label: "Koszt godziny pracy (z narzutami)", suffix: "zł", min: 20, max: 300, step: 5 },
        { key: "share", label: "Jaką część pracy przejmie automatyzacja", suffix: "%", min: 10, max: 100, step: 5 },
        { key: "cost", label: "Koszt wdrożenia (jednorazowo)", suffix: "zł", min: 1000, max: 60000, step: 500 },
        { key: "monthly", label: "Koszt narzędzi i modeli AI miesięcznie", suffix: "zł", min: 0, max: 2000, step: 10 },
      ]
    : [
        { key: "people", label: "How many people do this task", suffix: "ppl", min: 1, max: 50, step: 1 },
        { key: "hours", label: "Hours per week per person", suffix: "h", min: 1, max: 40, step: 1 },
        { key: "rate", label: "Cost of one working hour (incl. overheads)", suffix: "PLN", min: 20, max: 300, step: 5 },
        { key: "share", label: "Share of the work automation takes over", suffix: "%", min: 10, max: 100, step: 5 },
        { key: "cost", label: "Implementation cost (one-off)", suffix: "PLN", min: 1000, max: 60000, step: 500 },
        { key: "monthly", label: "Monthly tools and AI model cost", suffix: "PLN", min: 0, max: 2000, step: 10 },
      ];

  const hoursSaved = values.people * values.hours * WEEKS_PER_MONTH * (values.share / 100);
  const grossSaving = hoursSaved * values.rate;
  const netSaving = grossSaving - values.monthly;
  const paybackMonths = netSaving > 0 ? values.cost / netSaving : null;
  const yearResult = netSaving * 12 - values.cost;

  const nf = new Intl.NumberFormat(isPl ? "pl-PL" : "en-GB", { maximumFractionDigits: 0 });
  const money = (n: number) => (isPl ? `${nf.format(n)} zł` : `PLN ${nf.format(n)}`);
  const payback =
    paybackMonths === null
      ? isPl
        ? "nie zwróci się"
        : "won't pay back"
      : paybackMonths < 1
        ? isPl
          ? "poniżej miesiąca"
          : "under a month"
        : isPl
          ? `${paybackMonths.toFixed(1).replace(".", ",")} mies.`
          : `${paybackMonths.toFixed(1)} months`;

  const update = (key: Field, raw: string) => {
    const field = fields.find((f) => f.key === key)!;
    const n = Math.min(field.max, Math.max(field.min, Number(raw) || field.min));
    setValues((v) => ({ ...v, [key]: n }));
    if (!used.current) {
      used.current = true;
      track("roi_calculator_used");
    }
  };

  return (
    <section className={`rounded-xl border border-ink/10 bg-paper p-6 md:p-8 ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="font-display text-2xl font-bold text-ink md:text-3xl">
        {isPl ? "Kalkulator: po ilu miesiącach zwróci się automatyzacja" : "Calculator: how many months until automation pays back"}
      </h2>
      <p className="mt-2 max-w-2xl text-muted">
        {isPl
          ? "Wpisz dane jednego powtarzalnego procesu, np. przepisywania zamówień albo odpowiadania na zapytania."
          : "Enter the figures for one repetitive process, e.g. retyping orders or answering enquiries."}
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.key} className="block">
              <span className="block text-sm text-ink-soft">{field.label}</span>
              <span className="mt-2 flex items-center rounded-lg border border-ink/15 bg-background focus-within:border-primary">
                <input
                  type="number"
                  inputMode="numeric"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={values[field.key]}
                  onChange={(e) => update(field.key, e.target.value)}
                  className="w-full bg-transparent px-3 py-2.5 font-display text-lg font-semibold text-ink outline-none"
                />
                <span className="pr-3 text-sm text-muted">{field.suffix}</span>
              </span>
            </label>
          ))}
        </div>

        <div className="border-t border-ink/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" aria-live="polite">
          <dl className="space-y-5">
            <div>
              <dt className="text-sm text-muted">{isPl ? "Odzyskany czas zespołu" : "Team time won back"}</dt>
              <dd className="font-display text-3xl font-bold text-ink">
                {nf.format(hoursSaved)} {isPl ? "h / mies." : "h / month"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{isPl ? "Wartość odzyskanego czasu po kosztach narzędzi" : "Value of time won back after tool costs"}</dt>
              <dd className="font-display text-3xl font-bold text-ink">
                {money(netSaving)} {isPl ? "/ mies." : "/ month"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{isPl ? "Wdrożenie zwraca się po" : "Implementation pays back in"}</dt>
              <dd className="font-display text-4xl font-bold text-primary">{payback}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{isPl ? "Wynik po pierwszym roku" : "Result after the first year"}</dt>
              <dd className={`font-display text-xl font-semibold ${yearResult >= 0 ? "text-ink" : "text-muted"}`}>{money(yearResult)}</dd>
            </div>
          </dl>
          <Link href={isPl ? "/kontakt#contact" : "/en/contact#contact"} data-cta="roi_calculator" className="btn-primary mt-7 w-full !text-paper !no-underline sm:w-auto">
            {isPl ? "Policzmy to na Twoim procesie" : "Let's calculate it for your process"}
            <ArrowRightIcon size={18} />
          </Link>
          <p className="mt-3 text-sm text-muted">
            {isPl ? "Propozycja w 2–5 dni, dokładna cena przed startem." : "A proposal in 2–5 days, exact price before we start."}
          </p>
        </div>
      </div>

      {/* Metoda i założenia: żeby wynik dało się sprawdzić, a nie tylko uwierzyć. */}
      <details className="mt-8 border-t border-ink/10 pt-5 text-sm leading-relaxed text-muted">
        <summary className="cursor-pointer font-medium text-ink-soft hover:text-ink">{isPl ? "Jak liczę i jakie są założenia" : "How it's calculated and what it assumes"}</summary>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          {(isPl
            ? [
                "Odzyskany czas = osoby × godziny tygodniowo × 4,33 tygodnia × część pracy przejęta przez automatyzację.",
                "Wartość czasu = odzyskane godziny × koszt godziny pracy z narzutami, minus miesięczny koszt narzędzi i modeli AI.",
                "Zwrot = koszt wdrożenia ÷ miesięczna wartość czasu po kosztach narzędzi. Wynik roczny = 12 miesięcy wartości minus koszt wdrożenia.",
                "To wartość uwolnionego czasu, a nie oszczędność gotówki. Zamienia się w pieniądze dopiero, gdy zespół wykorzysta te godziny, np. obsłuży więcej klientów bez nowego etatu albo ograniczy nadgodziny.",
                "Kalkulator nie uwzględnia utrzymania rozwiązania ani czasu zespołu na wdrożenie i pilotaż — te koszty podaję w wycenie.",
              ]
            : [
                "Time won back = people × hours per week × 4.33 weeks × share of work taken over by automation.",
                "Value of time = hours won back × cost of a working hour incl. overheads, minus the monthly cost of tools and AI models.",
                "Payback = implementation cost ÷ monthly value of time after tool costs. First-year result = 12 months of value minus implementation cost.",
                "This is the value of freed-up time, not cash savings. It turns into money only when the team uses those hours, e.g. serves more customers without a new hire or cuts overtime.",
                "The calculator doesn't include maintenance or the team's time for rollout and pilot — I give those costs in the quote.",
              ]
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
