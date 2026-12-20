import type { SiteLang } from "@/lib/services";

/**
 * Rozwiązania branżowe: strony pod konkretne nisze z intencją zakupu (szkoły, terminy BHP, faktury i KSeF,
 * ewidencja czasu pracy, zapytania ofertowe B2B).
 * Treść PL i EN w jednym miejscu, jeden szablon strony (components/SolutionPage.tsx).
 */
export type SolutionId = "class-enrollment" | "deadline-reminders" | "invoice-ksef" | "time-tracking" | "quote-requests" | "construction";

export interface SolutionContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  h1Highlight: string;
  lead: string;
  priceLine: string;
  /** Krótka odpowiedź (GEO): komu pomagam, co dostarczam, od czego zależy cena, gdzie decyduje człowiek. */
  summary: { who: string; what: string; price: string; human: string };
  ctaPrimary: string;
  ctaAssistant: string;
  painsHeading: string;
  pains: string[];
  flowHeading: string;
  flowIntro: string;
  flow: { title: string; text: string }[];
  featuresHeading: string;
  features: { title: string; text: string }[];
  audienceHeading: string;
  audience: string[];
  integrationsHeading: string;
  integrations: string;
  example: { label: string; title: string; text: string; linkLabel?: string; linkHref?: string };
  pricingHeading: string;
  pricing: { title: string; value: string; text: string }[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  relatedHeading: string;
  related: { label: string; href: string }[];
  ctaHeading: string;
  ctaText: string;
  ctaButton: string;
}

export interface Solution {
  id: SolutionId;
  href: Record<SiteLang, string>;
  lastModified: string;
  /** Cena „od” w zł netto do danych strukturalnych (domyślnie 2 500). */
  priceFrom?: number;
  content: Record<SiteLang, SolutionContent>;
}

export const solutions: Solution[] = [
  {
    id: "class-enrollment",
    href: { pl: "/uslugi/system-zapisow-na-zajecia", en: "/en/services/class-enrollment-system" },
    lastModified: "2026-12-20",
    content: {
      pl: {
        metaTitle: "System zapisów na zajęcia i szkolenia dla szkół | ML DevWorks",
        metaDescription:
          "System zapisów na zajęcia: zgłoszenia z formularza, lekcja próbna, automatyczne pytanie o decyzję i odrabianie zajęć. Bezpłatny prototyp, od 2 500 zł netto.",
        keywords: [
          "system zapisów na zajęcia",
          "system zapisów dla szkoły językowej",
          "program do zapisów na zajęcia dla dzieci",
          "zapisy na lekcję próbną",
          "automatyzacja zapisów w szkole",
          "system do odrabiania zajęć",
          "aplikacja dla szkoły tańca",
          "aplikacja dla akademii piłkarskiej",
          "system zapisów dla szkoły robotyki",
          "panel dla szkoły językowej",
          "formularz zapisów do szkoły językowej",
          "system do zapisów uczniów",
          "system zapisów na szkolenia",
        ],
        breadcrumb: "System zapisów na zajęcia",
        eyebrow: "Dla szkół językowych, tańca, akademii sportowych",
        h1: "System zapisów na zajęcia dla szkół i akademii:",
        h1Highlight: "od lekcji próbnej do zapisu",
        lead: "Zgłoszenia z formularza, lekcja próbna, pytanie o decyzję po zajęciach i odrabianie odwołanych lekcji dzieją się same. Biuro dzwoni tylko tam, gdzie naprawdę trzeba.",
        priceLine: "Działający prototyp w Twoich kolorach i z Twoimi grupami bezpłatnie. Wdrożenie od 2 500 zł netto, pierwsza wersja w około tydzień.",
        summary: {
          who: "Szkoły językowe, akademie sportowe i inne firmy z zajęciami grupowymi oraz lekcjami próbnymi.",
          what: "System zapisów: formularz, lekcja próbna, pytanie o decyzję po zajęciach, odrabianie zajęć i przypomnienia.",
          price: "Od 2 500 zł netto. Cena zależy od liczby grup i lokalizacji, płatności online i integracji z obecnym systemem.",
          human: "Biuro decyduje o przydziale do grupy i dzwoni tylko do osób, które nie odpowiedziały.",
        },
        ctaPrimary: "Poproś o prototyp",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Gdzie szkoły tracą zapisy",
        pains: [
          "Po lekcji próbnej nikt nie pyta o decyzję na czas. Rodzic odkłada odpowiedź, a potem zapisuje dziecko gdzie indziej.",
          "Odwołane zajęcia to kilkanaście telefonów i szukanie wolnych miejsc w innych grupach na tym samym poziomie.",
          "Zgłoszenia leżą w skrzynce mailowej, a wiedza o tym, kto jest na jakim etapie, siedzi w głowie jednej osoby.",
        ],
        flowHeading: "Jak to działa, krok po kroku",
        flowIntro: "Formularz na Twojej stronie zostaje bez zmian. System przejmuje wszystko, co dzieje się później.",
        flow: [
          {
            title: "Zgłoszenie trafia do panelu",
            text: "Każde zgłoszenie z formularza pojawia się jako karta z podpowiedzianą grupą: według wieku, poziomu i wolnych miejsc.",
          },
          {
            title: "Umawiasz lekcję próbną",
            text: "Dwa kliknięcia. Panel pokazuje tylko terminy w pasujących grupach, a rodzic dostaje przypomnienie dzień wcześniej.",
          },
          {
            title: "System sam pyta o decyzję",
            text: "Po zajęciach wiadomość wychodzi po 2 godzinach, 2 dniach i 5 dniach. Rodzic odpowiada jednym kliknięciem, bez zakładania konta.",
          },
          {
            title: "Odpowiedź zatrzymuje przypomnienia",
            text: "Zapis, pytanie albo rezygnacja z powodem trafiają na kartę. Rano widzisz tylko listę osób, do których warto zadzwonić.",
          },
          {
            title: "Odwołane zajęcia bez obdzwaniania",
            text: "Każdy uczeń dostaje dwa terminy odrabiania w innej grupie na tym samym poziomie. Kliknięcie rodzica od razu rezerwuje miejsce.",
          },
        ],
        featuresHeading: "Co jest w panelu",
        features: [
          { title: "Tablica zapisów", text: "Wszystkie zgłoszenia od pierwszego kontaktu do decyzji, z wyszukiwarką i filtrami." },
          { title: "Na dziś", text: "Jedna lista: do kogo zadzwonić, co uzupełnić, co wymaga uwagi." },
          { title: "Wolne miejsca w grupach", text: "Obłożenie każdej grupy i liczba chętnych czekających na miejsce." },
          { title: "Statystyki", text: "Zgłoszenia, lekcje próbne i zapisy miesiąc po miesiącu oraz powody rezygnacji." },
          { title: "Historia działań", text: "Każda wysłana wiadomość i każde działanie automatu, z możliwością ponowienia." },
          { title: "Twoje logo i kolory", text: "Panel i strony dla rodziców wyglądają jak część Twojej szkoły. Działa na komputerze i telefonie." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Szkoły językowe",
          "Szkoły tańca",
          "Akademie piłkarskie i sportowe",
          "Szkoły robotyki i programowania",
          "Szkoły muzyczne",
          "Kursy i zajęcia dla dzieci",
        ],
        integrationsHeading: "Nie zastępuje tego, co już działa",
        integrations:
          "E-dziennik, płatności i umowy zostają w systemie, którego używasz. Panel działa przed zapisem i obok grafiku, a dane zapisanego dziecka przenosisz jednym kliknięciem albo plikiem CSV. Wiadomości idą e-mailem, na życzenie także SMS-em.",
        example: {
          label: "Przykład",
          title: "Panel zapisów dla szkoły językowej w Krakowie",
          text: "Szkoła miała zautomatyzowany formularz i e-dziennik, ale luka była po lekcji pokazowej i przy odwołanych zajęciach. Zobacz, jak zaprojektowałem panel, który zamyka tę lukę.",
          linkLabel: "Przeczytaj studium przypadku",
          linkHref: "/blog/panel-zapisow-dla-szkoly-jezykowej-studium-przypadku",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Prototyp", value: "bezpłatnie", text: "Działająca wersja na przykładowych danych, w Twoich kolorach, do przetestowania bez zobowiązań." },
          { title: "Wdrożenie", value: "od 2 500 zł netto", text: "Podłączenie formularza, Twoje grupy i lektorzy, wysyłka wiadomości z Twojej domeny, krótkie szkolenie." },
          { title: "Utrzymanie", value: "stała opłata miesięczna", text: "Hosting, kopie zapasowe, poprawki i drobne zmiany. Nowe funkcje wyceniane osobno, przed rozpoczęciem pracy." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Czy muszę zmieniać formularz zapisu na stronie?",
            a: "Nie. Formularz zostaje, dochodzi jedno wywołanie, które przekazuje zgłoszenie do panelu. Działa z WordPressem (Contact Form 7, WPForms, Elementor) i z własnymi formularzami.",
          },
          {
            q: "Czy rodzic musi zakładać konto?",
            a: "Nie. Rodzic dostaje wiadomość z jednorazowym, podpisanym linkiem i odpowiada jednym kliknięciem. Link działa 14 dni i nie da się go użyć dwa razy.",
          },
          {
            q: "Czy system zastąpi e-dziennik albo system płatności?",
            a: "Nie i nie ma takiego celu. Panel obsługuje to, czego systemy szkolne zwykle nie robią: czas przed zapisem, decyzję po lekcji próbnej i odrabianie zajęć.",
          },
          {
            q: "Ile kosztuje system zapisów na zajęcia?",
            a: "Prototyp na przykładowych danych jest bezpłatny. Wdrożenie zaczyna się od 2 500 zł netto, do tego stała, niewielka opłata za utrzymanie. Nowe funkcje wyceniam osobno, przed rozpoczęciem pracy.",
          },
          {
            q: "Czy działa na telefonie?",
            a: "Tak. Panel działa w przeglądarce na komputerze i telefonie, a na życzenie instaluje się jak aplikacja, z ikoną na ekranie i powiadomieniami.",
          },
          {
            q: "Kto oferuje systemy zapisów na szkolenia i zajęcia?",
            a: "Są gotowe platformy z abonamentem (np. do grafików i karnetów) oraz systemy budowane pod konkretną szkołę. Gotowa platforma wystarczy przy prostych zapisach. Gdy masz lekcje próbne, odrabianie zajęć, grupy na poziomach albo własne płatności, lepiej sprawdza się system dopasowany do Twojego procesu — taki przygotowuję, zaczynając od bezpłatnego prototypu.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Automatyzacje AI dla firm", href: "/uslugi/automatyzacja-i-ai" },
          { label: "Systemy rezerwacji online", href: "/uslugi/systemy-rezerwacji-online" },
          { label: "Programista Kraków", href: "/programista-krakow" },
        ],
        ctaHeading: "Zobacz to na swoich grupach",
        ctaText: "Napisz, jakie masz grupy i jak dziś wygląda zapis. Przygotuję działającą wersję pokazową w Twoich kolorach, bez dostępu do Twoich systemów.",
        ctaButton: "Poproś o prototyp",
      },
      en: {
        metaTitle: "Class Enrollment System for Schools & Academies | ML DevWorks",
        metaDescription:
          "Class enrolment system: form sign-ups, trial lessons, automatic follow-ups after the trial, and make-up classes. Free prototype, from PLN 2,500 net.",
        keywords: [
          "class enrollment system",
          "enrollment system for language schools",
          "trial lesson follow-up automation",
          "make-up class scheduling",
          "software for dance schools",
          "software for football academies",
          "enrollment automation for kids classes",
        ],
        breadcrumb: "Class enrollment system",
        eyebrow: "For language schools, dance schools, sports academies",
        h1: "Class enrollment system for schools and academies:",
        h1Highlight: "from trial lesson to sign-up",
        lead: "Form sign-ups, trial lessons, decision follow-ups after class and make-up lessons for cancelled classes run on their own. The office only calls where it really matters.",
        priceLine: "A working prototype in your colours and with your groups for free. Implementation from PLN 2,500 net, first version in about a week.",
        summary: {
          who: "Language schools, sports academies, and other businesses with group classes and trial lessons.",
          what: "An enrolment system: form, trial lesson, a follow-up asking for a decision, make-up classes, and reminders.",
          price: "From PLN 2,500 net. The price depends on the number of groups and locations, online payments, and integration with your current system.",
          human: "The office decides on group placement and only calls people who didn't reply.",
        },
        ctaPrimary: "Request a prototype",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "Where schools lose sign-ups",
        pains: [
          "After a trial lesson nobody asks for a decision in time. Parents postpone the answer and then sign up somewhere else.",
          "A cancelled class means a dozen phone calls and hunting for free seats in other groups at the same level.",
          "Sign-ups sit in an inbox, and knowing who is at which stage lives in one person's head.",
        ],
        flowHeading: "How it works, step by step",
        flowIntro: "The form on your website stays as it is. The system takes over everything that happens next.",
        flow: [
          { title: "The sign-up lands in the panel", text: "Each form submission becomes a card with a suggested group based on age, level and free seats." },
          { title: "You book the trial lesson", text: "Two clicks. The panel only shows matching groups, and the parent gets a reminder the day before." },
          { title: "The system asks for a decision", text: "After class, messages go out after 2 hours, 2 days and 5 days. Parents answer with one click, no account needed." },
          { title: "The answer stops the reminders", text: "Sign-up, question or cancellation with a reason lands on the card. In the morning you see only who to call." },
          { title: "Cancelled classes without phone calls", text: "Each student gets two make-up slots in another group at the same level. The parent's click books the seat instantly." },
        ],
        featuresHeading: "What's in the panel",
        features: [
          { title: "Enrollment board", text: "All sign-ups from first contact to decision, with search and filters." },
          { title: "Today", text: "One list: who to call, what to complete, what needs attention." },
          { title: "Free seats per group", text: "Occupancy of every group and how many people are waiting for a seat." },
          { title: "Statistics", text: "Sign-ups, trial lessons and enrollments month by month, plus reasons for dropping out." },
          { title: "Activity history", text: "Every message sent and every automated action, with a retry button." },
          { title: "Your logo and colours", text: "The panel and parent pages look like part of your school. Works on desktop and mobile." },
        ],
        audienceHeading: "Who it's for",
        audience: ["Language schools", "Dance schools", "Football and sports academies", "Robotics and coding schools", "Music schools", "Kids' courses and classes"],
        integrationsHeading: "It doesn't replace what already works",
        integrations:
          "Your gradebook, payments and contracts stay in the system you use. The panel covers the time before sign-up and runs alongside the timetable; enrolled students move over with one click or a CSV file. Messages go by email, and by SMS on request.",
        example: {
          label: "Example",
          title: "Enrollment panel for a language school in Krakow",
          text: "The school already had an automated form and gradebook, but the gap was after the trial lesson and around cancelled classes. See how I designed a panel that closes it.",
          linkLabel: "Read the case study",
          linkHref: "/en/blog/enrollment-panel-for-a-language-school-case-study",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Prototype", value: "free", text: "A working version on sample data, in your colours, to test with no commitment." },
          { title: "Implementation", value: "from PLN 2,500 net", text: "Form connection, your groups and teachers, messages from your domain, short training." },
          { title: "Maintenance", value: "fixed monthly fee", text: "Hosting, backups, fixes and small changes. New features are quoted separately before work starts." },
        ],
        faqHeading: "FAQ",
        faq: [
          {
            q: "Do I need to change the sign-up form on my website?",
            a: "No. The form stays, one call is added to pass the sign-up to the panel. It works with WordPress (Contact Form 7, WPForms, Elementor) and custom forms.",
          },
          {
            q: "Do parents need an account?",
            a: "No. Parents get a message with a one-time signed link and answer with one click. The link is valid for 14 days and cannot be used twice.",
          },
          {
            q: "Does it replace the gradebook or payment system?",
            a: "No, and that's not the goal. The panel covers what school systems usually don't: the time before sign-up, the decision after a trial lesson and make-up classes.",
          },
          {
            q: "How much does a class enrollment system cost?",
            a: "The prototype on sample data is free. Implementation starts from PLN 2,500 net, plus a small fixed maintenance fee. New features are quoted separately before work starts.",
          },
          {
            q: "Does it work on mobile?",
            a: "Yes. The panel works in the browser on desktop and mobile, and on request installs like an app, with a home-screen icon and notifications.",
          },
        ],
        relatedHeading: "Related",
        related: [
          { label: "AI automation for companies", href: "/en/services/automation-and-ai" },
          { label: "Online booking systems", href: "/en/services/online-booking-systems" },
          { label: "Software developer Krakow", href: "/en/software-developer-krakow" },
        ],
        ctaHeading: "See it with your own groups",
        ctaText: "Tell me about your groups and how sign-ups work today. I'll prepare a working demo in your colours, without access to your systems.",
        ctaButton: "Request a prototype",
      },
    },
  },
  {
    id: "deadline-reminders",
    href: { pl: "/uslugi/system-przypomnien-o-terminach", en: "/en/services/deadline-reminder-system" },
    lastModified: "2026-12-20",
    content: {
      pl: {
        metaTitle: "System przypomnień o terminach szkoleń BHP | ML DevWorks",
        metaDescription:
          "Program pilnuje terminów szkoleń BHP, przeglądów i serwisu u klientów, sam przypomina i pozwala wybrać datę jednym kliknięciem. Bezpłatny prototyp.",
        keywords: [
          "przypomnienia o terminach szkoleń bhp",
          "program do ewidencji szkoleń bhp",
          "terminy szkoleń okresowych bhp",
          "system przypomnień o przeglądach",
          "przypomnienia o serwisie dla klientów",
          "program dla firmy szkoleniowej bhp",
          "automatyczne przypomnienia sms email dla klientów",
          "przypomnienia o przeglądach okresowych",
        ],
        breadcrumb: "System przypomnień o terminach",
        eyebrow: "Dla firm szkoleniowych BHP, serwisów i przeglądów",
        h1: "System przypomnień o terminach szkoleń, przeglądów i serwisu:",
        h1Highlight: "klient wraca na czas",
        lead: "Program pilnuje dat ważności szkoleń BHP, przeglądów i serwisów u Twoich klientów, sam im przypomina i pozwala wybrać termin jednym kliknięciem. Ty widzisz tylko, do kogo zadzwonić.",
        priceLine: "Działający prototyp na przykładowych danych bezpłatnie. Wdrożenie od 2 500 zł netto, pierwsza wersja w 1–2 tygodnie.",
        summary: {
          who: "Firmy szkoleniowe BHP, serwisy i firmy, które pilnują terminów szkoleń, przeglądów lub umów swoich klientów.",
          what: "Panel, który wylicza kolejne terminy, wysyła przypomnienia 60 i 30 dni wcześniej i pozwala klientowi wybrać datę z wiadomości.",
          price: "Od 2 500 zł netto. Cena zależy od liczby rodzajów terminów, importu danych i integracji, np. z programem do faktur.",
          human: "Biuro obsługuje klientów, którzy nie odpowiedzieli, i zatwierdza nietypowe terminy.",
        },
        ctaPrimary: "Poproś o prototyp",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Gdzie uciekają zlecenia",
        pains: [
          "Terminy ważności szkoleń i przeglądów są w Excelu albo w głowie. Łatwo przegapić klienta, któremu właśnie mija termin.",
          "Klient przypomina sobie o szkoleniu okresowym w ostatniej chwili albo dzwoni do firmy, która odezwała się pierwsza.",
          "Umawianie terminu to seria maili i telefonów, a po szkoleniu ręczne zaświadczenia i faktury.",
        ],
        flowHeading: "Jak to działa, krok po kroku",
        flowIntro: "Raz wgrywasz klientów i ustawiasz okresy ważności. Resztę liczy i pilnuje system.",
        flow: [
          { title: "Wgrywasz listę klientów", text: "Firmy, pracownicy, stanowiska i daty ostatnich szkoleń lub przeglądów, z Excela albo wpisane ręcznie." },
          {
            title: "System liczy kolejne terminy",
            text: "Okresy ważności ustawiasz raz dla rodzaju szkolenia lub urządzenia. Daty kolejnych terminów wyliczają się same.",
          },
          {
            title: "Przypomnienia wychodzą same",
            text: "60 i 30 dni przed terminem klient dostaje wiadomość z linkiem do wyboru daty. Bez logowania, jednym kliknięciem.",
          },
          { title: "Masz listę na dziś", text: "Kto ma termin w tym miesiącu, kto nie odpowiedział i do kogo warto zadzwonić, na jednym ekranie." },
          {
            title: "Po szkoleniu wpisujesz datę",
            text: "Zaświadczenie w PDF i faktura mogą powstać od razu, a kolejny termin liczy się od nowa.",
          },
        ],
        featuresHeading: "Co jest w systemie",
        features: [
          { title: "Kartoteka klientów", text: "Firmy, pracownicy, stanowiska i urządzenia z historią szkoleń i przeglądów." },
          { title: "Strona dla klienta i raport PIP", text: "Klient widzi stan szkoleń swoich pracowników i pobiera raport do kontroli PIP, bez dzwonienia do biura." },
          { title: "Wybór terminu przez klienta", text: "Klient sam wybiera datę szkolenia lub wizyty z listy wolnych terminów." },
          { title: "Zaświadczenia PDF", text: "Gotowe zaświadczenie po szkoleniu, wysłane klientowi i zapisane w kartotece." },
          { title: "Faktury i KSeF", text: "Faktura przez Twój program do faktur, z wysyłką do KSeF, bez przepisywania danych." },
          { title: "Na telefonie", text: "Działa w przeglądarce, a na życzenie jak aplikacja, z ikoną na ekranie i powiadomieniami." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Firmy szkoleniowe BHP i PPOŻ",
          "Służba BHP w abonamencie",
          "Serwisy klimatyzacji i kotłów",
          "Przeglądy gaśnic i instalacji",
          "Serwis maszyn i urządzeń",
          "Przeglądy okresowe i kontrole",
        ],
        integrationsHeading: "Łączy się z tym, czego już używasz",
        integrations:
          "Program do faktur (np. Fakturownia, wFirma, inFakt) z wysyłką do KSeF, kalendarz Google lub Outlook, platforma e-learningowa i arkusze Excel. Dane wprowadzasz raz, a nie w trzech miejscach.",
        example: {
          label: "Wdrożenie",
          title: "Panel terminów dla firmy szkoleniowej BHP z Krakowa",
          text: "Firma pilnowała terminów szkoleń swoich klientów ręcznie. Zbudowałem panel, który liczy kolejne terminy według przepisów (np. co rok, 3, 5 lub 6 lat), wysyła klientom przypomnienia 60 i 30 dni wcześniej z linkiem do wyboru szkolenia i daje każdemu klientowi stronę ze stanem szkoleń oraz raportem do kontroli PIP. Biuro rano widzi jedną listę: kto wybrał termin, kto nie odpowiedział i ile szkoleń wygasa w najbliższych 90 dniach.",
          linkLabel: "Zobacz, jak działa panel terminów BHP",
          linkHref: "/realizacje/panel-terminow-szkolen-bhp",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Prototyp", value: "bezpłatnie", text: "Działająca wersja na przykładowych danych, do przetestowania bez zobowiązań i bez dostępu do Twoich plików." },
          { title: "Wdrożenie", value: "od 2 500 zł netto", text: "Import klientów, okresy ważności, wzory wiadomości i zaświadczeń, integracja z programem do faktur." },
          { title: "Utrzymanie", value: "stała opłata miesięczna", text: "Hosting, kopie zapasowe, poprawki i drobne zmiany. Nowe funkcje wyceniane osobno, przed rozpoczęciem pracy." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Jak system liczy terminy szkoleń okresowych BHP?",
            a: "Okres ważności ustawiasz dla rodzaju szkolenia albo stanowiska, zgodnie z przepisami, na przykład co rok, co 3, 5 lub 6 lat. Od daty ostatniego szkolenia system wylicza kolejny termin i pilnuje go sam.",
          },
          {
            q: "Czy klient musi zakładać konto?",
            a: "Nie. Klient dostaje wiadomość z jednorazowym linkiem i wybiera termin jednym kliknięciem.",
          },
          {
            q: "Czy da się wystawiać faktury do KSeF?",
            a: "Tak, przez integrację z programem do faktur, którego używasz. Po szkoleniu faktura powstaje automatycznie i trafia do KSeF bez przepisywania danych.",
          },
          {
            q: "Czy mogę wgrać klientów z Excela?",
            a: "Tak. Import z arkusza to pierwszy krok wdrożenia, więc nie trzeba niczego przepisywać ręcznie.",
          },
          {
            q: "Ile kosztuje system przypomnień o terminach?",
            a: "Prototyp jest bezpłatny. Wdrożenie zaczyna się od 2 500 zł netto, do tego stała, niewielka opłata za utrzymanie. Integracje z dodatkowymi systemami wyceniam po krótkiej rozmowie.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Automatyzacje AI dla firm", href: "/uslugi/automatyzacja-i-ai" },
          { label: "Integracja systemów w firmie", href: "/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac" },
          { label: "Koszt automatyzacji i ROI", href: "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi" },
        ],
        ctaHeading: "Sprawdź na przykładowych danych",
        ctaText: "Napisz, jakie terminy pilnujesz dziś i w czym. Przygotuję działającą wersję pokazową, bez dostępu do Twoich plików.",
        ctaButton: "Poproś o prototyp",
      },
      en: {
        metaTitle: "Training & Inspection Deadline Reminders | ML DevWorks",
        metaDescription:
          "Software that tracks training, inspection and service deadlines for your clients, sends reminders and lets clients pick a date with one click. Free prototype.",
        keywords: [
          "training deadline reminder system",
          "inspection reminder software",
          "service reminder for customers",
          "health and safety training tracking",
          "automatic customer reminders",
        ],
        breadcrumb: "Deadline reminder system",
        eyebrow: "For safety training providers, service and inspection companies",
        h1: "Deadline reminder system for training, inspections and service:",
        h1Highlight: "clients come back on time",
        lead: "The system tracks expiry dates of safety training, inspections and services for your clients, reminds them automatically and lets them pick a date with one click. You only see who to call.",
        priceLine: "A working prototype on sample data for free. Implementation from PLN 2,500 net, first version in 1–2 weeks.",
        summary: {
          who: "Safety training providers, service companies, and anyone tracking training, inspection, or contract deadlines for their clients.",
          what: "A panel that calculates the next deadlines, sends reminders 60 and 30 days ahead, and lets clients pick a date from the message.",
          price: "From PLN 2,500 net. The price depends on the types of deadlines, data import, and integrations, e.g. with invoicing software.",
          human: "The office handles clients who didn't reply and approves unusual dates.",
        },
        ctaPrimary: "Request a prototype",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "Where orders slip away",
        pains: [
          "Training and inspection expiry dates live in a spreadsheet or in someone's head. It's easy to miss a client whose date is due.",
          "Clients remember their periodic training at the last minute, or call whichever company reached out first.",
          "Booking a date means a chain of emails and calls, followed by manual certificates and invoices.",
        ],
        flowHeading: "How it works, step by step",
        flowIntro: "You upload clients and set validity periods once. The system calculates and tracks the rest.",
        flow: [
          { title: "Upload your client list", text: "Companies, employees, roles and dates of the last training or inspection, from Excel or entered manually." },
          { title: "The system calculates due dates", text: "Set validity periods once per training type or device. Next due dates are calculated automatically." },
          { title: "Reminders go out on their own", text: "60 and 30 days before the deadline the client gets a message with a date-picker link. No login, one click." },
          { title: "Your list for today", text: "Who's due this month, who hasn't replied and who to call, on one screen." },
          { title: "Enter the date after the training", text: "A PDF certificate and invoice can be created instantly, and the next due date starts counting again." },
        ],
        featuresHeading: "What's in the system",
        features: [
          { title: "Client records", text: "Companies, employees, roles and devices with training and inspection history." },
          { title: "Client page and inspection report", text: "Clients see their employees' training status and download an inspection report without calling the office." },
          { title: "Client picks the date", text: "Clients choose a training or visit date from the list of free slots." },
          { title: "PDF certificates", text: "A ready certificate after training, sent to the client and stored in the records." },
          { title: "Invoices", text: "Invoices through your invoicing software, including Poland's KSeF e-invoicing, with no retyping." },
          { title: "On mobile", text: "Works in the browser and, on request, like an app with a home-screen icon and notifications." },
        ],
        audienceHeading: "Who it's for",
        audience: [
          "Health & safety training providers",
          "Outsourced safety services",
          "HVAC and boiler service",
          "Fire extinguisher and installation inspections",
          "Machine and equipment service",
          "Periodic inspections and checks",
        ],
        integrationsHeading: "Connects to what you already use",
        integrations:
          "Invoicing software (e.g. Fakturownia, wFirma, inFakt) with KSeF e-invoicing, Google or Outlook calendar, an e-learning platform and Excel sheets. Enter data once, not in three places.",
        example: {
          label: "Implementation",
          title: "Deadline panel for a health and safety training company in Krakow",
          text: "The company tracked its clients' training deadlines by hand. I built a panel that calculates the next dates according to regulations (e.g. every 1, 3, 5, or 6 years), sends clients reminders 60 and 30 days ahead with a link to pick a session, and gives every client a page with their training status and a report for labour inspections. Every morning the office sees one list: who picked a date, who hasn't replied, and how many trainings expire in the next 90 days.",
          linkLabel: "See how the safety training deadline panel works",
          linkHref: "/en/case-studies/health-and-safety-training-deadline-panel",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Prototype", value: "free", text: "A working version on sample data to test with no commitment and no access to your files." },
          { title: "Implementation", value: "from PLN 2,500 net", text: "Client import, validity periods, message and certificate templates, invoicing integration." },
          { title: "Maintenance", value: "fixed monthly fee", text: "Hosting, backups, fixes and small changes. New features are quoted separately before work starts." },
        ],
        faqHeading: "FAQ",
        faq: [
          {
            q: "How does the system calculate periodic training deadlines?",
            a: "You set the validity period per training type or role, according to regulations, for example every year or every 3, 5 or 6 years. From the last training date the system calculates the next deadline and tracks it.",
          },
          { q: "Does the client need an account?", a: "No. The client gets a message with a one-time link and picks a date with one click." },
          {
            q: "Can invoices go to KSeF?",
            a: "Yes, through an integration with the invoicing software you use. After the training the invoice is created automatically and sent to KSeF without retyping data.",
          },
          { q: "Can I import clients from Excel?", a: "Yes. Importing a spreadsheet is the first step of implementation, so nothing has to be retyped." },
          {
            q: "How much does a deadline reminder system cost?",
            a: "The prototype is free. Implementation starts from PLN 2,500 net, plus a small fixed maintenance fee. Integrations with additional systems are quoted after a short call.",
          },
        ],
        relatedHeading: "Related",
        related: [
          { label: "AI automation for companies", href: "/en/services/automation-and-ai" },
          { label: "Business system integration", href: "/en/blog/business-system-integration-api-crm-erp-how-to-start" },
          { label: "Automation cost and ROI", href: "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi" },
        ],
        ctaHeading: "Try it on sample data",
        ctaText: "Tell me which deadlines you track today and where. I'll prepare a working demo without access to your files.",
        ctaButton: "Request a prototype",
      },
    },
  },
  {
    id: "invoice-ksef",
    href: { pl: "/uslugi/automatyzacja-faktur-ksef", en: "/en/services/invoice-automation-ksef" },
    lastModified: "2026-12-20",
    content: {
      pl: {
        metaTitle: "Automatyzacja faktur i KSeF dla firm | ML DevWorks",
        metaDescription:
          "Faktury z maila i KSeF same trafiają do programu księgowego, a sprzedażowe wystawiają się po zamówieniu. Od 2 500 zł netto, prototyp w 2–5 dni gratis.",
        keywords: [
          "automatyzacja faktur",
          "automatyzacja faktur ksef",
          "integracja ksef",
          "pobieranie faktur z ksef",
          "automatyczne wystawianie faktur",
          "faktury z maila do programu księgowego",
          "odczyt faktur ai",
          "integracja ksef z programem księgowym",
          "automatyzacja księgowania faktur kosztowych",
        ],
        breadcrumb: "Automatyzacja faktur i KSeF",
        eyebrow: "Dla firm handlowych, usługowych i biur rachunkowych",
        h1: "Automatyzacja faktur i KSeF:",
        h1Highlight: "bez przepisywania i pilnowania skrzynki",
        lead: "Faktury kosztowe z KSeF i z maila same trafiają do programu księgowego z opisem i kategorią, a faktury sprzedażowe wystawiają się po zamówieniu albo wykonanej usłudze. Księgowość dostaje komplet, a Ty nie szukasz dokumentów na koniec miesiąca.",
        priceLine: "Działający prototyp na Twoich przykładowych fakturach bezpłatnie. Wdrożenie od 2 500 zł netto, pierwsza wersja w 1–2 tygodnie.",
        summary: {
          who: "Firmy handlowe, usługowe i biura rachunkowe, które przepisują faktury kosztowe albo wystawiają sprzedaż ręcznie.",
          what: "Pobieranie faktur z KSeF i maila, odczyt i opis kosztów, przekazanie do programu księgowego oraz wystawianie faktur sprzedażowych.",
          price: "Od 2 500 zł netto za pobieranie i opis faktur. Kontrolę z zamówieniami i fakturowanie sprzedaży wyceniam po analizie.",
          human: "Faktury niezgodne z zamówieniem lub umową trafiają do akceptacji. Kwestie podatkowe rozstrzyga księgowość, nie automatyzacja.",
        },
        ctaPrimary: "Poproś o prototyp",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Gdzie dziś ginie czas",
        pains: [
          "Faktury kosztowe przychodzą przez KSeF, mailem i jako PDF od dostawców, a ktoś co tydzień zbiera je i przepisuje do programu.",
          "Faktura sprzedażowa powstaje ręcznie na podstawie zamówienia, protokołu albo Excela — z literówkami w NIP-ie i kwotach.",
          "Na koniec miesiąca biuro rachunkowe dopytuje o brakujące dokumenty, a płatności i opisy kosztów trzeba uzupełniać w pośpiechu.",
        ],
        flowHeading: "Jak to działa, krok po kroku",
        flowIntro: "Program księgowy i KSeF zostają bez zmian. Automatyzacja zabiera z nich dane i przenosi je dalej.",
        flow: [
          { title: "Faktury zbierają się same", text: "Nowe faktury kosztowe pobierają się z KSeF, a PDF-y z dedykowanej skrzynki mailowej. Nic nie trzeba przeklejać." },
          { title: "AI odczytuje i opisuje", text: "Sprzedawca, NIP, kwoty, VAT i termin płatności trafiają do systemu, a koszt dostaje kategorię i projekt według Twoich reguł." },
          { title: "Ty zatwierdzasz wyjątki", text: "Faktury, które się zgadzają, przechodzą same. Do akceptacji trafiają tylko te, w których coś się nie zgadza z zamówieniem albo umową." },
          { title: "Sprzedaż fakturuje się po zamówieniu", text: "Zamówienie ze sklepu, CRM albo protokół z wykonanej usługi wystawia fakturę w programie i wysyła ją do KSeF i do klienta." },
          { title: "Księgowość ma komplet", text: "Biuro rachunkowe dostaje dokumenty z opisami w ustalonym rytmie, a Ty raport kosztów i niezapłaconych faktur." },
        ],
        featuresHeading: "Co dostajesz",
        features: [
          { title: "Pobieranie z KSeF i maila", text: "Faktury kosztowe z KSeF, skrzynki mailowej i od wybranych dostawców w jednym miejscu." },
          { title: "Odczyt i opis faktur", text: "AI odczytuje dane z PDF-ów i skanów, przypisuje kategorię, projekt albo MPK." },
          { title: "Kontrola zgodności", text: "Porównanie z zamówieniem lub umową: inna kwota, inny NIP albo dubel trafiają do akceptacji." },
          { title: "Automatyczne wystawianie", text: "Faktury sprzedażowe po zamówieniu lub usłudze, z wysyłką do KSeF i do klienta." },
          { title: "Przypomnienia o płatnościach", text: "Klient dostaje grzeczne przypomnienie przed i po terminie, a Ty listę zaległości." },
          { title: "Raport dla właściciela", text: "Koszty według kategorii i niezapłacone faktury co tydzień na maila." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Firmy handlowe i hurtownie",
          "Firmy usługowe i serwisowe",
          "Sklepy internetowe",
          "Biura rachunkowe",
          "Firmy budowlane i produkcyjne",
          "Spółki z kilkoma projektami lub MPK",
        ],
        integrationsHeading: "Działa z Twoim programem",
        integrations:
          "Programy do faktur i księgowe z API, np. Fakturownia, wFirma, inFakt, iFirma, a także Subiekt, Optima i inne systemy przez eksport lub integrację. Dane klientów i zamówień ze sklepu (WooCommerce, Shopify) albo CRM. Faktury nie wychodzą poza UE, a dostęp do KSeF ma tylko automatyzacja z Twoim uprawnieniem.",
        example: {
          label: "Przykładowe wyliczenie",
          title: "300 faktur kosztowych miesięcznie",
          text: "Jeśli przepisanie i opisanie jednej faktury zajmuje 3 minuty, to 15 godzin pracy miesięcznie. Przy koszcie godziny 60 zł to ok. 900 zł miesięcznie, czyli wdrożenie za 4 000 zł zwraca się w niecałe 5 miesięcy — a mniej pomyłek w NIP-ach i kwotach to bonus.",
          linkLabel: "Policz na swoich liczbach w kalkulatorze",
          linkHref: "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Prototyp", value: "bezpłatnie", text: "Odczyt i opis kilkunastu Twoich przykładowych faktur, żeby zobaczyć jakość przed decyzją." },
          { title: "Wdrożenie", value: "od 2 500 zł netto", text: "Pobieranie z KSeF lub maila, reguły opisu i przekazanie do programu. Fakturowanie sprzedaży i kontrola z zamówieniami wyceniane po analizie." },
          { title: "Utrzymanie", value: "stała opłata miesięczna", text: "Hosting, koszt modeli AI, monitoring i poprawki. Bez abonamentu za liczbę faktur." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Czy automatyzacja działa z KSeF?",
            a: "Tak. Faktury kosztowe pobierają się z KSeF, a sprzedażowe są wysyłane do KSeF przez Twój program do faktur albo bezpośrednio. Dostęp działa na Twoim uprawnieniu i tylko w zakresie potrzebnym do zadania.",
          },
          {
            q: "Czy AI dobrze odczytuje faktury z PDF-ów i skanów?",
            a: "Przy typowych fakturach tak, a pewność odczytu jest sprawdzana. Jeśli coś się nie zgadza (np. suma pozycji, NIP albo dubel), faktura trafia do akceptacji człowieka zamiast przejść automatycznie.",
          },
          {
            q: "Czy muszę zmieniać program księgowy?",
            a: "Nie. Automatyzacja przekazuje dane do programu, którego używasz Ty albo Twoje biuro rachunkowe — przez API, import pliku albo przygotowany eksport.",
          },
          {
            q: "Ile kosztuje automatyzacja faktur?",
            a: "Prototyp na Twoich przykładowych fakturach jest bezpłatny. Prosta automatyzacja pobierania i opisu faktur zaczyna się od 2 500 zł netto. Wystawianie sprzedaży, kontrolę z zamówieniami i przypomnienia o płatnościach wyceniam po analizie.",
          },
          {
            q: "Czy to doradztwo podatkowe?",
            a: "Nie. Buduję integrację techniczną: pobieranie, odczyt, opis i przekazanie faktur do Twojego programu. Obowiązki podatkowe, np. terminy KSeF czy oznaczenia na fakturach, ustala Twoja księgowość. Aktualne informacje o KSeF publikuje Ministerstwo Finansów na ksef.podatki.gov.pl.",
          },
          {
            q: "Czy dane faktur są bezpieczne?",
            a: "Dane są przetwarzane na serwerach w UE, z umową powierzenia przetwarzania danych. Modele AI działają przez API, w którym dane nie służą do trenowania, a każda operacja jest zapisywana.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Automatyzacje AI dla firm", href: "/uslugi/automatyzacja-i-ai" },
          { label: "Integracja systemów: API, CRM, ERP", href: "/blog/integracja-systemow-w-firmie-api-crm-erp-jak-zaczac" },
          { label: "Koszt automatyzacji i kalkulator zwrotu", href: "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi" },
          { label: "Aplikacja dla firmy budowlanej z KSeF", href: "/uslugi/aplikacja-dla-firmy-budowlanej" },
        ],
        ctaHeading: "Zobacz to na swoich fakturach",
        ctaText: "Wyślij kilka przykładowych faktur (mogą być zanonimizowane) i napisz, w jakim programie pracujecie. Pokażę, jak będzie wyglądał odczyt i opis, zanim cokolwiek zapłacisz.",
        ctaButton: "Poproś o prototyp",
      },
      en: {
        metaTitle: "Invoice Automation and KSeF for Companies | ML DevWorks",
        metaDescription:
          "Invoices from email and KSeF flow into your accounting software, and sales invoices are issued after each order. From PLN 2,500 net, free prototype.",
        keywords: [
          "invoice automation",
          "ksef integration",
          "ksef invoice automation",
          "automatic invoicing poland",
          "ai invoice data extraction",
          "accounts payable automation",
        ],
        breadcrumb: "Invoice automation and KSeF",
        eyebrow: "For trading and service companies and accounting firms",
        h1: "Invoice automation and KSeF:",
        h1Highlight: "no retyping, no inbox hunting",
        lead: "Cost invoices from KSeF and email reach your accounting software with a description and category, and sales invoices are issued after an order or completed service. Your accountant gets everything, and you don't chase documents at month end.",
        priceLine: "A working prototype on your sample invoices for free. Implementation from PLN 2,500 net, first version in 1–2 weeks.",
        summary: {
          who: "Trading and service companies and accounting firms that retype cost invoices or issue sales invoices by hand.",
          what: "Collecting invoices from KSeF and email, reading and describing costs, passing them to accounting software, and issuing sales invoices.",
          price: "From PLN 2,500 net for collecting and describing invoices. Order matching and sales invoicing are quoted after analysis.",
          human: "Invoices that don't match the order or contract go for approval. Tax questions are decided by your accountant, not the automation.",
        },
        ctaPrimary: "Request a prototype",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "Where time is lost today",
        pains: [
          "Cost invoices arrive via KSeF, email, and as supplier PDFs, and someone collects and retypes them into the system every week.",
          "Sales invoices are created by hand from an order, a report, or a spreadsheet — with typos in tax IDs and amounts.",
          "At month end the accounting firm asks for missing documents, and payments and cost descriptions get filled in a rush.",
        ],
        flowHeading: "How it works, step by step",
        flowIntro: "Your accounting software and KSeF stay as they are. The automation takes the data from them and moves it on.",
        flow: [
          { title: "Invoices collect themselves", text: "New cost invoices download from KSeF and PDFs from a dedicated mailbox. Nothing to copy and paste." },
          { title: "AI reads and describes them", text: "Supplier, tax ID, amounts, VAT, and due date go into the system, and each cost gets a category and project by your rules." },
          { title: "You approve the exceptions", text: "Invoices that match go through on their own. Only those that don't match the order or contract wait for approval." },
          { title: "Sales invoice themselves", text: "An order from your store or CRM, or a completed-service report, issues the invoice and sends it to KSeF and the customer." },
          { title: "Accounting gets the full set", text: "Your accounting firm receives described documents on schedule, and you get a report of costs and unpaid invoices." },
        ],
        featuresHeading: "What you get",
        features: [
          { title: "KSeF and email collection", text: "Cost invoices from KSeF, a mailbox, and selected suppliers in one place." },
          { title: "Reading and describing", text: "AI reads data from PDFs and scans and assigns a category, project, or cost centre." },
          { title: "Consistency checks", text: "Compared with the order or contract: a different amount, tax ID, or duplicate goes to approval." },
          { title: "Automatic issuing", text: "Sales invoices after an order or service, sent to KSeF and the customer." },
          { title: "Payment reminders", text: "Customers get a polite reminder before and after the due date, and you get a list of overdue invoices." },
          { title: "Owner report", text: "Costs by category and unpaid invoices by email every week." },
        ],
        audienceHeading: "Who it's for",
        audience: ["Trading companies and wholesalers", "Service and field-service companies", "Online stores", "Accounting firms", "Construction and manufacturing", "Companies with several projects or cost centres"],
        integrationsHeading: "Works with your software",
        integrations:
          "Invoicing and accounting software with an API, e.g. Fakturownia, wFirma, inFakt, iFirma, plus Subiekt, Optima, and others via export or integration. Customer and order data from your store (WooCommerce, Shopify) or CRM. Invoices stay in the EU, and only the automation with your permission accesses KSeF.",
        example: {
          label: "Example calculation",
          title: "300 cost invoices a month",
          text: "If retyping and describing one invoice takes 3 minutes, that's 15 hours of work a month. At PLN 60 per hour that's about PLN 900 a month, so a PLN 4,000 implementation pays back in under 5 months — and fewer mistakes in tax IDs and amounts is a bonus.",
          linkLabel: "Try your own numbers in the calculator",
          linkHref: "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Prototype", value: "free", text: "Reading and describing a dozen of your sample invoices, so you see the quality before deciding." },
          { title: "Implementation", value: "from PLN 2,500 net", text: "Collection from KSeF or email, description rules, and handover to your software. Sales invoicing and order matching are quoted after analysis." },
          { title: "Maintenance", value: "fixed monthly fee", text: "Hosting, AI model costs, monitoring, and fixes. No per-invoice subscription." },
        ],
        faqHeading: "FAQ",
        faq: [
          { q: "Does the automation work with KSeF?", a: "Yes. Cost invoices download from KSeF, and sales invoices are sent to KSeF through your invoicing software or directly. Access runs on your permission and only to the extent the task needs." },
          { q: "Does AI read invoices from PDFs and scans well?", a: "For typical invoices, yes, and reading confidence is checked. If something doesn't match (e.g. line totals, tax ID, or a duplicate), the invoice goes to a person for approval instead of passing automatically." },
          { q: "Do I need to change my accounting software?", a: "No. The automation passes data to the software you or your accounting firm use — via API, file import, or a prepared export." },
          { q: "How much does invoice automation cost?", a: "A prototype on your sample invoices is free. Simple collection and description starts from PLN 2,500 net. Sales invoicing, order matching, and payment reminders are quoted after analysis." },
          { q: "Is this tax advice?", a: "No. I build the technical integration: collecting, reading, describing, and passing invoices to your software. Tax obligations, such as KSeF deadlines or invoice annotations, are set by your accountant. Up-to-date KSeF information is published by the Polish Ministry of Finance at ksef.podatki.gov.pl." },
          { q: "Is invoice data safe?", a: "Data is processed on EU servers under a data processing agreement. AI models run via an API where data isn't used for training, and every operation is logged." },
        ],
        relatedHeading: "Related",
        related: [
          { label: "AI automation for companies", href: "/en/services/automation-and-ai" },
          { label: "System integration: API, CRM, ERP", href: "/en/blog/business-system-integration-api-crm-erp-how-to-start" },
          { label: "Automation cost and payback calculator", href: "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi" },
          { label: "App for construction companies with KSeF", href: "/en/services/construction-company-app" },
        ],
        ctaHeading: "See it on your invoices",
        ctaText: "Send a few sample invoices (they can be anonymised) and tell me which software you use. I'll show how reading and description will look before you pay anything.",
        ctaButton: "Request a prototype",
      },
    },
  },
  {
    id: "time-tracking",
    href: { pl: "/uslugi/aplikacja-ewidencja-czasu-pracy", en: "/en/services/time-tracking-app" },
    lastModified: "2026-12-20",
    content: {
      pl: {
        metaTitle: "Aplikacja do ewidencji czasu pracy dla firmy | ML DevWorks",
        metaDescription:
          "Ewidencja czasu pracy, urlopy i grafik bez arkuszy: gotowa aplikacja Planopia albo system na zamówienie pod Twoje zasady. Bezpłatna porada i propozycja.",
        keywords: [
          "aplikacja do ewidencji czasu pracy",
          "program do ewidencji czasu pracy",
          "ewidencja czasu pracy na zamówienie",
          "system ewidencji czasu pracy dla firmy",
          "aplikacja do urlopów i grafików",
          "ewidencja czasu pracy z kodem qr",
          "rejestracja czasu pracy pracowników",
          "aplikacja do grafiku pracy",
        ],
        breadcrumb: "Aplikacja do ewidencji czasu pracy",
        eyebrow: "Dla firm z zespołem biurowym, zmianowym lub w terenie",
        h1: "Aplikacja do ewidencji czasu pracy:",
        h1Highlight: "godziny, urlopy i grafik bez arkuszy",
        lead: "Pracownicy rejestrują czas i składają wnioski urlopowe z telefonu, przełożony zatwierdza je w jednym miejscu, a kadry dostają gotowy raport. Zaczynasz od gotowej aplikacji Planopia albo od systemu dopasowanego do Twoich zasad pracy.",
        priceLine: "Planopia: darmowy plan dla zespołów do 5 osób. System na zamówienie od 12 000 zł netto, z propozycją zakresu i makietą przed decyzją.",
        summary: {
          who: "Firmy z zespołami w biurze i w terenie, które liczą godziny i urlopy w arkuszach.",
          what: "Gotowa aplikacja Planopia albo system na zamówienie: ewidencja czasu, wnioski urlopowe, grafik i raporty miesięczne.",
          price: "Planopia: darmowy plan do 5 osób, większe zespoły płacą abonament. System na zamówienie od 12 000 zł netto, zależnie od ról, zasad rozliczania i integracji.",
          human: "Przełożony zatwierdza wnioski urlopowe i korekty czasu pracy.",
        },
        ctaPrimary: "Zapytaj, co wybrać",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Z czym firmy przychodzą najczęściej",
        pains: [
          "Godziny pracy w kilku arkuszach od kierowników, które ktoś scala ręcznie przed wypłatą.",
          "Wnioski urlopowe mailem, SMS-em i na kartkach, a saldo urlopu liczone w głowie albo w Excelu.",
          "Grafik w osobnym pliku i kilku wersjach — pracownicy nie wiedzą, która jest aktualna.",
        ],
        flowHeading: "Jak to wygląda na co dzień",
        flowIntro: "Jedna aplikacja w przeglądarce i na telefonie, bez instalowania programów na komputerach.",
        flow: [
          { title: "Pracownik rejestruje czas", text: "Start i koniec pracy z telefonu, kodem QR w miejscu pracy albo wpisem z dnia. Nadgodziny liczą się same." },
          { title: "Wniosek urlopowy w dwa kliknięcia", text: "Pracownik wybiera dni, przełożony dostaje powiadomienie i akceptuje, a saldo urlopu aktualizuje się samo." },
          { title: "Grafik w tym samym miejscu", text: "Zmiany i obsada układane raz, widoczne dla zespołu, z uwzględnieniem urlopów." },
          { title: "Raport dla kadr", text: "Na koniec miesiąca ewidencja każdej osoby w PDF i Excelu, jednym kliknięciem." },
        ],
        featuresHeading: "Co jest w aplikacji",
        features: [
          { title: "Ewidencja czasu", text: "Godziny, nadgodziny i czynności każdego pracownika, z wydrukiem miesięcznym." },
          { title: "Urlopy i nieobecności", text: "Wnioski, akceptacje, kalendarz nieobecności i salda liczone automatycznie." },
          { title: "Grafik pracy", text: "Zmiany i obsada, także układane z pomocą AI." },
          { title: "Kod QR i lokalizacja", text: "Rejestracja wejścia w miejscu pracy, np. na budowie lub w sklepie." },
          { title: "Role i uprawnienia", text: "Pracownik, przełożony, kadry i administrator widzą tylko to, co powinni." },
          { title: "Eksport do kadr i płac", text: "Raporty PDF i Excel, a na zamówienie integracja z programem kadrowo-płacowym." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Biura i firmy usługowe",
          "Sklepy i gastronomia",
          "Firmy budowlane i ekipy w terenie",
          "Produkcja i magazyny",
          "Firmy z pracą zmianową",
          "Biura rachunkowe obsługujące kadry",
        ],
        integrationsHeading: "Gotowa aplikacja czy system na zamówienie?",
        integrations:
          "Jeśli potrzebujesz ewidencji, urlopów i grafiku według typowych zasad, najtaniej zacząć od Planopii — działa od razu, a dla zespołów do 5 osób jest darmowa. System na zamówienie ma sens, gdy masz nietypowe zasady rozliczania (akord, projekty, wiele lokalizacji, dodatki), integrację z programem kadrowo-płacowym albo ewidencję połączoną z innymi procesami firmy.",
        example: {
          label: "Moja realizacja",
          title: "Planopia — aplikacja do ewidencji czasu pracy, urlopów i grafików",
          text: "Planopię zaprojektowałem, napisałem i rozwijam sam. Firmy używają jej na co dzień zamiast arkuszy: pracownicy wpisują godziny i wnioski z telefonu, a raport na koniec miesiąca powstaje jednym kliknięciem. Te same rozwiązania wykorzystuję w systemach na zamówienie.",
          linkLabel: "Zobacz Planopię",
          linkHref: "https://planopia.pl",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Planopia", value: "od 0 zł", text: "Darmowy plan dla zespołów do 5 osób, większe zespoły w abonamencie. Start w kilka minut." },
          { title: "System na zamówienie", value: "od 12 000 zł netto", text: "Twoje zasady rozliczania, role, raporty i integracje. Pierwsza wersja zwykle w 3–6 tygodni." },
          { title: "Prototyp i porada", value: "bezpłatnie", text: "Pomogę wybrać: gotowa aplikacja czy system na zamówienie. Przy systemie — klikalny prototyp przed decyzją." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Ile kosztuje aplikacja do ewidencji czasu pracy?",
            a: "Gotowa aplikacja Planopia ma darmowy plan dla zespołów do 5 osób, a większe zespoły płacą abonament zależny od liczby osób i modułów. System na zamówienie zaczyna się od 12 000 zł netto.",
          },
          {
            q: "Czy ewidencja czasu pracy z aplikacji jest zgodna z przepisami?",
            a: "Aplikacja prowadzi ewidencję godzin, nadgodzin, urlopów i nieobecności każdego pracownika i pozwala wydrukować ją za miesiąc. Szczegóły dotyczące Twojej firmy (systemy czasu pracy, okresy rozliczeniowe) warto potwierdzić z kadrami — zasady ustawiam pod Wasze wymagania.",
          },
          {
            q: "Czy pracownicy muszą instalować aplikację?",
            a: "Nie. Działa w przeglądarce na komputerze i telefonie, a na życzenie instaluje się jak aplikacja, z ikoną i powiadomieniami.",
          },
          {
            q: "Kiedy lepszy jest system na zamówienie?",
            a: "Gdy rozliczasz czas według projektów, akordu albo wielu lokalizacji, potrzebujesz integracji z programem kadrowo-płacowym lub chcesz połączyć ewidencję z zleceniami, magazynem czy fakturami.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Aplikacje webowe i mobilne dla firm", href: "/uslugi/aplikacje-internetowe-i-mobilne" },
          { label: "Aplikacje mobilne dla firm: 8 przykładów z cenami", href: "/blog/aplikacje-mobilne-dla-firm-przyklady-zastosowan-i-ceny" },
          { label: "Aplikacja dla firmy budowlanej", href: "/uslugi/aplikacja-dla-firmy-budowlanej" },
          { label: "Programista Kraków", href: "/programista-krakow" },
        ],
        ctaHeading: "Nie wiesz, co wybrać?",
        ctaText: "Napisz, ile osób pracuje w firmie i jak dziś rozliczacie czas pracy. Doradzę gotową aplikację albo pokażę prototyp systemu pod Wasze zasady.",
        ctaButton: "Zapytaj, co wybrać",
      },
      en: {
        metaTitle: "Time Tracking App for Companies | ML DevWorks",
        metaDescription:
          "Time tracking, leave, and schedules without spreadsheets: the ready-made Planopia app or a custom system built around your rules. Free advice and a proposal.",
        keywords: ["time tracking app", "employee time tracking software", "custom time tracking system", "leave and schedule app", "qr code time clock"],
        breadcrumb: "Time tracking app",
        eyebrow: "For office, shift-based, and field teams",
        h1: "Time tracking app:",
        h1Highlight: "hours, leave, and schedules without spreadsheets",
        lead: "Employees log time and request leave from their phone, managers approve in one place, and payroll gets a ready report. Start with the ready-made Planopia app or a system built around your working rules.",
        priceLine: "Planopia: a free plan for teams of up to 5 people. Custom system from PLN 12,000 net, with a proposed scope and mock-up before you decide.",
        summary: {
          who: "Companies with office and field teams that track hours and leave in spreadsheets.",
          what: "The ready-made Planopia app or a custom system: time tracking, leave requests, schedules, and monthly reports.",
          price: "Planopia: free plan for up to 5 people, larger teams pay a subscription. Custom system from PLN 12,000 net, depending on roles, rules, and integrations.",
          human: "A manager approves leave requests and time corrections.",
        },
        ctaPrimary: "Ask which to choose",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "What companies come with most often",
        pains: [
          "Working hours in several spreadsheets from managers that someone merges by hand before payday.",
          "Leave requests by email, text, and on paper, with balances counted in someone's head or in Excel.",
          "A schedule in a separate file with several versions — the team doesn't know which one is current.",
        ],
        flowHeading: "How it looks day to day",
        flowIntro: "One app in the browser and on the phone, with nothing to install on computers.",
        flow: [
          { title: "Employees log time", text: "Start and end from the phone, a QR code at the workplace, or a daily entry. Overtime calculates itself." },
          { title: "Leave request in two clicks", text: "The employee picks days, the manager gets a notification and approves, and the balance updates itself." },
          { title: "Schedule in the same place", text: "Shifts and staffing planned once, visible to the team, taking leave into account." },
          { title: "Report for payroll", text: "At month end, each person's timesheet in PDF and Excel, in one click." },
        ],
        featuresHeading: "What's in the app",
        features: [
          { title: "Time tracking", text: "Hours, overtime, and activities for every employee, with a monthly printout." },
          { title: "Leave and absences", text: "Requests, approvals, an absence calendar, and automatic balances." },
          { title: "Work schedule", text: "Shifts and staffing, also planned with AI assistance." },
          { title: "QR code and location", text: "Clock-in at the workplace, e.g. on a building site or in a shop." },
          { title: "Roles and permissions", text: "Employees, managers, HR, and admins see only what they should." },
          { title: "Payroll export", text: "PDF and Excel reports, and on request integration with payroll software." },
        ],
        audienceHeading: "Who it's for",
        audience: ["Offices and service companies", "Shops and restaurants", "Construction and field crews", "Manufacturing and warehouses", "Shift-based companies", "Accounting firms handling payroll"],
        integrationsHeading: "Ready-made app or custom system?",
        integrations:
          "If you need time tracking, leave, and schedules under typical rules, the cheapest start is Planopia — it works right away and is free for teams of up to 5 people. A custom system makes sense with unusual rules (piecework, projects, many locations, allowances), payroll integration, or time tracking connected to other company processes.",
        example: {
          label: "My project",
          title: "Planopia — an app for time tracking, leave, and schedules",
          text: "I designed, built, and develop Planopia myself. Companies use it every day instead of spreadsheets: employees enter hours and requests from their phone, and the month-end report takes one click. I reuse the same building blocks in custom systems.",
          linkLabel: "See Planopia",
          linkHref: "https://planopia.pl",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Planopia", value: "from PLN 0", text: "A free plan for teams of up to 5 people, larger teams on a subscription. Start in minutes." },
          { title: "Custom system", value: "from PLN 12,000 net", text: "Your rules, roles, reports, and integrations. First version usually in 3–6 weeks." },
          { title: "Prototype and advice", value: "free", text: "I'll help you choose a ready-made app or a custom system. For a custom one, a clickable prototype before you decide." },
        ],
        faqHeading: "FAQ",
        faq: [
          { q: "How much does a time tracking app cost?", a: "The ready-made Planopia app has a free plan for teams of up to 5 people, and larger teams pay a subscription based on headcount and modules. A custom system starts from PLN 12,000 net." },
          { q: "Do employees need to install anything?", a: "No. It works in the browser on desktop and mobile, and on request installs like an app, with an icon and notifications." },
          { q: "When is a custom system better?", a: "When you track time by project, piecework, or several locations, need payroll integration, or want to connect time tracking with jobs, inventory, or invoicing." },
        ],
        relatedHeading: "Related",
        related: [
          { label: "Web and mobile apps for companies", href: "/en/services/web-and-mobile-applications" },
          { label: "Mobile apps for business: 8 examples with prices", href: "/en/blog/mobile-apps-for-business-examples-and-prices" },
          { label: "App for construction companies", href: "/en/services/construction-company-app" },
          { label: "Software developer Krakow", href: "/en/software-developer-krakow" },
        ],
        ctaHeading: "Not sure what to choose?",
        ctaText: "Tell me how many people work in your company and how you track time today. I'll recommend a ready-made app or show a prototype of a system built for your rules.",
        ctaButton: "Ask which to choose",
      },
    },
  },
  {
    id: "quote-requests",
    href: { pl: "/uslugi/automatyzacja-zapytan-ofertowych", en: "/en/services/quote-request-automation" },
    lastModified: "2026-12-20",
    content: {
      pl: {
        metaTitle: "Automatyzacja zapytań ofertowych i wycen B2B | ML DevWorks",
        metaDescription:
          "Zapytania z maila i formularza trafiają do CRM z zadaniem dla handlowca od 2 500 zł netto. Wycena z cennika z ofertą PDF zwykle 6 000–12 000 zł netto.",
        keywords: [
          "automatyzacja zapytań ofertowych",
          "automatyczna wycena dla klienta",
          "automatyzacja ofertowania b2b",
          "ai do odpowiadania na zapytania ofertowe",
          "automatyzacja wycen produkcja",
          "szybka odpowiedź na zapytanie ofertowe",
          "automatyzacja procesu sprzedaży b2b",
          "generowanie ofert z cennika",
        ],
        breadcrumb: "Automatyzacja zapytań ofertowych",
        eyebrow: "Dla producentów, hurtowni i firm usługowych B2B",
        h1: "Automatyzacja zapytań ofertowych:",
        h1Highlight: "szybsza wycena, decyzja zostaje u handlowca",
        lead: "Zapytania z maila, formularza i telefonu trafiają do jednego miejsca, AI wyciąga z nich ilości, terminy i wymagania i liczy wstępną wycenę z Twojego cennika. Handlowiec tylko sprawdza i wysyła, a klient nie czeka do jutra.",
        priceLine: "Przyjęcie zgłoszenia i zadanie dla handlowca od 2 500 zł netto. Kalkulacja z cennika, oferta PDF i przypomnienia zwykle 6 000–12 000 zł netto. Prototyp na kilku Twoich zapytaniach bez opłat.",
        summary: {
          who: "Producenci, hurtownie i firmy usługowe B2B, które wyceniają zapytania z maila i formularzy.",
          what: "Zapytania w jednym miejscu i pytania o brakujące dane, a w pełnym zakresie także wstępna wycena z cennika i oferta PDF.",
          price: "Przyjęcie zgłoszenia i zadanie dla handlowca od 2 500 zł netto. Kalkulacja z cennika, oferta PDF i przypomnienia zwykle 6 000–12 000 zł netto.",
          human: "Handlowiec zatwierdza każdą wycenę przed wysłaniem i ustala cenę nietypowych pozycji.",
        },
        ctaPrimary: "Poproś o prototyp",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Gdzie uciekają zamówienia",
        pains: [
          "Zapytanie leży w skrzynce do następnego dnia, a klient w tym czasie dostaje ofertę od konkurencji.",
          "Handlowiec przepisuje ilości i wymiary z maila do Excela i liczy cenę ręcznie — każdy trochę inaczej.",
          "Nikt nie przypomina się klientom, którzy dostali ofertę i zamilkli, więc część zamówień po prostu przepada.",
        ],
        flowHeading: "Jak to działa, krok po kroku",
        flowIntro: "Skrzynka, formularz i cennik zostają takie, jakie są. Automatyzacja łączy je w jeden przepływ.",
        flow: [
          { title: "Zapytanie trafia do jednego miejsca", text: "Mail, formularz ze strony i notatka z telefonu tworzą jedno zapytanie w CRM albo w prostym panelu." },
          { title: "AI wyciąga dane", text: "Produkt, ilość, wymiary, termin i miejsce dostawy — a jeśli czegoś brakuje, klient od razu dostaje pytanie uzupełniające." },
          { title: "Wstępna wycena z cennika", text: "Cena liczy się według Twoich reguł: cennik, rabaty ilościowe, transport, montaż. Nietypowe pozycje trafiają do handlowca." },
          { title: "Handlowiec zatwierdza i wysyła", text: "Oferta w PDF z Twoim logo jest gotowa do sprawdzenia. Jedno kliknięcie i wychodzi do klienta." },
          { title: "Przypomnienia, gdy klient milczy", text: "Po 2–3 dniach bez odpowiedzi klient dostaje grzeczne przypomnienie, a handlowiec zadanie, żeby zadzwonić." },
        ],
        featuresHeading: "Co dostajesz",
        features: [
          { title: "Jedna lista zapytań", text: "Wszystkie zapytania z każdego kanału, ze statusem: nowe, wycenione, wysłane, zamówione." },
          { title: "Odczyt zapytań przez AI", text: "Dane z treści maila, załączników i formularzy, także z rysunków i list pozycji w PDF." },
          { title: "Kalkulacja z cennika", text: "Twoje ceny, rabaty i dopłaty jako reguły, które można zmieniać bez programisty." },
          { title: "Oferta w PDF", text: "Gotowy dokument w Twoim szablonie, z terminem ważności i warunkami." },
          { title: "Follow-upy", text: "Automatyczne przypomnienia i zadania dla handlowców, żeby żadna oferta nie zginęła." },
          { title: "Raport sprzedaży", text: "Ile zapytań, ile ofert, ile zamówień i jak szybko odpowiadacie — co tydzień." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Producenci i zakłady na zamówienie",
          "Hurtownie i dystrybutorzy",
          "Firmy montażowe i instalacyjne",
          "Drukarnie i agencje reklamowe",
          "Firmy transportowe i spedycyjne",
          "Usługi B2B z indywidualną wyceną",
        ],
        integrationsHeading: "Łączy się z tym, czego używasz",
        integrations:
          "Poczta (Gmail, Microsoft 365), formularze na stronie, CRM (np. Pipedrive, HubSpot, Bitrix24) albo prosty panel, jeśli CRM-u jeszcze nie ma. Cennik z Excela lub systemu ERP, oferty w PDF i zamówienia przekazywane dalej do programu do faktur.",
        example: {
          label: "Przykład obsługi zapytania",
          title: "„Proszę o wycenę 40 szt. z montażem do końca miesiąca”",
          text: "System zapisuje w CRM liczbę sztuk, montaż i termin, a potem wykrywa, że brakuje miejsca montażu, i przygotowuje pytanie do klienta. Handlowiec sprawdza szkic i zatwierdza wysyłkę. W zakresie podstawowym (od 2 500 zł netto) na tym się kończy: zapytanie jest w CRM z zadaniem. W pełnym zakresie (zwykle 6 000–12 000 zł netto) po uzupełnieniu danych system liczy też wstępną wycenę z cennika i przygotowuje ofertę w PDF.",
          linkLabel: "Ile kosztuje automatyzacja sprzedaży",
          linkHref: "/blog/ile-kosztuje-automatyzacja-procesu-sprzedazowego",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Zapytania do CRM", value: "od 2 500 zł netto", text: "Wszystkie kanały w jednym miejscu, automatyczne potwierdzenie dla klienta i zadanie dla handlowca." },
          { title: "Wycena z AI", value: "6 000–12 000 zł netto", text: "Odczyt zapytań, kalkulacja z cennika, oferta w PDF i przypomnienia, gdy klient milczy." },
          { title: "Prototyp", value: "bezpłatnie", text: "Wycena kilku Twoich prawdziwych zapytań, żeby zobaczyć efekt przed decyzją." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Czy AI może samo wysyłać oferty do klientów?",
            a: "Może, ale na start zalecam, żeby handlowiec zatwierdzał ofertę jednym kliknięciem. Gdy po kilku tygodniach widać, że wyceny się zgadzają, proste przypadki mogą wychodzić automatycznie.",
          },
          {
            q: "Co, jeśli mam nietypowe produkty i wyceniam indywidualnie?",
            a: "Wtedy AI przygotowuje dane i szkic, a cenę ustala handlowiec. Sam odczyt zapytania, pytania uzupełniające i przypomnienia sprawiają, że handlowiec zaczyna od gotowych danych zamiast od przepisywania maila.",
          },
          {
            q: "Czy potrzebny jest CRM?",
            a: "Nie jest konieczny. Jeśli go nie masz, zapytania i oferty mogą trafiać do prostego panelu, a CRM można dołożyć później.",
          },
          {
            q: "Ile kosztuje automatyzacja zapytań ofertowych?",
            a: "Zebranie zapytań w jednym miejscu z potwierdzeniem i zadaniem dla handlowca od 2 500 zł netto. Odczyt przez AI z wyceną z cennika, ofertą w PDF i follow-upami zwykle 6 000–12 000 zł netto. Prototyp na kilku Twoich zapytaniach jest bezpłatny.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Ile kosztuje automatyzacja procesu sprzedaży", href: "/blog/ile-kosztuje-automatyzacja-procesu-sprzedazowego" },
          { label: "Automatyzacje AI dla firm", href: "/uslugi/automatyzacja-i-ai" },
          { label: "Wdrożenie AI w firmie krok po kroku", href: "/blog/wdrozenie-ai-w-firmie-krok-po-kroku-plan-koszt-czas" },
        ],
        ctaHeading: "Zobacz to na swoich zapytaniach",
        ctaText: "Prześlij 3–5 typowych zapytań (mogą być zanonimizowane) i swój cennik. Pokażę, jak wyglądałyby wyceny i odpowiedzi, zanim cokolwiek zapłacisz.",
        ctaButton: "Poproś o prototyp",
      },
      en: {
        metaTitle: "Quote Request Automation for B2B | ML DevWorks",
        metaDescription:
          "Requests from email and forms reach your CRM with a task for sales from PLN 2,500 net. Price-list quoting with a PDF offer usually PLN 6,000–12,000 net.",
        keywords: ["quote request automation", "automated quoting b2b", "ai quote generation", "sales automation b2b", "price list quote automation"],
        breadcrumb: "Quote request automation",
        eyebrow: "For manufacturers, wholesalers, and B2B service companies",
        h1: "Quote request automation:",
        h1Highlight: "faster quotes, sales keeps the final say",
        lead: "Requests from email, forms, and phone land in one place, AI extracts quantities, dates, and requirements and drafts a quote from your price list. Sales only checks and sends, and the customer doesn't wait until tomorrow.",
        priceLine: "Receiving the request and a task for sales from PLN 2,500 net. Price-list calculation, PDF quote, and reminders usually PLN 6,000–12,000 net. A prototype on a few of your requests for free.",
        summary: {
          who: "Manufacturers, wholesalers, and B2B service companies that price enquiries from email and forms.",
          what: "Requests in one place and questions about missing data, and in the full scope also a draft quote from the price list and a PDF offer.",
          price: "Receiving the request and a task for sales from PLN 2,500 net. Price-list calculation, PDF quote, and reminders usually PLN 6,000–12,000 net.",
          human: "A salesperson approves every quote before it goes out and prices unusual items.",
        },
        ctaPrimary: "Request a prototype",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "Where orders slip away",
        pains: [
          "A request sits in the inbox until the next day, and meanwhile the customer gets a quote from a competitor.",
          "Sales retypes quantities and dimensions from email into Excel and prices by hand — everyone a bit differently.",
          "Nobody follows up with customers who got a quote and went quiet, so some orders simply disappear.",
        ],
        flowHeading: "How it works, step by step",
        flowIntro: "Your inbox, forms, and price list stay as they are. The automation connects them into one flow.",
        flow: [
          { title: "Requests land in one place", text: "Email, website forms, and phone notes create one request in your CRM or a simple panel." },
          { title: "AI extracts the data", text: "Product, quantity, dimensions, date, and delivery place — and if something is missing, the customer gets a follow-up question right away." },
          { title: "Draft quote from the price list", text: "Pricing follows your rules: price list, volume discounts, transport, installation. Unusual items go to sales." },
          { title: "Sales approves and sends", text: "A PDF quote with your logo is ready to check. One click and it goes to the customer." },
          { title: "Reminders when the customer goes quiet", text: "After 2–3 days without a reply the customer gets a polite reminder, and sales gets a task to call." },
        ],
        featuresHeading: "What you get",
        features: [
          { title: "One request list", text: "All requests from every channel, with status: new, priced, sent, ordered." },
          { title: "AI request reading", text: "Data from email text, attachments, and forms, including drawings and item lists in PDF." },
          { title: "Price list calculation", text: "Your prices, discounts, and surcharges as rules you can change without a developer." },
          { title: "PDF quote", text: "A ready document in your template, with validity date and terms." },
          { title: "Follow-ups", text: "Automatic reminders and tasks for sales so no quote gets lost." },
          { title: "Sales report", text: "How many requests, quotes, and orders, and how fast you reply — weekly." },
        ],
        audienceHeading: "Who it's for",
        audience: ["Manufacturers and make-to-order plants", "Wholesalers and distributors", "Installation companies", "Print shops and ad agencies", "Transport and forwarding", "B2B services with individual pricing"],
        integrationsHeading: "Connects with what you use",
        integrations:
          "Email (Gmail, Microsoft 365), website forms, CRM (e.g. Pipedrive, HubSpot, Bitrix24) or a simple panel if you don't have a CRM yet. Price list from Excel or ERP, PDF quotes, and orders passed on to your invoicing software.",
        example: {
          label: "Example of handling an enquiry",
          title: "“Please quote 40 units with installation by month end”",
          text: "The system saves the quantity, installation, and date to the CRM, spots that the installation site is missing, and drafts a question for the customer. A salesperson checks the draft and approves sending. In the basic scope (from PLN 2,500 net) that's where it ends: the request is in the CRM with a task. In the full scope (usually PLN 6,000–12,000 net), once the data is complete the system also drafts a quote from the price list and prepares a PDF offer.",
          linkLabel: "Sales automation pricing",
          linkHref: "/en/blog/how-much-does-sales-process-automation-cost",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Requests to CRM", value: "from PLN 2,500 net", text: "All channels in one place, an automatic confirmation for the customer, and a task for sales." },
          { title: "AI quoting", value: "PLN 6,000–12,000 net", text: "Request reading, price list calculation, PDF quote, and reminders when the customer goes quiet." },
          { title: "Prototype", value: "free", text: "Quotes for a few of your real requests, so you see the result before deciding." },
        ],
        faqHeading: "FAQ",
        faq: [
          { q: "Can AI send quotes to customers on its own?", a: "It can, but at first I recommend that sales approves each quote with one click. Once quotes prove accurate over a few weeks, simple cases can go out automatically." },
          { q: "What if my products are unusual and priced individually?", a: "Then AI prepares the data and a draft, and sales sets the price. Reading requests, asking follow-up questions, and sending reminders means sales starts from ready data instead of retyping the email." },
          { q: "Do I need a CRM?", a: "Not necessarily. Without one, requests and quotes can go to a simple panel, and a CRM can be added later." },
          { q: "How much does quote request automation cost?", a: "Collecting requests in one place with a confirmation and a task for sales from PLN 2,500 net. AI reading with price list quoting, PDF quotes, and follow-ups usually PLN 6,000–12,000 net. The prototype is free." },
        ],
        relatedHeading: "Related",
        related: [
          { label: "Sales process automation pricing", href: "/en/blog/how-much-does-sales-process-automation-cost" },
          { label: "AI automation for companies", href: "/en/services/automation-and-ai" },
          { label: "AI implementation step by step", href: "/en/blog/ai-implementation-in-a-company-step-by-step-plan-cost-timeline" },
        ],
        ctaHeading: "See it on your requests",
        ctaText: "Send 3–5 typical requests (they can be anonymised) and your price list. I'll show how the quotes and replies would look before you pay anything.",
        ctaButton: "Request a prototype",
      },
    },
  },
  {
    id: "construction",
    href: { pl: "/uslugi/aplikacja-dla-firmy-budowlanej", en: "/en/services/construction-company-app" },
    lastModified: "2026-12-20",
    priceFrom: 12000,
    content: {
      pl: {
        metaTitle: "Aplikacja dla firmy budowlanej na zamówienie | ML DevWorks",
        metaDescription:
          "Zlecenia, ekipy, protokoły i koszty budów w jednej aplikacji. Faktury z KSeF przypisane do budowy i asystent AI. Propozycja i makieta w 2–5 dni.",
        keywords: [
          "aplikacja dla firmy budowlanej",
          "program dla firmy budowlanej",
          "program do zarządzania firmą budowlaną",
          "system do zarządzania budową",
          "aplikacja dla ekip budowlanych",
          "program do zleceń budowlanych",
          "aplikacja do protokołów odbioru",
          "ksef firma budowlana",
          "rozliczanie kosztów budowy",
          "aplikacja dla firmy remontowej",
        ],
        breadcrumb: "Aplikacja dla firmy budowlanej",
        eyebrow: "Dla firm budowlanych, remontowych i instalacyjnych",
        h1: "Aplikacja dla firmy budowlanej:",
        h1Highlight: "zlecenia, ekipy i koszty budów w jednym miejscu",
        lead: "Zlecenia, harmonogram ekip, zdjęcia z budowy, protokoły odbioru i faktury za materiały w jednym systemie na komputerze i w telefonie. Faktury z KSeF same trafiają na właściwą budowę, a asystent AI od razu odpowiada, ile kosztowało zlecenie i co czeka na odbiór.",
        priceLine: "Propozycja zakresu i makieta kluczowych ekranów na Twoich zleceniach w 2–5 dni, bez opłat. Pierwszy moduł od 12 000 zł netto, bez opłat za każdego pracownika.",
        summary: {
          who: "Firmy budowlane, remontowe i instalacyjne z kilkoma ekipami i podwykonawcami.",
          what: "Aplikacja: zlecenia, plan ekip w telefonie, protokoły odbioru, koszty budów z faktur KSeF i przypomnienia o terminach.",
          price: "Pierwszy moduł od 12 000 zł netto. Cena zależy od liczby modułów, integracji (KSeF, program do faktur) i ról użytkowników.",
          human: "Kierownik zatwierdza protokoły i koszty przypisane do budowy, a biuro wyjątki z faktur.",
        },
        ctaPrimary: "Poproś o prototyp",
        ctaAssistant: "Zapytaj asystenta AI",
        painsHeading: "Gdzie firma budowlana traci czas i pieniądze",
        pains: [
          "Zlecenia, ustalenia z klientem i zdjęcia z budowy są w telefonach, na WhatsAppie, w mailach i w Excelu. Kierownik wieczorem obdzwania ekipy, żeby wiedzieć, co zrobiono.",
          "Faktury za materiały i podwykonawców przychodzą z KSeF i mailem, ale nie wiadomo od razu, do której budowy należą. Rentowność zlecenia widać dopiero po fakcie albo wcale.",
          "Protokoły odbioru, aneksy, terminy gwarancji i kaucje gwarancyjne leżą w segregatorach. O usterkach i zwrocie kaucji pamięta klient, a nie firma.",
        ],
        flowHeading: "Jak to działa, od zapytania do faktury",
        flowIntro: "Twój program do faktur i KSeF zostają. Aplikacja łączy to, co dziś jest rozrzucone po telefonach, mailach i arkuszach.",
        flow: [
          { title: "Zapytanie staje się zleceniem", text: "Zapytanie z formularza, maila albo telefonu trafia do systemu. Asystent AI z opisu i zdjęć przygotowuje szkic wyceny, a Ty go poprawiasz i wysyłasz." },
          { title: "Ekipy mają plan w telefonie", text: "Harmonogram budów i ekip, adres z nawigacją, zakres prac i potrzebne materiały. Zmiana terminu od razu widoczna u wszystkich." },
          { title: "Z budowy wraca raport, nie telefon", text: "Ekipa dodaje zdjęcia przed i po, godziny, zużyty materiał i uwagi. Klient podpisuje protokół odbioru na telefonie, a PDF od razu trafia do niego mailem." },
          { title: "Koszty same trafiają na budowę", text: "AI odczytuje faktury z KSeF i maila i przypisuje je do zlecenia. Koszt na tle budżetu z kosztorysu widzisz na bieżąco, a nie przy rozliczeniu." },
          { title: "Faktura i terminy pilnują się same", text: "Po odbiorze etapu faktura wystawia się w Twoim programie i trafia do KSeF. System przypomina o płatnościach, przeglądach gwarancyjnych i zwrocie kaucji." },
        ],
        featuresHeading: "Co dostajesz",
        features: [
          { title: "Karta budowy", text: "Klient, adres, kosztorys, aneksy, dokumenty, zdjęcia i cała historia zlecenia w jednym miejscu." },
          { title: "Aplikacja dla ekip", text: "Plan dnia, zdjęcia, godziny i materiały. Działa przy słabym zasięgu i wysyła dane, gdy sieć wróci." },
          { title: "Protokoły i podpisy", text: "Protokół odbioru, lista usterek i podpis klienta na telefonie, z PDF-em wysyłanym od razu." },
          { title: "Koszty i marża zlecenia", text: "Faktury z KSeF przypisane do budowy, budżet kontra koszt i marża każdego zlecenia." },
          { title: "Asystent AI w aplikacji", text: "Pytasz zwykłym językiem o dane firmy, dostajesz szkice wycen i wiadomości do klientów." },
          { title: "Przypomnienia o terminach", text: "Płatności, odbiory etapów, przeglądy gwarancyjne, zwrot kaucji i ważność uprawnień pracowników (UDT, SEP, BHP)." },
        ],
        audienceHeading: "Dla kogo",
        audience: [
          "Firmy budowlane i generalni wykonawcy",
          "Firmy remontowe i wykończeniowe",
          "Instalatorzy: elektryka, HVAC, pompy ciepła, fotowoltaika",
          "Firmy dekarskie i elewacyjne",
          "Firmy pracujące z podwykonawcami",
          "Deweloperzy z własnymi ekipami",
        ],
        integrationsHeading: "Działa z narzędziami, których używasz",
        integrations:
          "KSeF oraz programy do faktur z API, np. Fakturownia, wFirma, inFakt, a Subiekt, Optima i inne przez eksport lub integrację. Kosztorys z Excela albo z eksportu programu kosztorysowego. Kalendarz Google lub Outlook, SMS i e-mail do klientów, mapy z nawigacją do budowy. Dane na serwerach w UE.",
        example: {
          label: "Przykładowe wyliczenie",
          title: "firma z 4 ekipami",
          text: "Jeśli kierownik traci dziennie 45 minut na telefony, zbieranie zdjęć i godzin, a biuro 6 godzin tygodniowo na rozpisywanie faktur na budowy, to razem ok. 40 godzin miesięcznie. Przy koszcie godziny 70 zł to ok. 2 800 zł miesięcznie, więc aplikacja za 20 000 zł zwraca się w ok. 7 miesięcy. Do tego mniej zapomnianych kaucji i nieopłaconych etapów.",
          linkLabel: "Policz na swoich liczbach w kalkulatorze",
          linkHref: "/blog/ile-kosztuje-automatyzacja-procesow-w-firmie-i-jak-liczyc-roi",
        },
        pricingHeading: "Ile to kosztuje",
        pricing: [
          { title: "Propozycja i makieta", value: "bezpłatnie", text: "Zakres i makieta kluczowych ekranów na Twoich prawdziwych zleceniach w 2–5 dni, żeby zespół zobaczył aplikację przed decyzją." },
          { title: "Pierwszy moduł", value: "od 12 000 zł netto", text: "Zlecenia i budowy, aplikacja dla ekip, protokoły odbioru z podpisem. Zwykle 4–8 tygodni." },
          { title: "Kolejne moduły", value: "od 2 500 zł netto", text: "KSeF i koszty budów, asystent AI, magazyn materiałów, przypomnienia. Utrzymanie w stałej opłacie, bez opłat za użytkownika." },
        ],
        faqHeading: "Najczęstsze pytania",
        faq: [
          {
            q: "Gotowy program dla firmy budowlanej czy aplikacja na zamówienie?",
            a: "Gotowy program z abonamentem wystarczy, gdy Twój sposób pracy pasuje do jego schematu. Aplikacja na zamówienie ma sens, gdy masz własny proces (etapy, podwykonawcy, rozliczenia z inwestorem), chcesz połączyć kilka narzędzi albo płacisz abonament za wielu pracowników. Należy do Ciebie i nie ma opłaty za użytkownika.",
          },
          {
            q: "Czy aplikacja działa z KSeF?",
            a: "Tak. Faktury kosztowe pobierają się z KSeF i są przypisywane do budów, a sprzedażowe wystawiasz w swoim programie do faktur albo bezpośrednio przez KSeF. Przy usługach budowlanych z załącznika nr 15 do ustawy o VAT system pilnuje adnotacji „mechanizm podzielonej płatności” na fakturach powyżej 15 000 zł brutto.",
          },
          {
            q: "Czy aplikacja zastąpi dziennik budowy?",
            a: "Nie zastępuje urzędowego dziennika budowy (EDB). Prowadzi wewnętrzny dziennik prac ekip ze zdjęciami, godzinami i materiałami, z którego kierownik budowy łatwiej uzupełnia wpisy w EDB.",
          },
          {
            q: "Czy ekipy poradzą sobie z aplikacją?",
            a: "Ekipa widzi tylko swój plan dnia i kilka przycisków: zdjęcie, godziny, materiał, uwaga. Działa na zwykłym telefonie z Androidem lub iPhone'em, w przeglądarce albo jako aplikacja, także przy słabym zasięgu.",
          },
          {
            q: "Ile kosztuje i ile trwa wdrożenie aplikacji dla firmy budowlanej?",
            a: "Prototyp na Twoich zleceniach jest bezpłatny i powstaje w 2–5 dni. Pierwszy moduł (zlecenia, aplikacja dla ekip, protokoły) kosztuje od 12 000 zł netto i trwa zwykle 4–8 tygodni. KSeF i koszty budów, asystent AI czy magazyn dochodzą etapami, od 2 500 zł netto każdy.",
          },
          {
            q: "Co asystent AI może zrobić w aplikacji budowlanej?",
            a: "Odpowiada na pytania o dane firmy, np. ile do tej pory kosztowała budowa albo które zlecenia czekają na protokół. Przygotowuje szkic wyceny z opisu i zdjęć, odczytuje faktury i pisze wiadomości do klientów. Widzi tylko dane, do których ma uprawnienia dana osoba, a decyzje zostają po stronie człowieka.",
          },
        ],
        relatedHeading: "Powiązane",
        related: [
          { label: "Program dla firmy budowlanej: gotowy czy na zamówienie", href: "/blog/program-do-zarzadzania-firma-budowlana-funkcje-ksef-koszt" },
          { label: "Automatyzacja faktur i KSeF", href: "/uslugi/automatyzacja-faktur-ksef" },
          { label: "Ewidencja czasu pracy ekip", href: "/uslugi/aplikacja-ewidencja-czasu-pracy" },
          { label: "Aplikacje mobilne dla firm", href: "/uslugi/aplikacje-mobilne-dla-firm" },
        ],
        ctaHeading: "Zobacz swoją firmę w aplikacji",
        ctaText: "Opisz, jak dziś prowadzicie zlecenia: skąd przychodzą, ile macie ekip i w czym liczycie koszty. W 2–5 dni pokażę prototyp na Twoich przykładach i podam cenę pierwszego modułu.",
        ctaButton: "Poproś o prototyp",
      },
      en: {
        metaTitle: "Custom App for Construction Companies | ML DevWorks",
        metaDescription:
          "Jobs, crews, sign-off reports, and site costs in one app. KSeF invoices assigned to each site and a built-in AI assistant. Proposal and mock-up in 2–5 days.",
        keywords: [
          "construction company app",
          "construction management software",
          "custom construction software",
          "app for construction crews",
          "construction job management app",
          "ksef construction company",
          "construction cost tracking app",
        ],
        breadcrumb: "App for construction companies",
        eyebrow: "For construction, renovation, and installation companies",
        h1: "App for construction companies:",
        h1Highlight: "jobs, crews, and site costs in one place",
        lead: "Jobs, crew schedules, site photos, sign-off reports, and material invoices in one system on desktop and phone. KSeF invoices land on the right site automatically, and the AI assistant tells you what a job has cost so far and what's waiting for sign-off.",
        priceLine: "A proposed scope and a mock-up of key screens on your jobs in 2–5 days, free. First module from PLN 12,000 net, with no per-user fees.",
        summary: {
          who: "Construction, renovation, and installation companies with several crews and subcontractors.",
          what: "An app with jobs, crew plans on phones, sign-off reports, site costs from KSeF invoices, and deadline reminders.",
          price: "First module from PLN 12,000 net. The price depends on the number of modules, integrations (KSeF, invoicing software), and user roles.",
          human: "The site manager approves reports and costs assigned to a site, and the office handles invoice exceptions.",
        },
        ctaPrimary: "Request a prototype",
        ctaAssistant: "Ask the AI assistant",
        painsHeading: "Where construction companies lose time and money",
        pains: [
          "Jobs, client agreements, and site photos live in phones, WhatsApp, email, and spreadsheets. The manager calls the crews every evening to find out what got done.",
          "Invoices for materials and subcontractors arrive via KSeF and email, but nobody knows right away which site they belong to. Job profitability shows up after the fact, or never.",
          "Sign-off reports, change orders, warranty dates, and retention deposits sit in binders. The client remembers defects and deposit returns, not the company.",
        ],
        flowHeading: "How it works, from enquiry to invoice",
        flowIntro: "Your invoicing software and KSeF stay. The app connects what is now scattered across phones, emails, and spreadsheets.",
        flow: [
          { title: "An enquiry becomes a job", text: "An enquiry from a form, email, or phone call goes into the system. The AI assistant drafts a quote from the description and photos, and you adjust and send it." },
          { title: "Crews get the plan on their phones", text: "Site and crew schedule, address with navigation, scope of work, and materials. A date change is visible to everyone at once." },
          { title: "The site sends a report, not a phone call", text: "The crew adds before-and-after photos, hours, materials used, and notes. The client signs the sign-off report on the phone and gets the PDF by email." },
          { title: "Costs land on the site automatically", text: "AI reads invoices from KSeF and email and assigns them to the job. You see cost against the estimate budget as it happens, not at settlement." },
          { title: "Invoices and deadlines take care of themselves", text: "After a stage is signed off, the invoice is issued in your software and sent to KSeF. The system reminds you about payments, warranty inspections, and deposit returns." },
        ],
        featuresHeading: "What you get",
        features: [
          { title: "Site card", text: "Client, address, estimate, change orders, documents, photos, and the full job history in one place." },
          { title: "Crew app", text: "Daily plan, photos, hours, and materials. Works with weak signal and syncs when the network is back." },
          { title: "Reports and signatures", text: "Sign-off report, defect list, and client signature on the phone, with the PDF sent right away." },
          { title: "Costs and job margin", text: "KSeF invoices assigned to each site, budget versus cost, and the margin of every job." },
          { title: "Built-in AI assistant", text: "Ask about company data in plain language, get draft quotes and client messages." },
          { title: "Deadline reminders", text: "Payments, stage sign-offs, warranty inspections, deposit returns, and staff certificate expiry." },
        ],
        audienceHeading: "Who it's for",
        audience: [
          "Construction companies and general contractors",
          "Renovation and finishing companies",
          "Installers: electrical, HVAC, heat pumps, solar",
          "Roofing and facade companies",
          "Companies working with subcontractors",
          "Developers with their own crews",
        ],
        integrationsHeading: "Works with the tools you use",
        integrations:
          "KSeF and invoicing software with an API, e.g. Fakturownia, wFirma, inFakt, plus Subiekt, Optima, and others via export or integration. Estimates from spreadsheets or estimating software exports. Google or Outlook calendar, SMS and email to clients, maps with navigation to the site. Data on EU servers.",
        example: {
          label: "Example calculation",
          title: "a company with 4 crews",
          text: "If the manager loses 45 minutes a day on calls and collecting photos and hours, and the office spends 6 hours a week assigning invoices to sites, that's about 40 hours a month. At PLN 70 per hour that's about PLN 2,800 a month, so a PLN 20,000 app pays back in about 7 months. Plus fewer forgotten deposits and unpaid stages.",
          linkLabel: "Try your own numbers in the calculator",
          linkHref: "/en/blog/how-much-does-business-process-automation-cost-and-how-to-calculate-roi",
        },
        pricingHeading: "What it costs",
        pricing: [
          { title: "Proposal and mock-up", value: "free", text: "Scope and a mock-up of key screens on your real jobs in 2–5 days, so the team sees the app before you decide." },
          { title: "First module", value: "from PLN 12,000 net", text: "Jobs and sites, crew app, and sign-off reports with signatures. Usually 4–8 weeks." },
          { title: "Further modules", value: "from PLN 2,500 net", text: "KSeF and site costs, AI assistant, materials inventory, reminders. Maintenance as a fixed fee, no per-user charges." },
        ],
        faqHeading: "FAQ",
        faq: [
          {
            q: "Off-the-shelf construction software or a custom app?",
            a: "A subscription product is enough when your way of working fits its template. A custom app makes sense when you have your own process (stages, subcontractors, settlements with the investor), want to connect several tools, or pay a subscription for many workers. You own it, with no per-user fee.",
          },
          {
            q: "Does the app work with KSeF?",
            a: "Yes. Cost invoices download from KSeF and are assigned to sites, and sales invoices are issued in your invoicing software or directly via KSeF. For construction services listed in Annex 15 to the Polish VAT Act, the system checks the split payment annotation on invoices above PLN 15,000 gross.",
          },
          {
            q: "Does the app replace the construction log?",
            a: "It doesn't replace the official electronic construction log (EDB). It keeps an internal crew work log with photos, hours, and materials, which makes it easier for the site manager to fill in the EDB.",
          },
          {
            q: "Will crews manage to use the app?",
            a: "A crew sees only its daily plan and a few buttons: photo, hours, material, note. It works on an ordinary Android phone or iPhone, in the browser or as an app, even with weak signal.",
          },
          {
            q: "How much does a construction company app cost and how long does it take?",
            a: "A prototype on your jobs is free and takes 2–5 days. The first module (jobs, crew app, sign-off reports) costs from PLN 12,000 net and usually takes 4–8 weeks. KSeF and site costs, the AI assistant, or inventory are added in stages, from PLN 2,500 net each.",
          },
          {
            q: "What can the AI assistant do in a construction app?",
            a: "It answers questions about company data, e.g. what a site has cost so far or which jobs are waiting for sign-off. It drafts quotes from descriptions and photos, reads invoices, and writes client messages. It sees only the data the user has access to, and decisions stay with people.",
          },
        ],
        relatedHeading: "Related",
        related: [
          { label: "Construction software: off-the-shelf or custom", href: "/en/blog/construction-company-management-software-features-ksef-cost" },
          { label: "Invoice automation and KSeF", href: "/en/services/invoice-automation-ksef" },
          { label: "Crew time tracking app", href: "/en/services/time-tracking-app" },
          { label: "Mobile apps for companies", href: "/en/services/mobile-apps-for-companies" },
        ],
        ctaHeading: "See your company in the app",
        ctaText: "Describe how you run jobs today: where they come from, how many crews you have, and what you track costs in. Within 2–5 days I'll show a prototype on your examples and price the first module.",
        ctaButton: "Request a prototype",
      },
    },
  },
];

export function getSolution(id: SolutionId): Solution {
  const solution = solutions.find((item) => item.id === id);
  if (!solution) throw new Error(`Unknown solution: ${id}`);
  return solution;
}
