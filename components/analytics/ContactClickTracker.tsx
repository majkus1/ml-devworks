"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Mierzy kliknięcia w telefon i e-mail na całej stronie (zdarzenie contact_click). */
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href^='tel:'], a[href^='mailto:']") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      track("contact_click", { method: link.protocol === "tel:" ? "phone" : "email" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
