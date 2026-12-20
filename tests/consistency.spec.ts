import { expect, test } from "@playwright/test";

/**
 * Spójność obietnic, cen i terminów w wyrenderowanych stronach (PL i EN) oraz technika SEO w surowym HTML.
 * Działa na lokalnym buildzie (BASE_URL), tylko odczyt.
 */

const text = async (request: import("@playwright/test").APIRequestContext, path: string) => {
  const res = await request.get(path, { headers: { "User-Agent": "Mozilla/5.0 (compatible; GPTBot/1.1)" } });
  expect(res.status(), path).toBe(200);
  return res.text();
};
const visible = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/\s+/g, " ");

const KEY_PAGES = ["/", "/en", "/kontakt", "/en/contact", "/uslugi", "/uslugi/automatyzacja-i-ai", "/uslugi/automatyzacja-zapytan-ofertowych", "/realizacje/panel-terminow-szkolen-bhp", "/programista-krakow"];

test.describe("jedna zasada prototypu", () => {
  for (const path of KEY_PAGES) {
    test(`bez bezwarunkowej obietnicy darmowego prototypu: ${path}`, async ({ request }) => {
      const t = visible(await text(request, path));
      for (const banned of [
        "Odbierz bezpłatny prototyp",
        "Bezpłatny, działający prototyp w 2–5 dni",
        "Prototyp w 2–5 dni, gratis",
        "prototyp w 2–5 dni, gratis",
        "do bezpłatnego prototypu",
        "Działający prototyp w 2–5 dni",
        "Get a free prototype",
        "A free working prototype within 2–5 days",
        "Prototype in 2–5 days, free",
        "to a free prototype",
      ]) {
        expect(t, `${path}: „${banned}”`).not.toContain(banned);
      }
    });
  }
});

test.describe("ceny i terminy w różnych miejscach", () => {
  test("zapytania ofertowe: próg 2 500 zł osobno od kalkulacji 6 000–12 000 zł (PL)", async ({ request }) => {
    for (const path of ["/", "/uslugi/automatyzacja-zapytan-ofertowych"]) {
      const t = visible(await text(request, path));
      expect(t, path).toContain("od 2 500 zł netto");
      expect(t, path).toContain("6 000–12 000 zł netto");
    }
  });
  test("zapytania ofertowe (EN)", async ({ request }) => {
    for (const path of ["/en", "/en/services/quote-request-automation"]) {
      const t = visible(await text(request, path));
      expect(t, path).toContain("from PLN 2,500 net");
      expect(t, path).toContain("PLN 6,000–12,000 net");
    }
  });
  test("aplikacja lub panel: 2–8 tygodni w cenniku i w procesie", async ({ request }) => {
    const home = visible(await text(request, "/"));
    expect(home).toContain("2–8 tygodni (pierwsza wersja)");
    expect(home).toContain("aplikacja lub panel w 2–8 tygodni");
    expect(home).not.toContain("aplikacja w 3–8 tygodni");
    const en = visible(await text(request, "/en"));
    expect(en).toContain("an app or portal 2–8 weeks");
  });
  test("bez niezmierzonej oszczędności czasu w przykładzie hero", async ({ request }) => {
    const t = visible(await text(request, "/"));
    expect(t).not.toContain("poniżej minuty");
    expect(t).not.toContain("40-60% zgłoszeń");
    expect(t).toContain("Przykłady automatyzacji");
    expect(t).toContain("Handlowiec sprawdza szkic i zatwierdza wysyłkę");
    // Wszystkie zakładki są w HTML (zapytanie, raport, faktura), nie tylko aktywna.
    expect(t).toContain("Kierownik sprawdza 2 pozycje");
    expect(t).toContain("Księgowość zatwierdza wyjątek");
    expect(t).toContain("Biuro dzwoni tylko do klientów z tej listy");
    expect(t).toContain("Obsługa sklepu decyduje");
  });
});

test.describe("SEO w surowym HTML (boty bez JS)", () => {
  for (const [path, canonical, alt] of [
    ["/", "https://ml-devworks.com", "https://ml-devworks.com/en"],
    ["/en/contact", "https://ml-devworks.com/en/contact", "https://ml-devworks.com/kontakt"],
    ["/realizacje/panel-terminow-szkolen-bhp", "https://ml-devworks.com/realizacje/panel-terminow-szkolen-bhp", "https://ml-devworks.com/en/case-studies/health-and-safety-training-deadline-panel"],
    ["/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac", "https://ml-devworks.com/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac", "https://ml-devworks.com/en/blog/business-system-integration-api-crm-erp-how-to-start"],
  ] as const) {
    test(`canonical, hreflang i opis w <head>: ${path}`, async ({ request }) => {
      const html = await text(request, path);
      const head = html.split("</head>")[0];
      expect(head).toContain(`<link rel="canonical" href="${canonical}"/>`);
      expect(head).toMatch(/<meta name="description" content="[^"]{50,160}"\/>/);
      expect(head).toContain(`href="${alt}"`);
      expect(head).toMatch(/<title>[^<]{10,70}<\/title>/);
    });
  }
  test("hero i przykład dostępne bez JS (nie aria-hidden)", async ({ request }) => {
    const html = await text(request, "/");
    expect(html).toContain("Przykłady automatyzacji");
    expect(html).not.toMatch(/aria-hidden="true"[^>]*>\s*<div[^>]*>\s*<p[^>]*>\s*<span[^>]*>Przykład/);
  });
  test("robots.txt: /api/ wyłączone także dla robotów AI", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    // Grupy oddzielone pustą linią; jedna grupa może mieć kilka linii User-Agent.
    const groups = robots.split(/\n\s*\n/);
    const ai = groups.find((g) => /GPTBot/.test(g))!;
    expect(ai).toMatch(/Disallow: \/api\//);
    expect(ai).toMatch(/OAI-SearchBot/);
    const star = groups.find((g) => /User-Agent: \*/i.test(g))!;
    expect(star).toMatch(/Disallow: \/api\//);
  });
  test("sitemap: lastmod strony głównej z daty zmian treści, nie z builda", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const home = xml.split("</url>")[0];
    expect(home).toContain("<lastmod>2026-12-20");
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(urls.some((u) => u.includes("automatyzacja-raportow-excel"))).toBe(false); // szkic poza routingiem
  });
});
