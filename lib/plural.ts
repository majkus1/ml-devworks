/**
 * Odmiana liczebników po polsku: 1 opinia, 2–4 opinie, 5+ opinii, ale 12–14 opinii i 22–24 opinie.
 * forms = [jedna, kilka, wiele], np. ["opinia", "opinie", "opinii"].
 */
export function plPlural(n: number, forms: readonly [string, string, string]): string {
  const abs = Math.abs(Math.trunc(n));
  if (abs === 1) return forms[0];
  const lastDigit = abs % 10;
  const lastTwo = abs % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return forms[1];
  return forms[2];
}

/** „3 opinie” / „1 review”, z liczbą sformatowaną w danym języku. */
export function reviewsCount(n: number, lang: "pl" | "en"): string {
  if (lang === "pl") return `${n.toLocaleString("pl-PL")} ${plPlural(n, ["opinia", "opinie", "opinii"])}`;
  return `${n.toLocaleString("en-GB")} ${n === 1 ? "review" : "reviews"}`;
}

/** Ocena z przecinkiem po polsku (5,0) i kropką po angielsku (5.0). */
export function formatRating(value: number, lang: "pl" | "en"): string {
  return value.toLocaleString(lang === "pl" ? "pl-PL" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
