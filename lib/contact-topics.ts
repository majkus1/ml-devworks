/**
 * Tematy, które można wstępnie wybrać w formularzu z linku (?temat=… albo ?topic=…).
 * Tylko identyfikatory z tej listy — nigdy treść wiadomości ani e-mail w adresie.
 */
export const CONTACT_TOPICS = {
  zapytania: { pl: "Zapytania i wyceny", en: "Enquiries and quotes", service: "quote_requests" },
  raporty: { pl: "Raporty i integracje", en: "Reports and integrations", service: "reports_integrations" },
  terminy: { pl: "Dokumenty i terminy", en: "Documents and deadlines", service: "deadline_reminders" },
  ewidencja: { pl: "Ewidencja czasu pracy", en: "Time tracking", service: "time_tracking" },
  aplikacja: { pl: "Aplikacja lub panel", en: "App or portal", service: "apps" },
} as const;

export type ContactTopic = keyof typeof CONTACT_TOPICS;

export function isContactTopic(value: unknown): value is ContactTopic {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CONTACT_TOPICS, value);
}

/** Temat z parametrów adresu (temat lub topic). Nieznane wartości są ignorowane. */
export function topicFromSearch(search: string): ContactTopic | null {
  const params = new URLSearchParams(search);
  const value = params.get("temat") ?? params.get("topic");
  return isContactTopic(value) ? value : null;
}

/** Link do formularza z wybranym tematem: na tej samej stronie albo na /kontakt. */
export function contactHrefWithTopic(topic: ContactTopic, lang: "pl" | "en", onPage = false) {
  const query = lang === "pl" ? `?temat=${topic}` : `?topic=${topic}`;
  const base = onPage ? "" : lang === "pl" ? "/kontakt" : "/en/contact";
  return `${base}${query}#contact`;
}

/** Zdarzenie: link z tematem kliknięty na stronie, na której jest formularz. */
export const TOPIC_EVENT = "mld:contact-topic";
