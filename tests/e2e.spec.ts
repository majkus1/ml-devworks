import { expect, test, type Page } from "@playwright/test";

/**
 * Przeglądarka: szerokości 360/390/768/1440, PL/EN, kotwice i powrót, klawiatura, formularz (atrapa API),
 * zgoda na analitykę, brak danych formularza w dataLayer, brak zasłaniania przez czat i baner cookies.
 */

const WIDTHS = [360, 390, 768, 1440];
const PAGES = ["/", "/en", "/kontakt", "/en/contact", "/realizacje/panel-terminow-szkolen-bhp", "/uslugi/automatyzacja-zapytan-ofertowych", "/en/services/quote-request-automation", "/programista-krakow", "/cennik", "/en/pricing", "/uslugi/integracja-systemow", "/o-mnie", "/uslugi/automatyzacja-raportow-excel", "/blog/ksef-w-malej-firmie-jak-zautomatyzowac-faktury"];

async function setConsent(page: Page, analytics: boolean | null) {
  await page.addInitScript((value) => {
    try {
      if (value === null) localStorage.removeItem("cookie-consent");
      else localStorage.setItem("cookie-consent", JSON.stringify({ analytics: value }));
    } catch {}
  }, analytics);
}

async function dataLayerEvents(page: Page) {
  return page.evaluate(() =>
    ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []).filter(
      (e): e is Record<string, unknown> => !!e && typeof e === "object" && !Array.isArray(e) && "event" in (e as object) && !String((e as { event: string }).event).startsWith("gtm"),
    ),
  );
}

test.describe("brak przewijania w bok", () => {
  for (const width of WIDTHS) {
    for (const path of PAGES) {
      test(`${width}px ${path}`, async ({ page }) => {
        await setConsent(page, false);
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

test.describe("droga do formularza", () => {
  test("hero → #contact: adres w pasku, przewinięcie i powrót", async ({ page }) => {
    await setConsent(page, false);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("link", { name: "Opisz proces do wyceny" }).first().click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
  });

  test("z innej sekcji (#client-reviews) adres zmienia się na #contact", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/#client-reviews");
    await page.waitForTimeout(1500);
    await page.getByRole("link", { name: "Opisz proces do wyceny" }).first().click();
    await expect(page).toHaveURL(/#contact$/);
  });

  test("Enter na przycisku hero przenosi fokus do formularza", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/");
    // Przed hydratacją działa zwykły skok do kotwicy (bez fokusu) — czekamy, aż nawigacja przejmie kliknięcia.
    await page.waitForFunction(() => (window as unknown as { __mldNavReady?: boolean }).__mldNavReady === true);
    await page.getByRole("link", { name: "Opisz proces do wyceny" }).first().focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contact")).toBeFocused();
  });

  test("przycisk w menu na podstronie prowadzi do /kontakt#contact i przewija do formularza", async ({ page }) => {
    await setConsent(page, false);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/uslugi/automatyzacja-i-ai");
    await page.locator("nav[role=navigation]").getByRole("link", { name: "Opisz proces" }).click();
    await expect(page).toHaveURL(/\/kontakt#contact$/);
    await expect(page.locator("#contact form")).toBeInViewport({ timeout: 8000 });
  });

  test("karta z tematem: etykieta w formularzu, usuwalna, bez nadpisania treści", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/");
    await page.locator("#description").fill("Mój opis");
    await page.getByRole("link", { name: "Potrzebuję podobnego rozwiązania" }).click();
    await expect(page).toHaveURL(/\?temat=terminy#contact$/);
    await expect(page.locator("#contact form").getByText("Dokumenty i terminy", { exact: true })).toBeVisible();
    await expect(page.locator("#description")).toHaveValue("Mój opis");
    await page.getByRole("button", { name: /Usuń temat/ }).click();
    await expect(page).not.toHaveURL(/temat=/);
  });

  test("temat z innej strony: /programista-krakow → /kontakt?temat=terminy#contact", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/programista-krakow");
    await page.getByRole("link", { name: "Potrzebuję podobnego rozwiązania" }).click();
    await expect(page).toHaveURL(/\/kontakt\?temat=terminy#contact$/);
    await expect(page.locator("#contact form").getByText("Dokumenty i terminy", { exact: true })).toBeVisible();
    await expect(page.locator("#contact form")).toBeInViewport({ timeout: 8000 });
  });

  test("menu na telefonie otwiera się i zamyka", async ({ page }) => {
    await setConsent(page, false);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-menu", "open");
    await page.getByRole("button", { name: "Zamknij menu" }).click();
    await expect(page.locator("html")).not.toHaveAttribute("data-menu", "open");
  });
});

test.describe("formularz kontaktowy (atrapa API, bez wysyłki)", () => {
  for (const analytics of [false, true]) {
    test(`walidacja, 500, 429, sukces, podwójne kliknięcie — analityka ${analytics ? "zaakceptowana" : "odrzucona"}`, async ({ page }) => {
      await setConsent(page, analytics);
      let calls = 0;
      const statuses = [500, 429, 200];
      await page.route("**/api/contact", async (route) => {
        calls++;
        const status = statuses.shift() ?? 200;
        await new Promise((r) => setTimeout(r, 400));
        await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(status === 200 ? { message: "ok" } : { error: "x" }) });
      });
      await page.goto("/kontakt#contact");
      const form = page.locator("#contact form");
      const submit = form.getByRole("button", { name: "Wyślij opis procesu" });

      // Pusty: błędy dopiero po próbie wysłania, bez żądania.
      await expect(form.locator("#email-error")).toHaveCount(0);
      await submit.click();
      await expect(form.locator("#email-error")).toBeVisible();
      await expect(form.locator("#description-error")).toBeVisible();
      await expect(form.locator("#email")).toBeFocused();
      expect(calls).toBe(0);

      // Błędny e-mail.
      await form.locator("#email").fill("jan@firma");
      await form.locator("#description").fill("Codziennie przenosimy 30 zamówień z e-maili do Excela. Sekret-123");
      await submit.click();
      await expect(form.locator("#email-error")).toContainText("Sprawdź adres e-mail");
      expect(calls).toBe(0);

      // 500: treść zostaje.
      await form.locator("#email").fill("jan@firma.pl");
      await submit.click();
      await expect(form.getByRole("alert")).toContainText("Twój opis został w formularzu");
      await expect(form.locator("#description")).toHaveValue(/30 zamówień/);

      // 429.
      await submit.click();
      await expect(form.getByRole("alert")).toContainText("Za dużo prób");

      // Sukces + podwójne kliknięcie = jedno żądanie.
      const before = calls;
      await submit.dblclick();
      await expect(form.getByRole("status")).toContainText("opis dotarł");
      expect(calls - before).toBe(1);

      // Analityka: bez e-maila, opisu i dowolnego tekstu; tylko dozwolone klucze.
      const events = await dataLayerEvents(page);
      const names = events.map((e) => e.event);
      expect(names).toContain("form_start");
      expect(names).toContain("form_error");
      expect(names.filter((n) => n === "generate_lead")).toHaveLength(1);
      const serialized = JSON.stringify(events);
      expect(serialized).not.toContain("jan@firma");
      expect(serialized).not.toContain("zamówień");
      expect(serialized).not.toContain("Sekret");
      for (const e of events.filter((x) => ["form_start", "form_error", "generate_lead", "cta_click"].includes(String(x.event)))) {
        // gtm.* dopisuje sam Google Tag Manager (identyfikator zdarzenia), to nie są dane ze strony.
        for (const key of Object.keys(e).filter((k) => !k.startsWith("gtm."))) expect(["event", "page_type", "locale", "service", "placement", "channel"]).toContain(key);
      }
    });
  }

  test("czat i baner cookies nie zasłaniają przycisku wysyłki (telefon)", async ({ page }) => {
    await setConsent(page, null); // baner widoczny
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/kontakt");
    const decline = page.getByRole("button", { name: "Odrzuć" });
    await expect(decline).toBeVisible();
    await decline.click();
    const submit = page.locator("#contact form button[type=submit]");
    await submit.scrollIntoViewIfNeeded();
    const covered = await submit.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !(hit && (hit === el || el.contains(hit)));
    });
    expect(covered).toBe(false);
  });
});

test.describe("wersja angielska", () => {
  test("EN: hero, przykład i formularz po angielsku", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("AI automation for companies");
    await expect(page.locator("#hero-example-title")).toHaveText("Automation examples");
    // Zakładki: klik i strzałki przełączają przykład.
    await page.getByRole("tab", { name: "Report" }).click();
    await expect(page.getByText("Builds the weekly report in Excel")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Invoice" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Reads the supplier, amount, and due date")).toBeVisible();
    await expect(page.locator("#contact form").getByRole("button", { name: "Send process description" })).toBeVisible();
    await page.getByRole("link", { name: "Try the ready-made Planopia" }).isVisible();
  });
});

test.describe("przykłady w hero", () => {
  test("scena zatrzymuje się na decyzji człowieka, kliknięcie pokazuje skutek i prowadzi dalej", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/");
    const panel = page.locator("#hero-panel-zapytanie");
    const approve = panel.getByRole("button", { name: "Zatwierdź i wyślij" });
    await expect(approve).toBeDisabled();
    await expect(approve).toBeEnabled({ timeout: 15000 });
    await approve.click();
    await expect(panel.getByRole("status")).toContainText("Wysłane");
    await panel.getByRole("button", { name: "Dalej: raport" }).click();
    await expect(page.getByRole("tab", { name: "Raport" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: "Raport" })).toBeFocused();
  });
  test("„Pomiń” od razu pokazuje moment decyzji, a w integracji są dwie różne decyzje", async ({ page }) => {
    await setConsent(page, false);
    await page.goto("/");
    await page.getByRole("tab", { name: "Integracja" }).click();
    const panel = page.locator("#hero-panel-integracja");
    await panel.getByRole("button", { name: "Pomiń" }).click();
    await panel.getByRole("button", { name: "Zapytaj klienta" }).click();
    await expect(panel.getByRole("status")).toContainText("czeka na odpowiedź");
  });
  test("ograniczony ruch: gotowy wynik bez animacji", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await setConsent(page, false);
    await page.goto("/");
    await expect(page.locator("#hero-panel-zapytanie").getByRole("button", { name: "Zatwierdź i wyślij" })).toBeEnabled({ timeout: 3000 });
    await expect(page.locator(".hd-chip")).toHaveCount(0);
  });
  test("baner cookies nie zasłania głównego przycisku ani decyzji (1440×820)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 820 });
    await page.goto("/");
    const banner = page.getByRole("button", { name: "Akceptuj" });
    await expect(banner).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(500);
    const top = await banner.evaluate((e) => e.closest(".fixed")!.firstElementChild!.getBoundingClientRect().top);
    for (const target of [page.locator('[data-cta="hero"]'), page.locator("#hero-panel-zapytanie .hd-action").first()]) {
      const box = (await target.boundingBox())!;
      expect(box.y + box.height).toBeLessThan(top);
    }
  });
});
