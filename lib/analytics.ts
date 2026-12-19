/**
 * Zdarzenia analityczne do Google Tag Managera (dataLayer).
 * GTM ładuje się z opóźnieniem (lazyOnload), dlatego tworzymy dataLayer, jeśli jeszcze go nie ma —
 * zdarzenia z pierwszych sekund nie giną, GTM odczyta je po starcie. Zgoda: Consent Mode v2 (app/layout.tsx,
 * CookieBanner) — bez zgody GA4 dostaje tylko pingi bez ciasteczek.
 *
 * PRYWATNOŚĆ: do zdarzeń trafiają wyłącznie parametry z listy ALLOWED_PARAMS i wyłącznie wartości ze stałych list
 * (bez e-maili, treści formularzy, historii czatu, dowolnego tekstu i parametrów URL). Wszystko inne jest odrzucane.
 *
 * Zdarzenia:
 * - cta_click        kliknięcie wejścia do formularza (placement = sekcja)
 * - case_open        wejście do opisu realizacji (channel: page | gallery)
 * - form_start       pierwsza edycja formularza, raz na próbę
 * - form_error       błąd wysyłki (channel = kategoria błędu)
 * - generate_lead    potwierdzone przyjęcie przez backend (channel: form | assistant)
 * - assistant_start  pierwsza wiadomość do asystenta, bez treści
 * - contact_click    telefon lub e-mail (channel: phone | email) — to nie jest wygrane zlecenie
 * - booking          rezerwacja rozmowy
 * - roi_calculator_used
 */

export const ALLOWED_PARAMS = ["page_type", "locale", "service", "placement", "channel"] as const;
type Param = (typeof ALLOWED_PARAMS)[number];
export type TrackParams = Partial<Record<Param, string>>;

/** Wartości: krótkie identyfikatory [a-z0-9_-], nic, co mogłoby być wpisanym tekstem albo adresem. */
const SAFE_VALUE = /^[a-z0-9_-]{1,40}$/;

export function sanitizeParams(params: Record<string, unknown>): TrackParams {
  const out: TrackParams = {};
  for (const key of ALLOWED_PARAMS) {
    const value = params[key];
    if (typeof value === "string" && SAFE_VALUE.test(value)) out[key] = value;
  }
  return out;
}

/** Typ strony z samej ścieżki (bez parametrów i kotwicy). */
export function pageType(pathname: string): string {
  const p = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  if (p === "/") return "home";
  if (p.startsWith("/kontakt") || p.startsWith("/contact")) return "contact";
  if (p.startsWith("/realizacje") || p.startsWith("/case-studies")) return "case_study";
  if (p.startsWith("/blog")) return "blog";
  if (p.startsWith("/uslugi") || p.startsWith("/services")) return "service";
  if (p.startsWith("/programista-krakow") || p.startsWith("/software-developer-krakow")) return "local";
  return "other";
}

export function track(event: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  const path = window.location.pathname;
  w.dataLayer.push({
    event,
    ...sanitizeParams({ page_type: pageType(path), locale: path.startsWith("/en") ? "en" : "pl", ...params }),
  });
}
