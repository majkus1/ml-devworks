# Informacja o prywatności — braki do uzupełnienia przed publikacją

Stan na 19.12.2026: w serwisie **nie ma** strony z polityką prywatności ani linku do niej przy formularzu, czacie i w stopce.
Nie utworzono fikcyjnej polityki. Poniżej: co wynika z kodu (fakty) i czego brakuje (decyzje/dane właściciela).

## Co faktycznie przetwarza serwis (z kodu)

| Miejsce | Dane | Dokąd trafiają |
|---|---|---|
| Formularz kontaktowy | e-mail, opis, opcjonalny budżet, temat z listy | Gmail właściciela (SMTP), potwierdzenie na e-mail klienta |
| Asystent AI | treść rozmowy | OpenAI API (generowanie odpowiedzi); po zgodzie: transkrypt + podsumowanie AI + e-mail/imię/telefon/firma na Gmail właściciela |
| Rezerwacja konsultacji | e-mail, opcjonalne imię, termin | Kalendarz Google właściciela, maile przez Gmail |
| Analityka | zdarzenia bez danych osobowych (lista parametrów w `lib/analytics.ts`) | Google Tag Manager / GA4, Consent Mode v2 (domyślnie odmowa) |
| Opinie Google | brak danych użytkownika | Google Places API (odczyt) |
| Hosting | logi serwera | Vercel |

## Czego brakuje (do decyzji właściciela / prawnika)

1. Pełne dane administratora (nazwa działalności, NIP/REGON, adres do korespondencji).
2. Podstawy prawne dla każdego celu (odpowiedź na zapytanie, rezerwacja, analityka).
3. Okresy przechowywania (skrzynka Gmail, kalendarz, GA4).
4. Lista odbiorców/procesorów i transfer poza EOG (Google, OpenAI, Vercel) z mechanizmem (np. SCC/DPF).
5. Prawa osób, kontakt w sprawie danych, prawo skargi do PUODO.
6. Opis plików cookies i Consent Mode zgodny z banerem.
7. Czy asystent AI informuje o przetwarzaniu przez OpenAI zgodnie z umową powierzenia.

## Gdzie podlinkować po przygotowaniu

- `components/Contact.tsx` (tekst pod przyciskiem — obecnie zdanie o tym, dokąd trafia wiadomość),
- `components/ai-assistant/SendToOwnerForm.tsx` (przy zgodzie),
- `components/CookieBanner.tsx`, `components/Footer.tsx`.
