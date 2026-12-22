"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { COOKIE_CONSENT_EVENT } from "@/components/ai-assistant/AiAssistantFloating";

interface CookieBannerProps {
  lang?: "pl" | "en";
}

export default function CookieBanner({ lang = "pl" }: CookieBannerProps) {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const currentLang = isEnglish ? "en" : "pl";
  
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Sprawdź czy użytkownik już wyraził zgodę
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    } else {
      // Wczytaj zapisane preferencje
      try {
        const savedPreferences = JSON.parse(consent);
        updateConsent(savedPreferences);
      } catch (e) {
        setIsVisible(true);
      }
    }
  }, []);

  const updateConsent = (prefs: { analytics: boolean }) => {
    // Google Consent Mode v2
    if (typeof window !== "undefined") {
      const dataLayer = (window as any).dataLayer || [];
      
      // Aktualizuj Consent Mode przez dataLayer (działa z GTM i GA)
      dataLayer.push({
        event: "consent",
        command: "update",
        analytics_storage: prefs.analytics ? "granted" : "denied",
        ad_storage: "denied", // Zawsze denied - nie używamy reklam
        ad_user_data: "denied", // Zawsze denied - nie używamy reklam
        ad_personalization: "denied", // Zawsze denied - nie używamy reklam
      });
      
      // Jeśli gtag jest dostępny, użyj go również
      if (typeof (window as any).gtag === "function") {
        (window as any).gtag("consent", "update", {
          analytics_storage: prefs.analytics ? "granted" : "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
      }
    }
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      analytics: true,
    };
    localStorage.setItem("cookie-consent", JSON.stringify(allAccepted));
    updateConsent(allAccepted);
    setIsVisible(false);
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

  const handleRejectAll = () => {
    const rejected = {
      analytics: false,
    };
    localStorage.setItem("cookie-consent", JSON.stringify(rejected));
    updateConsent(rejected);
    setIsVisible(false);
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

  const texts = {
    pl: {
      title: "Używamy plików cookie",
      description: "Ta strona używa plików cookie do analizy ruchu na stronie, aby poprawić Twoje doświadczenie.",
      acceptAll: "Akceptuj",
      rejectAll: "Odrzuć",
    },
    en: {
      title: "We use cookies",
      description: "This website uses cookies to analyze website traffic and improve your experience.",
      acceptAll: "Accept",
      rejectAll: "Reject",
    },
  };

  const t = texts[currentLang];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-[100] p-3 md:p-4"
      >
        <div className="mx-auto flex max-w-site flex-col gap-3 rounded-xl border border-ink/20 bg-background-lighter px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:py-3">
          <div className="md:flex md:items-baseline md:gap-3">
            <h3 className="shrink-0 text-base font-semibold text-ink">
              {t.title}
            </h3>
            <p className="text-sm leading-snug text-ink-soft">
              {t.description}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              onClick={handleRejectAll}
              className="min-h-11 flex-1 rounded-lg border border-ink/30 px-5 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-ink/60 md:flex-none"
            >
              {t.rejectAll}
            </button>
            <button
              onClick={handleAcceptAll}
              className="min-h-11 flex-1 rounded-lg bg-primary px-5 text-[0.9375rem] font-semibold text-paper transition-colors hover:bg-primary-light md:flex-none"
            >
              {t.acceptAll}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

