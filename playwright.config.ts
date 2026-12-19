import { defineConfig } from "@playwright/test";

/**
 * Testy na lokalnym buildzie produkcyjnym (bez prawdziwych wysyłek: API formularza jest podmieniane w testach).
 * Uruchomienie:
 *   npm run build && npx next start -p 3100   (w osobnym terminalu)
 *   npm test
 * Używa zainstalowanego w systemie Chrome (channel: "chrome") — bez pobierania przeglądarek Playwrighta.
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3100",
    channel: "chrome",
    headless: true,
    trace: "off",
  },
});
