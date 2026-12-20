/**
 * Daty ostatniej ISTOTNEJ zmiany treści stron bez własnej daty w danych (do <lastmod> w sitemap.xml).
 * Aktualizuj ręcznie przy zmianie treści strony (nie przy każdym buildzie, nie przy poprawkach kodu bez zmian w treści).
 * Wpisy, rozwiązania branżowe i case studies mają własne daty w lib/blog.ts, lib/solutions.ts, lib/case-studies.ts.
 *
 * 2026-12-20: publikacja zmian z audytu (gałąź audyt-p0-p1).
 */
export const CONTENT_DATES = {
  home: "2026-12-20",
  services: "2026-12-20",
  local: "2026-12-20",
  contact: "2026-12-20",
  pricing: "2026-12-20",
  about: "2026-12-20",
} as const;

/** Strony usług (lib/services): zmiana faktów w nagłówku (zasada propozycji/prototypu) 2026-12-20. */
export const SERVICE_DATES: Record<string, string> = {
  default: "2026-12-20",
};
