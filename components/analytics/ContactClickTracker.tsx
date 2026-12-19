"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Jeden nasłuch kliknięć na całej stronie (bez treści, bez adresów):
 * - contact_click: telefon i e-mail osobno (channel: phone | email),
 * - cta_click: wejście do formularza z elementu oznaczonego data-cta="<sekcja>" (placement),
 * - case_open: link do pełnego opisu realizacji (channel: page). Galerie liczą się osobno (channel: gallery).
 */
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const contact = target.closest("a[href^='tel:'], a[href^='mailto:']");
      if (contact instanceof HTMLAnchorElement) {
        track("contact_click", { channel: contact.protocol === "tel:" ? "phone" : "email" });
        return;
      }

      const cta = target.closest("[data-cta]");
      if (cta instanceof HTMLElement && cta.dataset.cta) {
        track("cta_click", { placement: cta.dataset.cta, ...(cta.dataset.service ? { service: cta.dataset.service } : {}) });
      }

      const link = target.closest("a[href]");
      if (link instanceof HTMLAnchorElement && /^\/(en\/case-studies|realizacje)\/[a-z0-9-]+\/?$/.test(link.pathname)) {
        track("case_open", { channel: "page" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
