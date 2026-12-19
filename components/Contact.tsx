"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import BookingCalendar from "./BookingCalendar";
import { LinkedInIcon } from "@/components/ui/icons";
import { LINKEDIN_URL } from "@/lib/profile";
import { track } from "@/lib/analytics";
import { OFFER } from "@/lib/offer";
import { CONTACT_TOPICS, TOPIC_EVENT, topicFromSearch, type ContactTopic } from "@/lib/contact-topics";

interface ContactProps {
  lang?: "pl" | "en";
  /** Wersja skrócona (strona główna): bez boxa o prototypie i kalendarza. */
  compact?: boolean;
}

type Status = "idle" | "success" | "error";
type ErrorKind = "validation" | "rate_limit" | "server" | "network";
type FieldErrors = Partial<Record<"email" | "description", string>>;

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

export default function Contact({ lang = "pl", compact = false }: ContactProps) {
  const [formData, setFormData] = useState({ email: "", description: "", budget: "" });
  const [topic, setTopic] = useState<ContactTopic | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<Status>("idle");
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const submittingRef = useRef(false);
  const startedRef = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const isPl = lang === "pl";
  const offer = OFFER[lang];

  const t = isPl
    ? {
        title: "Opisz proces, który chcesz uprościć",
        subtitle: "Automatyzacja, integracja, raport, aplikacja albo naprawa istniejącego projektu. Wystarczy kilka zdań.",
        role: "Programista i analityk biznesowy",
        email: "Twój e-mail",
        emailPlaceholder: "twoj@email.com",
        description: "Co chcesz uprościć?",
        descriptionPlaceholder: "Np. codziennie przenosimy 30 zamówień z e-maili do Excela. Chcemy sprawdzać tylko wyjątki.",
        descriptionHelp: "Wystarczą 2–3 zdania. Pomiń dane klientów, hasła i informacje poufne.",
        budget: "Szacunkowy budżet (opcjonalnie)",
        budgetPlaceholder: "np. 5 000–10 000 zł",
        submit: "Wyślij opis procesu",
        submitting: "Wysyłanie…",
        topicLabel: "Temat",
        topicRemove: "Usuń temat",
        success: "Dziękuję, opis dotarł. Potwierdzenie wysłałem na podany e-mail.",
        errors: {
          emailEmpty: "Podaj adres e-mail, na który mam odpowiedzieć.",
          emailInvalid: "Sprawdź adres e-mail, np. jan@firma.pl.",
          descriptionEmpty: "Opisz w 2–3 zdaniach, co chcesz uprościć.",
          validation: "Popraw zaznaczone pola i wyślij ponownie.",
          rate_limit: "Za dużo prób w krótkim czasie. Spróbuj za kilka minut albo napisz na office@ml-devworks.com.",
          server: "Nie udało się wysłać. Twój opis został w formularzu — spróbuj ponownie albo napisz na office@ml-devworks.com lub zadzwoń: +48 516 598 792.",
          network: "Brak połączenia. Twój opis został w formularzu — spróbuj ponownie za chwilę.",
        },
        privacy: "Wiadomość trafia bezpośrednio do mnie (Michał Lipka, ML DevWorks). Na podany adres wyślę potwierdzenie i odpowiedź.",
        nextTitle: "Co dzieje się po wysłaniu",
        nextSteps: [
          "Czytam opis i w razie potrzeby dopytuję mailem.",
          "W 2–5 dni wracam z propozycją rozwiązania. Gdy da się ją pokazać na prostym przykładzie, przygotowuję bezpłatny prototyp.",
          "Ty decydujesz, czy idziemy dalej — bez zobowiązań.",
        ],
        prototypeTitle: "Kiedy przygotowuję bezpłatny prototyp",
        prototypeText:
          "Gdy rozwiązanie da się pokazać na prostym przykładzie, np. na kilku Twoich zapytaniach, fakturach albo plikach. Przy większych systemach zaczynam od propozycji zakresu i ceny, a prototyp powstaje w ramach wdrożenia.",
        formLabel: "Formularz kontaktowy",
      }
    : {
        title: "Describe the process you want to simplify",
        subtitle: "Automation, an integration, a report, an app, or fixing an existing project. A few sentences are enough.",
        role: "Developer and business analyst",
        email: "Your email",
        emailPlaceholder: "you@company.com",
        description: "What do you want to simplify?",
        descriptionPlaceholder: "E.g. every day we copy 30 orders from emails into a spreadsheet. We only want to check the exceptions.",
        descriptionHelp: "2–3 sentences are enough. Leave out customer data, passwords, and confidential information.",
        budget: "Estimated budget (optional)",
        budgetPlaceholder: "e.g. PLN 5,000–10,000",
        submit: "Send process description",
        submitting: "Sending…",
        topicLabel: "Topic",
        topicRemove: "Remove topic",
        success: "Thank you, your description arrived. I've sent a confirmation to your email.",
        errors: {
          emailEmpty: "Enter the email address I should reply to.",
          emailInvalid: "Check the email address, e.g. john@company.com.",
          descriptionEmpty: "Describe in 2–3 sentences what you want to simplify.",
          validation: "Fix the highlighted fields and send again.",
          rate_limit: "Too many attempts in a short time. Try again in a few minutes or email office@ml-devworks.com.",
          server: "Sending failed. Your description is still in the form — try again, email office@ml-devworks.com, or call +48 516 598 792.",
          network: "No connection. Your description is still in the form — try again in a moment.",
        },
        privacy: "Your message goes directly to me (Michał Lipka, ML DevWorks). I'll send a confirmation and my reply to the address you give.",
        nextTitle: "What happens next",
        nextSteps: [
          "I read your description and ask follow-up questions by email if needed.",
          "Within 2–5 days I come back with a proposed solution. If it can be shown on a simple example, I build a free prototype.",
          "You decide whether we continue — no commitment.",
        ],
        prototypeTitle: "When I build a free prototype",
        prototypeText:
          "When the solution can be shown on a simple example, e.g. a few of your enquiries, invoices, or files. For larger systems I start with a proposed scope and price, and the prototype is part of the implementation.",
        formLabel: "Contact form",
      };

  // Temat z adresu (?temat=… / ?topic=…) przy wejściu i po kliknięciu karty z tematem na tej samej stronie.
  const readTopic = useCallback(() => {
    const fromUrl = topicFromSearch(window.location.search);
    if (fromUrl) setTopic(fromUrl);
  }, []);
  useEffect(() => {
    readTopic();
    window.addEventListener(TOPIC_EVENT, readTopic);
    window.addEventListener("popstate", readTopic);
    return () => {
      window.removeEventListener(TOPIC_EVENT, readTopic);
      window.removeEventListener("popstate", readTopic);
    };
  }, [readTopic]);

  const removeTopic = () => {
    setTopic(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("temat");
    url.searchParams.delete("topic");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const email = formData.email.trim();
    if (!email) errors.email = t.errors.emailEmpty;
    else if (!EMAIL_RE.test(email)) errors.email = t.errors.emailInvalid;
    if (!formData.description.trim()) errors.description = t.errors.descriptionEmpty;
    return errors;
  };

  const fail = (kind: ErrorKind) => {
    setSubmitStatus("error");
    setErrorKind(kind);
    track("form_error", { channel: kind });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return; // podwójne kliknięcie / Enter

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      fail("validation");
      (errors.email ? emailRef : descriptionRef).current?.focus();
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorKind(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, topic, lang }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        track("generate_lead", { channel: "form", ...(topic ? { service: CONTACT_TOPICS[topic].service } : {}) });
        setFormData({ email: "", description: "", budget: "" });
        setTopic(null);
        startedRef.current = false;
      } else {
        // Treść zostaje w formularzu przy każdym błędzie.
        fail(response.status === 429 ? "rate_limit" : response.status === 400 ? "validation" : "server");
      }
    } catch {
      fail("network");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!startedRef.current) {
      startedRef.current = true;
      track("form_start", { channel: "form" });
    }
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FieldErrors]) setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    if (submitStatus !== "idle") setSubmitStatus("idle");
  };

  const inputClass =
    "w-full rounded-xl border bg-background/70 px-4 py-3 text-base text-ink placeholder:text-muted transition-colors focus:border-primary/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";
  const borderFor = (field: keyof FieldErrors) => (fieldErrors[field] ? "border-red-400/80" : "border-ink/10");

  return (
    <section id="contact" className="section-y relative scroll-mt-24 overflow-hidden" style={{ scrollMarginTop: "100px" }} aria-labelledby="contact-heading">
      <div className="container-site relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <h2 id="contact-heading" className="section-heading">
              {t.title}
            </h2>
            <p className="section-lead mt-4">{t.subtitle}</p>

            <address className="card mt-8 not-italic">
              <div className="flex items-center gap-4 border-b border-ink/[0.08] pb-5">
                <Image src="/ja-avatar.webp" alt="Michał Lipka" width={56} height={56} className="h-14 w-14 rounded-full border border-ink/15 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">Michał Lipka</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-ink/[0.04] text-[#0a66c2] transition-colors hover:border-[#0a66c2]/60 hover:bg-paper"
                  aria-label={isPl ? "Profil Michała Lipki na LinkedIn" : "Michał Lipka on LinkedIn"}
                  title="LinkedIn"
                >
                  <LinkedInIcon size={18} />
                </a>
              </div>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                <li>
                  <a href="mailto:office@ml-devworks.com" className="flex items-center gap-3 text-ink transition-colors hover:text-primary">
                    <span className="icon-tile !h-9 !w-9 !rounded-lg">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                    </span>
                    office@ml-devworks.com
                  </a>
                </li>
                <li>
                  <a href="tel:+48516598792" className="flex items-center gap-3 text-ink transition-colors hover:text-primary">
                    <span className="icon-tile !h-9 !w-9 !rounded-lg">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </svg>
                    </span>
                    +48 516 598 792
                  </a>
                </li>
                <li className="flex items-center gap-3 text-ink-soft">
                  <span className="icon-tile !h-9 !w-9 !rounded-lg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </span>
                  Rynek Główny 34/15, 31-010 Kraków
                </li>
              </ul>
            </address>

            <div className="mt-8">
              <h3 className="font-sans text-base font-semibold text-ink">{t.nextTitle}</h3>
              <ol className="mt-4 space-y-3">
                {t.nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[0.95rem] text-ink-soft">
                    <span className="font-display text-base font-bold text-primary">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {!compact && (
              <div className="card-accent mt-8">
                <h3 className="font-sans text-lg font-semibold text-ink">{t.prototypeTitle}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{t.prototypeText}</p>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="h-fit space-y-5 rounded-2xl border border-ink/10 bg-ink/[0.03] p-6 shadow-card md:p-8"
            aria-label={t.formLabel}
            noValidate
          >
            {topic && (
              <p className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                {t.topicLabel}:
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 py-1 pl-3 pr-1.5 font-medium text-ink">
                  {CONTACT_TOPICS[topic][lang]}
                  <button
                    type="button"
                    onClick={removeTopic}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/10 hover:text-ink"
                    aria-label={`${t.topicRemove}: ${CONTACT_TOPICS[topic][lang]}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </span>
              </p>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                {t.email}
              </label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={`${inputClass} ${borderFor("email")}`}
                placeholder={t.emailPlaceholder}
                aria-required="true"
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
              />
              {fieldErrors.email && (
                <p id="email-error" className="mt-1.5 text-sm text-red-300">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-ink">
                {t.description}
              </label>
              <textarea
                ref={descriptionRef}
                id="description"
                name="description"
                required
                rows={6}
                value={formData.description}
                onChange={handleChange}
                className={`${inputClass} ${borderFor("description")} resize-none`}
                placeholder={t.descriptionPlaceholder}
                aria-required="true"
                aria-invalid={fieldErrors.description ? true : undefined}
                aria-describedby={`description-help${fieldErrors.description ? " description-error" : ""}`}
              />
              <p id="description-help" className="mt-1.5 text-sm text-muted">
                {t.descriptionHelp}
              </p>
              {fieldErrors.description && (
                <p id="description-error" className="mt-1 text-sm text-red-300">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="budget" className="mb-2 block text-sm font-medium text-ink">
                {t.budget}
              </label>
              <input
                type="text"
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`${inputClass} border-ink/10`}
                placeholder={t.budgetPlaceholder}
              />
            </div>

            {/* Komunikaty dopiero po próbie wysłania (nie przy pierwszym wejściu na stronę). */}
            <div aria-live="polite" aria-atomic="true">
              {submitStatus === "success" && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-primary/50 bg-primary/10 p-4 text-primary" role="status">
                  {t.success}
                </motion.p>
              )}
              {submitStatus === "error" && errorKind && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-red-500/60 bg-red-500/10 p-4 text-red-300" role="alert">
                  {t.errors[errorKind]}
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              className="btn-primary w-full !py-4 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isSubmitting ? t.submitting : t.submit}
            </button>
            <p className="text-sm leading-relaxed text-muted">{offer.rule}</p>
            <p className="text-xs leading-relaxed text-muted">{t.privacy}</p>
          </form>
        </div>

        {!compact && <BookingCalendar lang={lang} />}
      </div>
    </section>
  );
}
