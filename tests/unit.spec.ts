import { expect, test } from "@playwright/test";
import { plPlural, reviewsCount, formatRating } from "../lib/plural";
import { sanitizeParams, pageType, ALLOWED_PARAMS } from "../lib/analytics";
import { topicFromSearch, contactHrefWithTopic, isContactTopic } from "../lib/contact-topics";
import { getSlotsForDate, isBookableDate } from "../lib/bookingConfig";

test.describe("odmiana liczebników (opinie)", () => {
  const forms = ["opinia", "opinie", "opinii"] as const;
  for (const [n, expected] of [
    [1, "opinia"],
    [2, "opinie"],
    [3, "opinie"],
    [5, "opinii"],
    [12, "opinii"],
    [13, "opinii"],
    [22, "opinie"],
    [25, "opinii"],
    [112, "opinii"],
    [0, "opinii"],
  ] as const) {
    test(`${n} → ${expected}`, () => expect(plPlural(n, forms)).toBe(expected));
  }
  test("format: 3 opinie / 5,0 / 1 review", () => {
    expect(reviewsCount(3, "pl")).toBe("3 opinie");
    expect(reviewsCount(22, "pl")).toBe("22 opinie");
    expect(reviewsCount(1, "en")).toBe("1 review");
    expect(reviewsCount(5, "en")).toBe("5 reviews");
    expect(formatRating(5, "pl")).toBe("5,0");
    expect(formatRating(4.86, "en")).toBe("4.9");
  });
});

test.describe("analityka: tylko dozwolone parametry, bez danych z formularza", () => {
  test("odrzuca nieznane klucze i wartości wyglądające na wpisany tekst", () => {
    const out = sanitizeParams({
      channel: "form",
      email: "jan@firma.pl",
      description: "przenosimy 30 zamówień",
      placement: "hero",
      service: "Jan Kowalski",
      page_type: "home?x=1",
      locale: "pl",
    });
    expect(out).toEqual({ channel: "form", placement: "hero", locale: "pl" });
    expect(Object.keys(out).every((k) => (ALLOWED_PARAMS as readonly string[]).includes(k))).toBe(true);
  });
  test("typ strony z samej ścieżki", () => {
    expect(pageType("/")).toBe("home");
    expect(pageType("/en")).toBe("home");
    expect(pageType("/kontakt")).toBe("contact");
    expect(pageType("/en/contact")).toBe("contact");
    expect(pageType("/realizacje/panel-terminow-szkolen-bhp")).toBe("case_study");
    expect(pageType("/uslugi/automatyzacja-i-ai")).toBe("service");
    expect(pageType("/en/blog/x")).toBe("blog");
  });
});

test.describe("temat formularza z adresu", () => {
  test("tylko identyfikatory z listy", () => {
    expect(topicFromSearch("?temat=terminy")).toBe("terminy");
    expect(topicFromSearch("?topic=zapytania")).toBe("zapytania");
    expect(topicFromSearch("?temat=<script>")).toBeNull();
    expect(topicFromSearch("?temat=jan@firma.pl")).toBeNull();
    expect(isContactTopic("__proto__")).toBe(false);
  });
  test("link nie zawiera e-maila ani opisu", () => {
    expect(contactHrefWithTopic("raporty", "pl")).toBe("/kontakt?temat=raporty#contact");
    expect(contactHrefWithTopic("raporty", "en", true)).toBe("?topic=raporty#contact");
  });
});

test.describe("konsultacje (regresja)", () => {
  const now = new Date("2026-12-01T10:00:00Z"); // wtorek
  test("nie na ten sam dzień, pon–pt, 16:00–19:30", () => {
    expect(isBookableDate("2026-12-01", now)).toBe(false);
    expect(isBookableDate("2026-12-02", now)).toBe(true);
    expect(isBookableDate("2026-12-05", now)).toBe(false);
    expect(isBookableDate("2026-12-24", now)).toBe(false);
    const slots = getSlotsForDate("2026-12-02", now).map((d) => d.toISOString().slice(11, 16));
    expect(slots[0]).toBe("15:00"); // 16:00 w Warszawie (UTC+1)
    expect(slots.at(-1)).toBe("18:30"); // 19:30
    expect(slots).toHaveLength(8);
  });
});
