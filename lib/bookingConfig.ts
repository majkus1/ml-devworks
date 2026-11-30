/**
 * Terminy bezpłatnych konsultacji (30 min), liczone zawsze w czasie polskim (Europe/Warsaw),
 * niezależnie od strefy serwera i przeglądarki.
 *
 * - pon–pt, sloty co 30 min od 16:00, ostatnie spotkanie 19:30–20:00,
 * - najwcześniej na jutro (nigdy na ten sam dzień), maksymalnie 30 dni w przód,
 * - bez polskich świąt ustawowo wolnych i dni z `excludedDates` (urlop itp.).
 * Zajętość sprawdzana jest w Kalendarzu Google (lib/googleCalendar.ts).
 *
 * Plik bez importów serwerowych — używa go też komponent kalendarza w przeglądarce.
 */

export const bookingConfig = {
  timezone: "Europe/Warsaw",
  /** 1 = poniedziałek … 5 = piątek */
  availableDaysOfWeek: [1, 2, 3, 4, 5],
  firstSlot: { hour: 16, minute: 0 },
  lastSlot: { hour: 19, minute: 30 },
  meetingDuration: 30,
  /** 1 = najwcześniej jutro */
  minDaysAhead: 1,
  maxDaysInAdvance: 30,
  /** Dodatkowe dni bez konsultacji, format YYYY-MM-DD (np. urlop). */
  excludedDates: [] as string[],
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Data YYYY-MM-DD w czasie polskim dla podanej chwili. */
export function warsawDateStr(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: bookingConfig.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Niedziela Wielkanocna (algorytm Meeusa/Jonesa/Butchera). */
function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** Polskie święta ustawowo wolne (w tym Wigilia od 2025). */
function polishHolidays(year: number): Set<string> {
  const fixed = ["01-01", "01-06", "05-01", "05-03", "08-15", "11-01", "11-11", "12-24", "12-25", "12-26"].map((md) => `${year}-${md}`);
  const easter = easterSunday(year);
  return new Set([...fixed, addDays(easter, 1), addDays(easter, 60)]); // poniedziałek wielkanocny, Boże Ciało
}

/** Czy w dany dzień (YYYY-MM-DD, czas polski) można zarezerwować konsultację. */
export function isBookableDate(dateStr: string, now: Date = new Date()): boolean {
  if (!DATE_RE.test(dateStr)) return false;
  const today = warsawDateStr(now);
  if (dateStr < addDays(today, bookingConfig.minDaysAhead)) return false;
  if (dateStr > addDays(today, bookingConfig.maxDaysInAdvance)) return false;
  const dow = new Date(`${dateStr}T12:00:00Z`).getUTCDay() || 7;
  if (!bookingConfig.availableDaysOfWeek.includes(dow)) return false;
  if (bookingConfig.excludedDates.includes(dateStr)) return false;
  if (polishHolidays(Number(dateStr.slice(0, 4))).has(dateStr)) return false;
  return true;
}

/** Kolejne dni z możliwością rezerwacji, od jutra. */
export function getBookableDates(count: number, now: Date = new Date()): string[] {
  const result: string[] = [];
  let day = addDays(warsawDateStr(now), bookingConfig.minDaysAhead);
  const last = addDays(warsawDateStr(now), bookingConfig.maxDaysInAdvance);
  while (result.length < count && day <= last) {
    if (isBookableDate(day, now)) result.push(day);
    day = addDays(day, 1);
  }
  return result;
}

/** Chwila (UTC) odpowiadająca godzinie ściennej w Warszawie w danym dniu. */
function warsawTime(dateStr: string, hour: number, minute: number): Date {
  const naive = new Date(`${dateStr}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: bookingConfig.timezone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(naive);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asIfUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return new Date(naive.getTime() - (asIfUtc - naive.getTime()));
}

/** Wszystkie sloty w danym dniu (przed odjęciem zajętości z kalendarza). */
export function getSlotsForDate(dateStr: string, now: Date = new Date()): Date[] {
  if (!isBookableDate(dateStr, now)) return [];
  const { firstSlot, lastSlot, meetingDuration } = bookingConfig;
  const start = warsawTime(dateStr, firstSlot.hour, firstSlot.minute);
  const last = warsawTime(dateStr, lastSlot.hour, lastSlot.minute);
  const slots: Date[] = [];
  for (let t = start.getTime(); t <= last.getTime(); t += meetingDuration * 60_000) slots.push(new Date(t));
  return slots;
}

/** Czy slot [start, start+30 min) nachodzi na któryś z zajętych przedziałów. */
export function overlapsBusy(slot: Date, busy: { start: Date; end: Date }[]): boolean {
  const end = slot.getTime() + bookingConfig.meetingDuration * 60_000;
  return busy.some((b) => slot.getTime() < b.end.getTime() && end > b.start.getTime());
}
