# Audyt 19.12.2026 — raport wdrożenia P0 i P1

Gałąź: `audyt-p0-p1` (lokalnie, **nie wypchnięta, nie opublikowana**). Źródło zaleceń: `ML-DevWorks-audyt-i-brief-Claude.md` (pulpit).

## 1. Najważniejsze odkrycie techniczne (spoza listy audytu)

Wszystkie 86 stron wysyłały `title`, `description`, `canonical` i `hreflang` **w `<body>` zamiast w `<head>`** (także dla Googlebota i GPTBota).
Przyczyna: główny layout czyta nagłówki żądania (`headers()`), więc każda strona renderuje się dynamicznie, a Next.js 15 strumieniuje wtedy metadane
poza `<head>` dla wszystkich klientów spoza wąskiej listy botów. Google po wyrenderowaniu JS widzi je w `<head>`, ale roboty bez JS
(GPTBot, ClaudeBot, PerplexityBot, narzędzia SEO) nie. Poprawka: `htmlLimitedBots: /.*/` w `next.config.ts`.
Wynik: metadane w surowym `<head>` na **86/86** stronach (przed: **0/86**).

## 2. Co zrobiono (P0)

| Zalecenie | Zmiana | Pliki |
|---|---|---|
| Hero: krótszy tekst, decyzja człowieka w przykładzie | H1 „Automatyzacje AI dla firm. Mniej przepisywania, szybsza obsługa zapytań.”, lead z audytu, CTA „Opisz proces do wyceny” + „Zapytaj asystenta AI”, jedna linia z ceną zamiast powtórzonej listy faktów. Przykład „obsługi zapytania”: 40 szt. z montażem → CRM → wykryty brak miejsca montażu → pytanie do klienta → handlowiec zatwierdza. Link do zakresu i cen. | `components/Hero.tsx`, `components/HeroWorkflow.tsx` |
| Dostępność przykładu | Usunięte `aria-hidden` z całej karty (teraz `<figure>` z listą kroków), ozdobne łączniki nadal ukryte, `motion-reduce` dla animacji. | `components/HeroWorkflow.tsx` |
| Jedna uczciwa zasada prototypu | `lib/offer.ts`: „W ciągu 2–5 dni od otrzymania opisu wracam z propozycją rozwiązania. Jeśli da się ją pokazać na prostym przykładzie, przygotowuję bezpłatny prototyp.” Zastosowane w hero, menu, stopce, pasku faktów, CTA podstron, cenniku, procesie, FAQ, formularzu, asystencie AI (treść + prompt + baza wiedzy), llms.txt, meta opisach, stronach usług i dużych systemów (budowlanka, ewidencja na zamówienie: „propozycja i makieta”). Proste automatyzacje na przykładowych danych (zapisy, przypomnienia, faktury, zapytania) zachowują bezpłatny prototyp — to jest „prosty przykład”. | `lib/offer.ts` + ~25 plików |
| Droga do formularza | Przycisk menu „Opisz proces” → `#contact` na głównej, `/kontakt#contact` na podstronach. Kliknięcie kotwicy aktualizuje adres (`pushState`, działa „wstecz”), Enter z klawiatury przenosi fokus do sekcji, `prefers-reduced-motion` = bez animacji przewijania. Kotwice działają na każdej podstronie (wcześniej tylko na głównej: `/kontakt#contact` zostawało na górze). | `components/Navbar.tsx`, `lib/nav-scroll.ts`, `components/HashNavigationHandler.tsx` |
| Rozdzielenie cen zapytań | Przyjęcie zgłoszenia i zadanie od 2 500 zł netto vs kalkulacja z cennika, PDF, przypomnienia zwykle 6 000–12 000 zł netto — w hero (link), na ścieżce „Zapytania i wyceny”, w meta opisie, linii ceny, przykładzie i FAQ strony usługi (PL/EN). | `lib/offer.ts`, `components/HomePaths.tsx`, `lib/solutions.ts` |
| Deklaracje bez metody | Usunięte „kilka godzin → poniżej minuty”, „40–60% zgłoszeń bez człowieka”, „odpowiedź w sekundy zamiast godzin”, „godziny pracy zamienione na minuty”, „kilka godzin tygodniowo na osobę”, „z godzin do minut”, „wycena w minuty zamiast w dni” — zastąpione opisem działania albo metodą pomiaru (pilotaż na danych klienta). | `components/HeroWorkflow.tsx`, `lib/automation-examples.ts`, `lib/solutions.ts`, `lib/blog.ts`, wpis o zgłoszeniach |
| Dowód nad katalogiem i czatem | Nowa sekcja zaraz po pasku faktów: „Jak firma szkoleniowa pilnuje terminów BHP” (tekst z audytu, podgląd panelu, „Potrzebuję podobnego rozwiązania” → formularz z tematem, link do case study i do usługi przypomnień), potem Planopia z eksportem miesięcznym („Sprawdź gotową Planopię” / „Porozmawiaj o własnym systemie”). Czat Sportowy na końcu katalogu z etykietą „Projekt własny · W rozwoju”, Planopia oznaczona jako projekt własny. Zwykłe linki HTML „Pełny opis realizacji” obok przycisków galerii. | `components/HomeProof.tsx`, `components/Realizations.tsx`, `lib/projects.ts` |
| Kolejność strony głównej | Hero → fakty → dowód → 3 ścieżki (wejście, wynik, wyjątek u człowieka, cena, link; id `automatyzacje` zachowane) → cena → realizacje i opinie → współpraca → osoba → usługi → asystent → FAQ → formularz. Wszystkie dotychczasowe kotwice (`#automatyzacje`, `#ai-advisor`, `#pricing`, `#realizations`, `#client-reviews`, `#contact`) działają. | `app/page.tsx`, `app/en/page.tsx`, `components/HomePaths.tsx` |
| Formularz | „Co chcesz uprościć?”, podpowiedź z audytu, „Wystarczą 2–3 zdania. Pomiń dane klientów, hasła i informacje poufne.”, „Wyślij opis procesu”. Temat z karty (`?temat=` / `?topic=`, tylko lista dozwolonych identyfikatorów) jako usuwalna etykieta, bez nadpisywania treści; nigdy e-mail ani opis w adresie. Błędy pól dopiero po próbie wysłania, `aria-invalid`, fokus na pierwszym błędnym polu, osobne komunikaty 400/429/500/brak sieci, treść zostaje przy błędzie, blokada podwójnego wysłania (ref + `disabled`). Budżet nadal opcjonalny. Serwer przyjmuje tylko temat z listy i dopisuje go do maila. | `components/Contact.tsx`, `lib/contact-topics.ts`, `app/api/contact/route.ts` |
| Strona kontaktu | Tytuł „Kontakt i wycena automatyzacji \| ML DevWorks” (EN „Contact and Automation Quotes”), na górze dwa osobne wejścia: formularz i rozmowa z asystentem; formularz przed asystentem i wskazówkami. | `app/kontakt/page.tsx`, `app/en/contact/page.tsx`, `components/pages/ContactPageContent.tsx` |
| Opis wysyłki transkryptu | Przed wysłaniem rozmowy: „Do Michała trafi cała ta rozmowa (transkrypt), krótkie podsumowanie przygotowane przez AI i dane z tego formularza”; informacja, że odpowiedzi generuje model AI (OpenAI API); ostrzeżenie, by nie wpisywać haseł i danych klientów. | `components/ai-assistant/content.ts` |

## 3. Co zrobiono (P1)

- **Terminy:** aplikacja/panel 2–8 tygodni w cenniku i procesie (wcześniej proces mówił 3–8); aplikacja mobilna 3–8 tygodni jako osobny zakres. `lib/offer.ts` → `TIMELINES`.
- **Opinie:** „5,0 (3 opinie)” zamiast „5.0 ( 3 opinii )”; odmiana 1/2–4/5+/12–14/22–24 w `lib/plural.ts` (pasek faktów i sekcja opinii). Link do źródła opinii widoczny także, gdy usługa opinii nie odpowiada.
- **Długość strony głównej:** usunięta lista 6 przykładów (zastąpiona 3 ścieżkami z linkiem do pełnych 12 na stronie usługi) powtórzona lista faktów w hero, cena powtórzona w pasku faktów i sekcja asystenta AI (dublowała pływające okno; zostaje na /kontakt). Wysokości — sekcja 5.
- **Mapa SEO:**
  - `/uslugi/automatyzacja-i-ai`: karty przykładów linkują do właściwych usług; kalkulator ma rozwijany opis metody i założeń, rozróżnienie wartości czasu i gotówki.
  - `/uslugi/automatyzacja-zapytan-ofertowych`: różnice zakresu, przykład braku danych, przycisk do wyceny.
  - `/uslugi/system-przypomnien-o-terminach` ↔ case study BHP (link w obie strony).
  - `/uslugi/automatyzacja-faktur-ksef`: FAQ „Czy to doradztwo podatkowe?” z oficjalnym źródłem (ksef.podatki.gov.pl); terminy KSeF we wpisie budowlanym z harmonogramem MF i zastrzeżeniem.
  - Wpis o integracji: przykład decyzji API czy wymiana plików, wyjątki do sprawdzenia przez człowieka, CTA do płatnej usługi z ceną.
  - Wpis o ROI: rozróżnienie wartości uwolnionego czasu i oszczędności gotówki, CTA do formularza, kotwica do kalkulatora.
  - `/programista-krakow`: lokalny przykład BHP z Krakowa (klient anonimowy) z linkami.
- **Nowa strona „Automatyzacja raportów Excel”:** szkic w `drafts/automatyzacja-raportow-excel/` (poza `app/`, więc poza routingiem, mapą i linkami) z przykładem na fikcyjnych danych jako tabele HTML. Ceny i czas oznaczone „DO POTWIERDZENIA”. Publikacja wg instrukcji w nagłówku pliku.
- **Technika:** `robots.txt` — grupa robotów AI powtarza `Disallow: /api/` (osobna grupa zastępuje „*”), dodany jawnie `OAI-SearchBot`; decyzja o dostępie bez zmian. `sitemap.xml` — `lastmod` z dat istotnych zmian treści (`lib/content-dates.ts`), a nie stała 2026-09-06; daty rozwiązań i zmienionych wpisów zaktualizowane.
- **GEO:** blok „W skrócie” na 6 stronach branżowych PL/EN (komu pomaga, co dostajesz, cena i od czego zależy, gdzie decyduje człowiek). JSON-LD: jedna tożsamość firmy `#organization` (Organization + ProfessionalService) zamiast dwóch węzłów; osoba `#person` `worksFor` firma; dostawca usług, wydawca wpisów i case studies wskazują to samo `@id`. Bez ocen i gwiazdek.
- **Analityka:** `lib/analytics.ts` przepuszcza tylko `page_type, locale, service, placement, channel` z wartościami `[a-z0-9_-]`. Nowe zdarzenia: `cta_click` (atrybut `data-cta`), `case_open` (strona / galeria), `form_start`, `form_error` (kategoria), `assistant_start`, `generate_lead` (formularz po odpowiedzi 200 + przekazanie rozmowy po potwierdzeniu backendu), `contact_click` (phone/email osobno). Usunięte parametry `path`, `user_messages`, `has_budget`, `form`, `method` → `channel`.

## 4. Testy

Nowe: Playwright (`npm test`, system Chrome, bez pobierania przeglądarek). **79/79 zaliczonych** (dwa pełne przebiegi z rzędu).

- `tests/unit.spec.ts` — odmiana dla 0, 1, 2, 3, 5, 12, 13, 22, 25, 112; format oceny; filtr parametrów analityki (odrzuca e-mail, opis, dowolny tekst); temat z adresu; regresja konsultacji.
- `tests/consistency.spec.ts` — brak bezwarunkowej obietnicy prototypu na 9 kluczowych stronach; ceny zapytań PL/EN w dwóch miejscach; termin aplikacji w cenniku i procesie; brak niezmierzonej oszczędności; canonical/hreflang/opis/title w surowym `<head>` (UA GPTBot); robots; sitemap (data, szkic poza mapą).
- `tests/e2e.spec.ts` — brak przewijania w bok: 360/390/768/1440 × 8 stron PL/EN (32 testy); hero → `#contact` + adres + „wstecz”; zmiana z `#client-reviews`; Enter → fokus; menu → `/kontakt#contact`; temat z karty na tej samej stronie i z innej strony (`/programista-krakow` → `/kontakt?temat=terminy#contact`) (etykieta, usuwanie, treść nie nadpisana); menu mobilne; formularz z atrapą API: pusty, błędny e-mail, 500, 429, sukces, podwójne kliknięcie (1 żądanie) — z odrzuconą i zaakceptowaną analityką, bez danych formularza w `dataLayer`; baner cookies i czat nie zasłaniają przycisku wysyłki; EN.

Lint: 0 ostrzeżeń. TypeScript: 0 błędów. Build: OK.

## 5. Przed i po

### Lighthouse (lokalny build produkcyjny, mediany z 3 przebiegów; `reports/lighthouse-*.json`)

| Strona | Urządzenie | Wydajność | Dostępność | SEO | LCP (s) | TBT (ms) | CLS |
|---|---|---|---|---|---|---|---|
| / | telefon | 74 → 86 | 100 → 100 | 92 → 100 | 3,29 → 3,36 | 631 → 241 | 0 → 0,002 |
| / | komputer | 99 → 100 | 100 → 100 | 92 → 100 | 0,82 → 0,77 | 32 → 1 | 0 → 0,001 |
| /uslugi/automatyzacja-i-ai | telefon | 73 → 85 | 100 → 100 | 92 → 100 | 3,24 → 3,50 | 706 → 213 | 0 → 0,001 |
| /uslugi/automatyzacja-i-ai | komputer | 99 → 100 | 100 → 100 | 92 → 100 | 0,79 → 0,75 | 27 → 0 | 0 → 0 |
| /kontakt | telefon | 73 → 86 | 96 → 100 | 92 → 100 | 3,40 → 3,29 | 681 → 179 | 0 → 0 |
| /kontakt | komputer | 100 → 100 | 96 → 100 | 92 → 100 | 0,78 → 0,69 | 19 → 0 | 0,002 → 0,001 |
| /realizacje/panel-terminow-szkolen-bhp | telefon | 75 → 84 | 96 → 100 | 92 → 100 | 3,42 → 3,35 | 655 → 255 | 0 → 0 |
| /realizacje/panel-terminow-szkolen-bhp | komputer | 100 → 100 | 96 → 100 | 92 → 100 | 0,74 → 0,70 | 33 → 9 | 0 → 0 |

Ograniczenia: Lighthouse to pomiar laboratoryjny (symulowany wolny telefon), **nie potwierdza terenowego INP** — danych terenowych (CrUX/GA4) nie było w zasięgu. SEO 92 → 100: przyczyną był brak `meta description` w surowym `<head>`. Spadek TBT o ok. 400 ms zbiegł się z wyłączeniem strumieniowania metadanych i zmianami strony; przyczyny nie izolowano osobnym pomiarem. **LCP na telefonie bez istotnej zmiany (3,2–3,5 s, cel ≤ 2,5 s)** — patrz rekomendacje. Dostępność 96 → 100: etykiety linków e-mail/telefon zgodne z widocznym tekstem, linki w tekście podkreślone, kontrast szarego tekstu w podglądach aplikacji.

### Raport adresów (`reports/seo-before.*`, `reports/seo-after.*`, 86 publicznych adresów)

| Wskaźnik | Przed | Po |
|---|---|---|
| Strony 200 / w mapie / sieroty / błędy / przekierowania | 86 / 86 / 0 / 0 / 0 | 86 / 86 / 0 / 0 / 0 |
| Canonical wskazuje sam na siebie | 86/86 | 86/86 |
| Pary PL/EN wzajemne, `lang` dokumentu zgodny | 86/86 | 86/86 |
| **Metadane w surowym `<head>`** | **0/86** | **86/86** |
| Opis > 160 znaków | 1 | 0 |
| Tytuł > 65 znaków | 2 | 2 (celowo bez zmian: strony z ruchem) |
| Niedziałające kotwice wewnętrzne | 0 | 0 |
| Błędy JSON-LD | 0 | 0 |

### Zmienione metadane (pełna lista)

| Adres | Pole | Przed | Po |
|---|---|---|---|
| / | H1 | Automatyzacje AI dla firm, które oddają zespołowi godziny pracy | Automatyzacje AI dla firm. Mniej przepisywania, szybsza obsługa zapytań. |
| / | opis | Agenci AI, aplikacje i integracje… Działający prototyp w 2–5 dni za darmo… | Automatyzuję obsługę zapytań, raporty i przepisywanie danych między systemami. Wdrożenia od 2 500 zł netto. Opisz proces i poznaj możliwy zakres prac. |
| /en | H1 / opis | …that gives your team hours back / …Free working prototype in 2–5 days… | AI automation for companies. Less retyping, faster replies to enquiries. / I automate enquiry handling, reports, and copying data between systems… |
| /kontakt | title | Kontakt ML DevWorks: e-mail, telefon, Kraków \| ML DevWorks | Kontakt i wycena automatyzacji \| ML DevWorks |
| /en/contact | title | Contact ML DevWorks: email, phone, Krakow \| ML DevWorks | Contact and Automation Quotes \| ML DevWorks |
| /kontakt, /en/contact | opis | …Odpowiedź w 2-5 dni / Reply in 2-5 days | …Propozycja w 2–5 dni / bez obietnicy terminu w EN |
| /uslugi/automatyzacja-zapytan-ofertowych (+EN) | H1, opis | …wycena w minuty zamiast w dni; …odpowiedź w minuty. Od 2 500 zł | …szybsza wycena, decyzja zostaje u handlowca; CRM od 2 500 zł, wycena z cennika 6 000–12 000 zł |
| /uslugi/aplikacja-ewidencja-czasu-pracy (+EN) | opis | …Bezpłatny prototyp i porada | …Bezpłatna porada i propozycja |
| /uslugi/aplikacja-dla-firmy-budowlanej (+EN) | opis | …Prototyp w 2–5 dni gratis | …Propozycja i makieta w 2–5 dni |
| /en/services/class-enrollment-system | opis | 163 znaki | 150 znaków |

Tytuł strony głównej bez zmian (wariant do testu w komentarzu `app/page.tsx`).

### Długość strony głównej (dokument po załadowaniu opinii)

| | Przed | Po |
|---|---|---|
| Komputer 1440 px | 11 454 px | 12 312 px (+7%) |
| Telefon 390 px | 20 125 px | 21 903 px (+9%) |

Dłuższa, bo doszedł wymagany blok dowodu (BHP + Planopia) i 3 ścieżki z ceną i wyjątkiem. Usunięte: lista 6 przykładów, sekcja asystenta (dublowała pływające okno), powtórzone fakty w hero i cena w pasku faktów, zrzut Planopii na telefonie. Pierwszy ekran: przed — przykład z „kilka godzin → poniżej minuty”, po — przykład z decyzją handlowca i linkiem do cen. Zrzuty przed/po: `reports/screens/*.jpg` (`before-*`, `after-*`; `-d` komputer 1440 px, `-m` telefon 390 px, `home-*-full` cała strona).

## 6. Ryzyka i cofnięcie

- **Ryzyka:** zmiana H1 i meta opisu strony głównej oraz tytułu `/kontakt` (zgodnie z audytem; tytuł strony głównej celowo bez zmian — wariant w komentarzu do testu). `htmlLimitedBots` wyłącza strumieniowanie samych metadanych — przy wolnym `generateMetadata` wydłużyłoby to TTFB, ale wszystkie metadane są statyczne. Nowa kolejność strony głównej może zmienić zachowanie użytkowników — oceniać po zdarzeniach, nie po kliknięciach.
- **Cofnięcie:** całość jest na gałęzi `audyt-p0-p1`; `main` bez zmian. Pojedyncze elementy: `htmlLimitedBots` (1 linia w `next.config.ts`), kolejność sekcji (`app/page.tsx`, `app/en/page.tsx`), teksty oferty (`lib/offer.ts`).

## 7. Decyzje właściciela przed publikacją

1. **2–5 dni**: od otrzymania opisu czy od uzupełnienia informacji? (obecnie: od otrzymania opisu, `lib/offer.ts`).
2. **Prawa do kodu**: zastąpiono „kod jest Twój od pierwszego dnia” zdaniem „konta i dane po Twojej stronie, prawa do kodu określa umowa” — potwierdź z umową.
3. **Utrzymanie i koszty zewnętrzne**: cennik mówi teraz o stałej opłacie za utrzymanie i kosztach API zależnych od skali (zamiast „bez abonamentu”) — potwierdź.
4. **Polityka prywatności**: nie ma jej w serwisie; nie stworzono fikcyjnej. Braki do uzupełnienia — `docs/prywatnosc-braki.md`.
5. **Adres Rynek Główny 34/15**: charakter adresu (biuro czy adres korespondencyjny) i „spotkania na miejscu” na `/programista-krakow`.
6. **Strona raportów Excel**: oferta, ceny i czas — wtedy publikacja ze szkicu.
7. **Tytuł strony głównej**: wariant „Automatyzacje AI dla firm i integracje systemów” do testu po danych z GSC.
8. **GTM/GA4**: oznaczyć nowe zdarzenia (`cta_click`, `form_start`, `form_error`, `assistant_start`, `case_open`) i zaktualizować wyzwalacze, jeśli korzystały z usuniętych parametrów (`form`, `method`, `has_budget`).

## 8. Pozostałe rekomendacje (nie wykonane w tej iteracji)

1. **LCP na telefonie 3,2–3,5 s (lab).** Ślad wskazuje koszt JS (React + framer-motion na wielu sekcjach) i czcionek. Kolejny krok: przenieść animacje sekcji na CSS, ładować `framer-motion` tylko w modalach, sprawdzić `font-display` i preload czcionki nagłówków; po publikacji ocenić dane terenowe (p75, osobno telefon/komputer).
2. **Główny layout renderuje każdą stronę dynamicznie** (`headers()` do wyboru języka). Rozdzielenie layoutów PL/EN (grupy tras) pozwoliłoby na statyczne strony i szybszy TTFB — większa zmiana, osobny PR.
3. **Polityka prywatności** — po dostarczeniu danych (`docs/prywatnosc-braki.md`) podlinkować przy formularzu, czacie, banerze i w stopce.
4. **Ograniczenie liczby zgłoszeń (rate limit)** w `/api/contact` — dziś brak; klient obsługuje 429, serwer go nie zwraca.
5. **Pomiar po 30 dniach** wg sekcji 6 audytu: osobno ruch organiczny bez marki, polecenia i linki z ofert; zgłoszenia, rozmowy, wyceny, wygrane — liczby bezwzględne.
6. **GEO** — raz w miesiącu sprawdzać źródła w odpowiedziach na stałe pytania (lista w audycie), oddzielając cytowanie domeny od wzmianki o marce.
7. **Profil Google** — ujednolicić dane z witryną (adres, telefon, godziny); Bielsko-Biała tylko z realnym przykładem.
