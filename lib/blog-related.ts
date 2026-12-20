import { caseStudies, type CaseStudy } from "@/lib/case-studies";

/**
 * Case study pokazywane na końcu wpisu (obok powiązanej usługi): dowód, że opisany temat działa u klienta.
 * Klucz: polski slug wpisu. Wpisy bez wpisu dostają Planopię.
 */
const CASE_BY_POST: Record<string, CaseStudy["id"] | null> = {
  "panel-zapisow-dla-szkoly-jezykowej-studium-przypadku": null,
  "ksef-w-malej-firmie-jak-zautomatyzowac-faktury": null,
  "program-do-zarzadzania-firma-budowlana-funkcje-ksef-koszt": "planopia",
  "aplikacje-mobilne-dla-firm-przyklady-zastosowan-i-ceny": "planopia",
  "aplikacje-mobilne-dla-firm-na-zamowienie-koszt-czas-natywna-czy-cross-platform": "planopia",
  "kompleksowe-uslugi-programistyczne-dla-firm-jak-dobrac-rozwiazanie-do-branzy": "planopia",
  "kiedy-firmie-oplaca-sie-automatyzacja-procesow-z-ai": "bhp-deadlines",
  "ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi": "bhp-deadlines",
  "wdrozenie-ai-w-firmie-krok-po-kroku-plan-koszt-czas": "bhp-deadlines",
  "co-mozna-zautomatyzowac-w-firmie-z-ai-przyklady-procesow": "bhp-deadlines",
  "agencja-automatyzacji-ai-czy-programista-jak-wybrac-wykonawce": "bhp-deadlines",
  "automatyzacja-obslugi-zgloszen-i-klienta-z-ai-helpdesk-contact-center": "bhp-deadlines",
  "agenci-ai-w-obsludze-klienta-kiedy-sie-oplacaja": "bhp-deadlines",
  "integracja-systemow-w-firmie-api-crm-erp-jak-zaczac": "bhp-deadlines",
  "ile-kosztuje-automatyzacja-procesu-sprzedazowego": "bhp-deadlines",
  "system-rezerwacji-dla-firmy-uslugowej-funkcje-integracje-platnosci-wdrozenie": "bhp-deadlines",
  "system-rezerwacji-online-dla-salonu-kosmetycznego-co-wybrac-i-ile-to-trwa": "bhp-deadlines",
  "strona-internetowa-dla-firmy-jak-wybrac-wykonawce": "agmar",
  "social-media-czy-wlasna-strona-firmowa-co-bardziej-sie-oplaca": "agmar",
  "czy-ai-wystarczy-do-stworzenia-strony-lub-aplikacji": "sweetsteviam",
};

export function relatedCaseStudy(postSlugPl: string): CaseStudy | undefined {
  const id = postSlugPl in CASE_BY_POST ? CASE_BY_POST[postSlugPl] : "planopia";
  return id ? caseStudies.find((item) => item.id === id) : undefined;
}
