"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { scrollToSection } from "@/lib/nav-scroll";
import { track } from "@/lib/analytics";
import { getBookableDates } from "@/lib/bookingConfig";

interface BookingCalendarProps {
  lang?: "pl" | "en";
}

const DAYS_TO_SHOW = 15;

function formatDateDisplay(dateStr: string, lang: "pl" | "en"): string {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString(lang === "pl" ? "pl-PL" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Europe/Warsaw",
  });
}

function formatTime(iso: string, lang: "pl" | "en"): string {
  return new Date(iso).toLocaleTimeString(lang === "pl" ? "pl-PL" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Warsaw",
  });
}

export default function BookingCalendar({ lang = "pl" }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [emailSent, setEmailSent] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const days = useMemo(() => getBookableDates(DAYS_TO_SHOW), []);
  const sectionRef = useRef<HTMLElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Po rezerwacji formularz zamienia się w krótki komunikat i strona robi się niższa —
  // na telefonie komunikat lądowałby nad ekranem. Przewiń do sekcji i ustaw na nim fokus.
  useEffect(() => {
    if (submitStatus !== "success" || !sectionRef.current) return;
    const frame = requestAnimationFrame(() => {
      if (sectionRef.current) scrollToSection(sectionRef.current);
      successRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [submitStatus]);
  const [slotsError, setSlotsError] = useState(false);

  const content = {
    pl: {
      title: "Zarezerwuj bezpłatną konsultację (30 min)",
      subtitle: "Pon–pt od 16:00, najwcześniej na jutro. Po rezerwacji dostaniesz potwierdzenie mailem, a link do Google Meet przed spotkaniem.",
      slotsError: "Nie udało się pobrać terminów. Spróbuj za chwilę albo napisz przez formularz powyżej.",
      slotTaken: "Ten termin został właśnie zajęty. Wybierz inną godzinę.",
      pickDate: "Wybierz dzień",
      pickTime: "Wybierz godzinę",
      noSlots: "Ten dzień jest już zajęty. Wybierz inny.",
      yourEmail: "Twój email",
      yourName: "Imię (opcjonalnie)",
      book: "Zarezerwuj",
      submitting: "Rezerwowanie...",
      success: "Rezerwacja potwierdzona. Potwierdzenie wysłałem na Twój email.",
      successNoEmail: "Rezerwacja zapisana w moim kalendarzu. Odezwę się mailem z linkiem do spotkania.",
      error: "Wystąpił błąd. Spróbuj ponownie.",
    },
    en: {
      title: "Book a free consultation (30 min)",
      subtitle: "Mon–Fri from 4:00 pm (Polish time), from tomorrow onwards. You'll get a confirmation by email and a Google Meet link before the call.",
      slotsError: "Couldn't load available times. Try again in a moment or use the form above.",
      slotTaken: "This slot was just taken. Please pick another time.",
      pickDate: "Pick a day",
      pickTime: "Pick a time",
      noSlots: "This day is fully booked. Please pick another.",
      yourEmail: "Your email",
      yourName: "Name (optional)",
      book: "Book",
      submitting: "Booking...",
      success: "Booking confirmed. I've sent a confirmation to your email.",
      successNoEmail: "Booking saved in my calendar. I'll email you the meeting link.",
      error: "An error occurred. Please try again.",
    },
  };

  const t = content[lang];

  const fetchSlots = async (dateStr: string) => {
    setLoadingSlots(true);
    setSlots([]);
    setSelectedSlot(null);
    setSlotsError(false);
    try {
      const res = await fetch(`/api/booking/availability?date=${dateStr}`, { cache: "no-store" });
      const data = await res.json();
      if (res.ok && Array.isArray(data.availableSlots)) {
        setSlots(data.availableSlots);
      } else {
        setSlotsError(true);
      }
    } catch {
      setSlotsError(true);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleDateClick = (dateStr: string) => {
    if (selectedDate === dateStr) {
      setSelectedDate(null);
      setSlots([]);
      setSelectedSlot(null);
      return;
    }
    setSelectedDate(dateStr);
    fetchSlots(dateStr);
  };

  const handleSlotClick = (slot: string) => {
    setSelectedSlot(slot);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !email.trim()) return;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim() || undefined,
          datetime: selectedSlot,
          lang,
        }),
      });
      if (res.status === 409 && selectedDate) {
        setSubmitStatus("error");
        setErrorMessage(t.slotTaken);
        fetchSlots(selectedDate);
        return;
      }
      const data = await res.json();
      if (res.ok && data.success) {
        setEmailSent(data.emailSent !== false);
        setSubmitStatus("success");
        track("booking", { form: "booking_calendar" });
        setSelectedDate(null);
        setSelectedSlot(null);
        setSlots([]);
        setEmail("");
        setName("");
      } else {
        setSubmitStatus("error");
        setErrorMessage(t.error);
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFlow = () => {
    setSelectedDate(null);
    setSelectedSlot(null);
    setSlots([]);
    setEmail("");
    setName("");
    setSubmitStatus("idle");
  };

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="mt-12 scroll-mt-28 rounded-xl border border-primary/25 bg-primary/[0.06] p-6 md:p-8"
    >
      <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-left text-ink">
          {lang === "pl"
            ? "Wolisz porozmawiać online?"
            : "Prefer to talk online?"}
        </h2>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-left text-primary">
          {t.title}
        </h3>
        <p className="text-base text-muted text-left mb-6" style={{ fontSize: "16px" }}>
          {t.subtitle}
        </p>

        {submitStatus === "success" ? (
          <motion.div
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 bg-primary/20 border border-primary rounded-xl outline-none"
          >
            <p className="text-primary font-semibold text-lg mb-4">{emailSent ? t.success : t.successNoEmail}</p>
            <button
              type="button"
              onClick={resetFlow}
              className="px-4 py-2 bg-primary text-paper rounded-lg hover:opacity-90 transition-opacity"
            >
              {lang === "pl" ? "Zarezerwuj inny termin" : "Book another slot"}
            </button>
          </motion.div>
        ) : (
          <>
            <p className="text-sm font-medium text-muted mb-3">{t.pickDate}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {days.map((key) => {
                const isSelected = selectedDate === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleDateClick(key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-primary text-paper"
                        : "bg-background/50 border border-primary/30 text-ink hover:border-primary"
                    }`}
                  >
                    {formatDateDisplay(key, lang)}
                  </button>
                );
              })}
            </div>

            {selectedDate && (
              <>
                <p className="text-sm font-medium text-muted mb-3">{t.pickTime}</p>
                {loadingSlots ? (
                  <p className="text-muted mb-6">{lang === "pl" ? "Ładowanie..." : "Loading..."}</p>
                ) : slotsError ? (
                  <p className="text-muted mb-6">{t.slotsError}</p>
                ) : slots.length === 0 ? (
                  <p className="text-muted mb-6">{t.noSlots}</p>
                ) : (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {slots.map((slot) => {
                      const isSelected = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleSlotClick(slot)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isSelected
                              ? "bg-primary text-paper"
                              : "bg-background/50 border border-primary/30 text-ink hover:border-primary"
                          }`}
                        >
                          {formatTime(slot, lang)}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedSlot && (
                  <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
                    <div>
                      <label htmlFor="booking-email" className="block text-sm font-medium mb-2 text-ink-soft">
                        {t.yourEmail}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-ink focus:border-primary focus:outline-none"
                        placeholder="twoj@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-name" className="block text-sm font-medium mb-2 text-ink-soft">
                        {t.yourName}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-ink focus:border-primary focus:outline-none"
                        placeholder={lang === "pl" ? "Jan Kowalski" : "John Doe"}
                      />
                    </div>
                    {submitStatus === "error" && (
                      <p className="text-red-400 text-sm">{errorMessage}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-3 bg-primary text-paper font-semibold rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
                    >
                      {isSubmitting ? t.submitting : t.book}
                    </button>
                  </form>
                )}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
