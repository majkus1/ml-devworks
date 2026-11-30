/**
 * Zdarzenia analityczne do Google Tag Managera (dataLayer).
 * GTM ładuje się z opóźnieniem (lazyOnload), dlatego tworzymy dataLayer, jeśli jeszcze go nie ma —
 * zdarzenia z pierwszych sekund nie giną, GTM odczyta je po starcie.
 *
 * Kontakty klientów: generate_lead (formularz), contact_click (telefon / e-mail), booking (rezerwacja rozmowy).
 */
export function track(event: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...payload });
}
