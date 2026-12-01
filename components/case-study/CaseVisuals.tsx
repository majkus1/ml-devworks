import Image from "next/image";
import type { SiteLang } from "@/lib/services";

/**
 * Wizualizacje w case studies.
 * - ScreenshotHero: prawdziwy zrzut w ramce przeglądarki + widok z telefonu.
 * - Bhp*: widoki produktu na przykładowych danych (system klienta jest anonimowy, więc bez prawdziwych zrzutów);
 *   zawsze podpisane jako wizualizacja poglądowa.
 */

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink/15 bg-[#f4f6f5] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-black/[0.07] bg-[#e9ecea] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white/80 px-3 py-1 text-[11px] text-[#5d6662]">{url}</span>
      </div>
      {children}
    </div>
  );
}

export function ScreenshotHero({ desktop, mobile, url, alt }: { desktop: string; mobile?: string; url: string; alt: string }) {
  return (
    <div className="relative pb-10 pl-6 sm:pl-10 lg:pb-12">
      <BrowserFrame url={url}>
        <Image src={desktop} alt={alt} width={1600} height={1000} priority sizes="(min-width: 1024px) 40vw, 90vw" className="aspect-[16/10] h-auto w-full object-cover object-top" />
      </BrowserFrame>
      {mobile && (
        <div className="absolute bottom-0 left-0 w-[27%] overflow-hidden rounded-[1.4rem] border-[5px] border-[#1d2320] bg-[#1d2320] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.7)]">
          <Image src={mobile} alt="" width={780} height={1688} sizes="20vw" className="aspect-[9/18] h-auto w-full rounded-[1rem] object-cover object-top" />
        </div>
      )}
    </div>
  );
}

/* ---------- BHP: przykładowe dane ---------- */

type Status = "picked" | "sent" | "none" | "expired";

const T = {
  pl: {
    panelUrl: "panel szkoleń BHP · biuro",
    panelTitle: "Terminy szkoleń klientów",
    filters: ["Wygasa w 30 dni · 12", "Wybrali termin · 7", "Bez odpowiedzi · 5"],
    cols: ["Klient", "Szkolenie", "Ważne do", "Status"],
    rows: [
      ["Firma budowlana · 8 os.", "Okresowe: stanowiska robotnicze", "14.01.2027", "picked", "Termin 12.01"],
      ["Hurtownia · 14 os.", "Okresowe: pracownicy biurowi", "21.01.2027", "sent", "Przypomnienie 30 dni"],
      ["Biuro rachunkowe · 5 os.", "Okresowe: kadra kierownicza", "02.02.2027", "none", "Do kontaktu"],
      ["Sklep spożywczy · 6 os.", "Pierwsza pomoc", "09.02.2027", "sent", "Przypomnienie 60 dni"],
    ] as [string, string, string, Status, string][],
    forecast: "Wygasa w ciągu 90 dni",
    forecastValue: "38 szkoleń",
    mailFrom: "Biuro szkoleń BHP",
    mailSubject: "Szkolenie okresowe BHP wygasa 14 stycznia",
    mailBody: "Dzień dobry, za 30 dni wygasa szkolenie okresowe 3 pracowników Państwa firmy. Wystarczy wybrać termin:",
    mailSlots: ["pon., 11 sty, 9:00", "wt., 12 sty, 9:00", "pt., 15 sty, 12:00"],
    mailNote: "Jeden klik potwierdza zapis. Lista uczestników trafia do biura.",
    clientUrl: "strona klienta · stan szkoleń",
    clientTitle: "Stan szkoleń BHP w Twojej firmie",
    people: [
      ["Pracownik 1 · magazyn", "Ważne do 14.01.2027", "warn"],
      ["Pracownik 2 · magazyn", "Ważne do 14.01.2027", "warn"],
      ["Pracownik 3 · biuro", "Ważne do 18.06.2031", "ok"],
      ["Kierownik", "Ważne do 03.09.2029", "ok"],
    ] as [string, string, "ok" | "warn"][],
    pickedBadge: "Termin wybrany: 12.01",
    report: "Pobierz raport do kontroli PIP (PDF)",
    caption: "Wizualizacja poglądowa na przykładowych danych. Prawdziwy panel działa u klienta, którego nie podaję z nazwy.",
    heroLabel: "Wizualizacja panelu terminów szkoleń BHP na przykładowych danych",
    sectionTitle: "Jak to wygląda w praktyce",
    shots: ["Panel biura: wszystkie terminy i statusy na jednej liście", "Przypomnienie dla klienta: wybór terminu jednym kliknięciem", "Strona klienta: stan szkoleń i raport do kontroli PIP"],
  },
  en: {
    panelUrl: "safety training panel · office",
    panelTitle: "Client training deadlines",
    filters: ["Expires in 30 days · 12", "Picked a date · 7", "No reply · 5"],
    cols: ["Client", "Training", "Valid until", "Status"],
    rows: [
      ["Construction company · 8 ppl", "Periodic: manual workers", "14 Jan 2027", "picked", "Date 12 Jan"],
      ["Wholesaler · 14 ppl", "Periodic: office staff", "21 Jan 2027", "sent", "30-day reminder"],
      ["Accounting firm · 5 ppl", "Periodic: managers", "02 Feb 2027", "none", "Follow up"],
      ["Grocery store · 6 ppl", "First aid", "09 Feb 2027", "sent", "60-day reminder"],
    ] as [string, string, string, Status, string][],
    forecast: "Expiring within 90 days",
    forecastValue: "38 trainings",
    mailFrom: "Safety training office",
    mailSubject: "Periodic safety training expires on 14 January",
    mailBody: "Hello, in 30 days the periodic training of 3 of your employees expires. Just pick a date:",
    mailSlots: ["Mon, 11 Jan, 9:00", "Tue, 12 Jan, 9:00", "Fri, 15 Jan, 12:00"],
    mailNote: "One click confirms the booking. The attendee list goes to the office.",
    clientUrl: "client page · training status",
    clientTitle: "Safety training status in your company",
    people: [
      ["Employee 1 · warehouse", "Valid until 14 Jan 2027", "warn"],
      ["Employee 2 · warehouse", "Valid until 14 Jan 2027", "warn"],
      ["Employee 3 · office", "Valid until 18 Jun 2031", "ok"],
      ["Manager", "Valid until 03 Sep 2029", "ok"],
    ] as [string, string, "ok" | "warn"][],
    pickedBadge: "Date picked: 12 Jan",
    report: "Download inspection report (PDF)",
    caption: "Illustrative visualisation with sample data. The real panel runs at a client I don't name.",
    heroLabel: "Visualisation of the safety training deadline panel with sample data",
    sectionTitle: "What it looks like in practice",
    shots: ["Office panel: all deadlines and statuses in one list", "Client reminder: pick a date with one click", "Client page: training status and inspection report"],
  },
};

const statusStyle: Record<Status, string> = {
  picked: "bg-[#dcf5e7] text-[#11663b]",
  sent: "bg-[#e6eefc] text-[#2a4f9a]",
  none: "bg-[#fdf0d9] text-[#8a5a00]",
  expired: "bg-[#fde2e0] text-[#9b2c22]",
};

const COLS_COMPACT = "grid-cols-[1.1fr_1fr] sm:grid-cols-[1.3fr_0.8fr_1fr]";
const COLS_FULL = "grid-cols-[1.1fr_1fr] sm:grid-cols-[1.25fr_1.35fr_0.8fr_1fr]";

export function BhpPanelMock({ lang, compact = false }: { lang: SiteLang; compact?: boolean }) {
  const t = T[lang];
  return (
    <BrowserFrame url={t.panelUrl}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] text-[#1f2622]" aria-hidden="true">
        <div className="hidden w-11 flex-col items-center gap-3 border-r border-black/[0.06] bg-white/70 py-4 sm:flex">
          <span className="h-6 w-6 rounded-md bg-[#3fd68a]" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-5 w-5 rounded ${i === 0 ? "bg-[#1f2622]/80" : "bg-black/10"}`} />
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-[15px] font-bold leading-tight">{t.panelTitle}</p>
            <div className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-right shadow-sm">
              <p className="text-[10px] leading-tight text-[#6b746f]">{t.forecast}</p>
              <p className="text-[13px] font-bold leading-tight text-[#11663b]">{t.forecastValue}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {t.filters.map((f, i) => (
              <span key={f} className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${i === 0 ? "bg-[#1f2622] text-white" : "bg-white text-[#3d4541] shadow-sm"}`}>
                {f}
              </span>
            ))}
          </div>
          <div className="mt-3 overflow-hidden rounded-lg bg-white shadow-sm">
            <div className={`grid ${compact ? COLS_COMPACT : COLS_FULL} gap-2 border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-[#6b746f]`}>
              <span>{t.cols[0]}</span>
              {!compact && <span className="hidden sm:block">{t.cols[1]}</span>}
              <span className="hidden sm:block">{t.cols[2]}</span>
              <span>{t.cols[3]}</span>
            </div>
            {t.rows.map(([client, training, date, status, label]) => (
              <div key={client} className={`grid ${compact ? COLS_COMPACT : COLS_FULL} items-center gap-2 border-b border-black/[0.04] px-3 py-2.5 text-[11.5px] last:border-0`}>
                <span className="truncate font-semibold">{client}</span>
                {!compact && <span className="hidden truncate text-[#4f5853] sm:block">{training}</span>}
                <span className="hidden tabular-nums text-[#4f5853] sm:block">{date}</span>
                <span className={`max-w-full justify-self-start truncate rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${statusStyle[status]}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function BhpMailMock({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  return (
    <div className="h-full overflow-hidden rounded-xl border border-ink/15 bg-white text-[#1f2622] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]" aria-hidden="true">
      <div className="border-b border-black/[0.07] bg-[#f4f6f5] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3fd68a] text-[11px] font-bold text-[#0a0c0b]">BHP</span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold">{t.mailFrom}</p>
            <p className="truncate text-[11px] text-[#6b746f]">{t.mailSubject}</p>
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[12px] leading-relaxed text-[#3d4541]">{t.mailBody}</p>
        <div className="mt-3 grid gap-2">
          {t.mailSlots.map((slot, i) => (
            <span key={slot} className={`rounded-lg px-3 py-2 text-center text-[12px] font-semibold ${i === 1 ? "bg-[#3fd68a] text-[#0a0c0b]" : "border border-black/10 text-[#1f2622]"}`}>
              {slot}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-[#6b746f]">{t.mailNote}</p>
      </div>
    </div>
  );
}

function BhpClientMock({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  return (
    <BrowserFrame url={t.clientUrl} className="h-full">
      <div className="p-4 text-[#1f2622]" aria-hidden="true">
        <p className="text-[13.5px] font-bold">{t.clientTitle}</p>
        <span className="mt-2 inline-block rounded-full bg-[#dcf5e7] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#11663b]">{t.pickedBadge}</span>
        <ul className="mt-3 overflow-hidden rounded-lg bg-white shadow-sm">
          {t.people.map(([who, until, state]) => (
            <li key={who} className="flex items-center justify-between gap-2 border-b border-black/[0.05] px-3 py-2 text-[11.5px] last:border-0">
              <span className="flex min-w-0 items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${state === "ok" ? "bg-[#28b26b]" : "bg-[#e9a400]"}`} />
                <span className="truncate font-medium">{who}</span>
              </span>
              <span className="shrink-0 tabular-nums text-[#5d6662]">{until}</span>
            </li>
          ))}
        </ul>
        <span className="mt-3 block rounded-lg bg-[#1f2622] px-3 py-2 text-center text-[11.5px] font-semibold text-white">{t.report}</span>
      </div>
    </BrowserFrame>
  );
}

export function BhpHeroVisual({ lang }: { lang: SiteLang }) {
  return (
    <figure role="img" aria-label={T[lang].heroLabel} className="relative">
      <BhpPanelMock lang={lang} compact />
      <figcaption className="mt-3 text-xs leading-relaxed text-muted">{T[lang].caption}</figcaption>
    </figure>
  );
}

export function BhpScreens({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const items = [<BhpPanelMock key="p" lang={lang} />, <BhpMailMock key="m" lang={lang} />, <BhpClientMock key="c" lang={lang} />];
  return (
    <div>
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        {items.map((node, i) => (
          <figure key={t.shots[i]} className={`flex flex-col ${i === 0 ? "md:col-span-2" : ""}`}>
            <div className="flex-1">{node}</div>
            <figcaption className="mt-3 text-sm leading-snug text-ink-soft">{t.shots[i]}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted">{t.caption}</p>
    </div>
  );
}
