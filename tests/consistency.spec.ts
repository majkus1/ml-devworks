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

test("meta opisy bez bezwarunkowej obietnicy darmowego prototypu (wszystkie strony z mapy)", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>https:\/\/ml-devworks\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  const bad: string[] = [];
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    if (/prototyp w 2–5 dni gratis|prototyp gratis|Prototyp w 2–5 dni, gratis|free working prototype|Free prototype in 2–5 days|prototyp za darmo/i.test(desc)) bad.push(`${path}: ${desc}`);
  }
  expect(bad).toEqual([]);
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

test.describe("nowe strony: cennik, integracja, o mnie", () => {
  test("cennik PL/EN: ceny zgodne z usługami, dane strukturalne", async ({ request }) => {
    const pl = await text(request, "/cennik");
    const t = visible(pl);
    for (const price of ["od 2 500 zł netto", "zwykle 6 000–12 000 zł netto", "zwykle 8 000–18 000 zł netto", "od 12 000 zł netto", "od 3 500 zł netto", "od 1 500 zł netto"]) expect(t).toContain(price);
    expect(pl).toContain('"@type":"OfferCatalog"');
    expect(pl).toContain('"@type":"FAQPage"');
    const en = visible(await text(request, "/en/pricing"));
    expect(en).toContain("usually PLN 8,000–18,000 net");
  });
  test("integracja systemów: ta sama cena co w cenniku", async ({ request }) => {
    const t = visible(await text(request, "/uslugi/integracja-systemow"));
    expect(t).toContain("od 2 500 zł netto");
    expect(t).toContain("8 000–18 000 zł netto");
    expect(visible(await text(request, "/en/services/system-integration"))).toContain("PLN 8,000–18,000 net");
  });
  test("o mnie: ProfilePage z osobą", async ({ request }) => {
    const html = await text(request, "/o-mnie");
    expect(html).toContain('"@type":"ProfilePage"');
    expect(html).toContain('"mainEntity":{"@id":"https://ml-devworks.com/#person"}');
    expect(visible(html)).toContain("Michał Lipka");
    expect((await request.get("/en/about")).status()).toBe(200);
  });
  test("llms.txt: cennik, zasada oferty i nowe strony", async ({ request }) => {
    const llms = await (await request.get("/llms.txt")).text();
    expect(llms).toContain("https://ml-devworks.com/en/pricing");
    expect(llms).toContain("Integrating several systems: usually PLN 8,000–18,000 net");
    expect(llms).toContain("Within 2–5 days of receiving your description");
  });
});

test.describe("wydajność i struktura po podziale layoutów", () => {
  test("preload czcionek wskazuje istniejące pliki, które są w CSS", async ({ request }) => {
    const html = await text(request, "/");
    const head = html.split("</head>")[0];
    const fonts = [...head.matchAll(/<link rel="preload" href="([^"]+\.woff2)" as="font"/g)].map((m) => m[1]);
    expect(fonts.length).toBeGreaterThanOrEqual(2);
    const cssHref = head.match(/href="(\/_next\/static\/css\/[^"]+\.css)"/)?.[1];
    const css = await (await request.get(cssHref!)).text();
    for (const f of fonts) {
      expect((await request.get(f)).status(), f).toBe(200);
      expect(css, f).toContain(f);
    }
  });
  test("lang dokumentu: PL i EN, a nieznany adres to 404", async ({ request }) => {
    expect(await text(request, "/cennik")).toContain('<html lang="pl"');
    expect(await text(request, "/en/pricing")).toContain('<html lang="en"');
    const missing = await request.get("/to-nie-istnieje-123");
    expect(missing.status()).toBe(404);
    expect(await missing.text()).toContain('content="noindex');
  });
  test("raporty Excel i wpis o KSeF: ceny z cennika", async ({ request }) => {
    const excel = visible(await text(request, "/uslugi/automatyzacja-raportow-excel"));
    expect(excel).toContain("od 2 500 zł netto");
    expect(excel).toContain("8 000–18 000 zł netto");
    const ksef = visible(await text(request, "/blog/ksef-w-malej-firmie-jak-zautomatyzowac-faktury"));
    expect(ksef).toContain("od 2 500 zł netto");
    expect(ksef).toContain("ksef.podatki.gov.pl");
    expect(visible(await text(request, "/cennik"))).toContain("Automatyzacja raportu Excel");
    expect((await request.get("/en/blog/ksef-for-small-businesses-how-to-automate-invoices")).status()).toBe(200);
    expect((await request.get("/en/services/excel-report-automation")).status()).toBe(200);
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
    expect(urls.some((u) => u.endsWith("/uslugi/automatyzacja-raportow-excel"))).toBe(true); // opublikowana 20.12.2026
  });
});
