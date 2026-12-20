"use client";

import { useState, useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getAlternateLangPath } from "@/lib/i18n-routes";
import { HOLD_NAV_EVENT, scrollToSection } from "@/lib/nav-scroll";
import { ArrowRightIcon } from "@/components/ui/icons";
import { OFFER } from "@/lib/offer";
import { TOPIC_EVENT } from "@/lib/contact-topics";

interface NavbarProps {
  lang?: "pl" | "en";
}

const SECTION_IDS = ["realizations", "pricing", "client-reviews", "contact"] as const;

function getActiveNavItem(pathname: string | null): string {
  if (!pathname) return "";

  if (pathname === "/blog" || pathname === "/en/blog" || pathname.startsWith("/blog/") || pathname.startsWith("/en/blog/")) {
    return "blog";
  }

  if (pathname === "/uslugi" || pathname === "/en/services" || pathname.startsWith("/uslugi/") || pathname.startsWith("/en/services/")) {
    return "services";
  }

  if (pathname === "/cennik" || pathname === "/en/pricing") {
    return "pricing-page";
  }

  if (pathname === "/kontakt" || pathname === "/en/contact") {
    return "contact-page";
  }

  return "";
}

export default function Navbar({ lang = "pl" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const holdNav = useRef(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isHomePage = pathname === "/" || pathname === "/en";

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection(getActiveNavItem(pathname || ""));
      return;
    }

    const updateActiveSection = () => {
      const offset = 120;
      let current = "";
      let closest = -Infinity;

      // Aktywna jest sekcja, której początek jest najbliżej nad linią menu (niezależnie od kolejności na liście).
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset && top > closest) {
          closest = top;
          current = `#${id}`;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [isHomePage, pathname]);

  useEffect(() => {
    // Zwykłe przewijanie: w dół chowa menu, w górę pokazuje. Kierunek liczony od miejsca, w którym się zmienił,
    // z tolerancją kilku pikseli — drgania przewijania na telefonie nie przełączają menu.
    const THRESHOLD = 8;
    let direction: "up" | "down" | null = null;
    let anchorY = window.scrollY;
    let holdTimer: number | undefined;

    const releaseHold = () => {
      holdNav.current = false;
      window.clearTimeout(holdTimer);
      direction = null;
      anchorY = window.scrollY;
    };

    // Przewijanie po kliknięciu linku: menu widoczne do końca przewijania (chwila bez zdarzeń scroll)
    // albo do momentu, gdy użytkownik sam zacznie przewijać.
    const hold = () => {
      holdNav.current = true;
      setIsVisible(true);
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(releaseHold, 1000);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY >= 10);

      if (holdNav.current) {
        setIsVisible(true);
        window.clearTimeout(holdTimer);
        holdTimer = window.setTimeout(releaseHold, 250);
      } else {
        const delta = currentScrollY - lastScrollY.current;
        const nextDirection = delta > 0 ? "down" : delta < 0 ? "up" : direction;
        if (nextDirection !== direction) {
          direction = nextDirection;
          anchorY = lastScrollY.current;
        }

        if (currentScrollY < 10 || (direction === "up" && anchorY - currentScrollY > THRESHOLD)) {
          setIsVisible(true);
        } else if (direction === "down" && currentScrollY - anchorY > THRESHOLD && currentScrollY > 120) {
          setIsVisible(false);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    // Każdy link do sekcji na tej samej stronie (menu, przyciski, stopka): treść sekcji ląduje tuż pod menu.
    // Przewijanie startuje dwie klatki później, gdy menu na telefonie zdąży się zamknąć i odblokować stronę.
    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href*='#']") : null;
      if (!(link instanceof HTMLAnchorElement) || !link.hash || link.target || link.pathname !== window.location.pathname) return;
      const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!section) return;
      e.preventDefault();
      hold();
      // Adres w pasku odpowiada sekcji (da się go skopiować, „wstecz” wraca do poprzedniego miejsca).
      // Link z tematem formularza (?temat=…) przekazuje go formularzowi na tej samej stronie.
      const nextUrl = `${link.search || window.location.search}${link.hash}`;
      if (`${window.location.search}${window.location.hash}` !== nextUrl) window.history.pushState(null, "", nextUrl);
      if (link.search) window.dispatchEvent(new Event(TOPIC_EVENT));
      // e.detail === 0: aktywacja klawiaturą (Enter) — fokus przechodzi do sekcji.
      const viaKeyboard = e.detail === 0;
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(section, { focus: viaKeyboard })));
    };

    // Ręczne przewijanie (kółko, ruch palcem, klawisze) kończy trzymanie menu; samo stuknięcie w link nie.
    const userInput = ["wheel", "touchmove", "keydown"];
    const onUserInput = () => {
      if (holdNav.current) releaseHold();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener(HOLD_NAV_EVENT, hold);
    document.addEventListener("click", handleClick, true);
    for (const type of userInput) window.addEventListener(type, onUserInput, { passive: true });
    return () => {
      window.clearTimeout(holdTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener(HOLD_NAV_EVENT, hold);
      document.removeEventListener("click", handleClick, true);
      for (const type of userInput) window.removeEventListener(type, onUserInput);
    };
  }, []);

  // Stan menu → <html data-menu="open">; wygląd, animacje i blokada przewijania są w CSS (globals.css).
  // Przy starcie przejmujemy stan od skryptu z lib/mobile-menu.ts (gdy ktoś otworzył menu przed wczytaniem strony).
  const menuSynced = useRef(false);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!menuSynced.current) {
      menuSynced.current = true;
      (window as Window & { __mldNavReady?: boolean }).__mldNavReady = true;
      if (root.dataset.menu === "open") {
        setIsMobileMenuOpen(true);
        return;
      }
    }
    if (isMobileMenuOpen) root.dataset.menu = "open";
    else delete root.dataset.menu;
  }, [isMobileMenuOpen]);

  useLayoutEffect(() => () => void delete document.documentElement.dataset.menu, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    const homePath = isEnglish ? "/en" : "/";

    // Na stronie głównej przewija wspólny nasłuch kliknięć (handleClick wyżej); tu tylko zamykamy menu.
    if (!isHomePage) {
      (window as Window & { __pendingHash?: string }).__pendingHash = href;
      window.location.href = `${homePath}${href}`;
    }

    setIsMobileMenuOpen(false);
  };

  const navItems = {
    pl: [
      { href: "/uslugi", label: "Usługi", key: "services" },
      // Ceny: osobna strona z pełnym cennikiem (wcześniej kotwica #pricing na głównej, sekcja nadal tam jest).
      { href: "/cennik", label: "Ceny", key: "pricing-page" },
      { href: "#realizations", label: "Realizacje", key: "#realizations" },
      { href: "#client-reviews", label: "Opinie", key: "#client-reviews" },
      { href: "/blog", label: "Blog", key: "blog" },
      { href: "/kontakt", label: "Kontakt", key: "contact-page" },
    ],
    en: [
      { href: "/en/services", label: "Services", key: "services" },
      { href: "/en/pricing", label: "Pricing", key: "pricing-page" },
      { href: "#realizations", label: "Work", key: "#realizations" },
      { href: "#client-reviews", label: "Reviews", key: "#client-reviews" },
      { href: "/en/blog", label: "Blog", key: "blog" },
      { href: "/en/contact", label: "Contact", key: "contact-page" },
    ],
  };

  const items = navItems[lang];
  const contactHref = isEnglish ? "/en/contact" : "/kontakt";
  const ctaLabel = OFFER[lang].ctaNav;
  // Przycisk w menu prowadzi prosto do formularza (na głównej: sekcja #contact, na podstronach: /kontakt#contact).
  const ctaHref = isHomePage ? "#contact" : `${contactHref}#contact`;

  const resolveHref = (href: string) => {
    if (href.startsWith("/")) return href;
    const homePath = isEnglish ? "/en" : "/";
    return isHomePage ? href : `${homePath}${href}`;
  };

  // Kolejność wjazdu pozycji menu (opóźnienie dla .mobile-menu-item w globals.css).
  const menuRevealDelay = (index: number) => ({ "--d": `${30 + index * 28}ms` }) as CSSProperties;

  return (
    <>
      <nav
        className={`site-nav fixed left-0 right-0 top-0 z-50 transition-[transform,background-color,border-color] duration-200 ease-out ${isVisible || isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"} ${
          isMobileMenuOpen
            ? "border-b border-transparent bg-background"
            : isScrolled
              ? "border-b border-ink/[0.07] bg-paper/95"
              : "border-b border-transparent bg-transparent"
        }`}
        role="navigation"
        aria-label={lang === "pl" ? "Główne menu nawigacyjne" : "Main navigation menu"}
      >
        <div className="container-site">
          <div className="flex h-16 items-center justify-between md:h-[72px]">
            <Link
              href={isEnglish ? "/en" : "/"}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative z-50 flex shrink-0 items-center"
              aria-label={lang === "pl" ? "Przejdź do strony głównej" : "Go to homepage"}
            >
              <Image
                src="/primary-on-transparent-logo.webp"
                alt="ML DevWorks Logo"
                width={190}
                height={53}
                priority
                className="h-auto w-[172px] transition-opacity hover:opacity-80 sm:w-[178px]"
              />
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {items.map((item) => {
                const isPageLink = item.href.startsWith("/");
                const isActive = activeSection === item.key || (item.key === "contact-page" && activeSection === "#contact");
                const className = `relative rounded-lg px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`;
                const indicator = isActive ? (
                  <span className="absolute inset-x-3.5 -bottom-[1px] h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0" aria-hidden="true" />
                ) : null;

                if (isPageLink) {
                  return (
                    <Link key={item.href} href={item.href} className={className} aria-current={isActive ? "page" : undefined}>
                      {item.label}
                      {indicator}
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.href}
                    href={resolveHref(item.href)}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={className}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {item.label}
                    {indicator}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={getAlternateLangPath(pathname || "/")}
                className="hidden rounded-lg px-3 py-2 text-xs font-semibold tracking-wider text-muted transition-colors hover:text-ink sm:inline-flex"
                aria-label={isEnglish ? "Przełącz na język polski" : "Switch to English"}
                hrefLang={isEnglish ? "pl" : "en"}
              >
                {isEnglish ? "PL" : "EN"}
              </Link>
              <Link href={ctaHref} data-cta="nav" className="btn-primary hidden !px-4 !py-2.5 !text-sm sm:inline-flex">
                {ctaLabel}
                <ArrowRightIcon size={16} />
              </Link>

              <button
                className="relative z-50 flex h-10 w-10 touch-manipulation select-none items-center justify-center rounded-lg border border-ink/10 bg-ink/[0.04] transition-[transform,background-color] duration-100 [-webkit-tap-highlight-color:transparent] active:scale-[0.92] active:bg-ink/[0.12] lg:hidden"
                onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                data-menu-toggle
                aria-label={isMobileMenuOpen ? (lang === "pl" ? "Zamknij menu" : "Close menu") : lang === "pl" ? "Otwórz menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {/* Trzy kreski → „X”: transformacje w CSS (.burger-line), sterowane atrybutem data-menu na <html>. */}
                <span className="relative block h-3.5 w-5" aria-hidden="true">
                  <span className="burger-line burger-line-top absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-ink" />
                  <span className="burger-line burger-line-middle absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-ink" />
                  <span className="burger-line burger-line-bottom absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-ink" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu na telefonie: zawsze w DOM, otwierane samym CSS (.mobile-menu w globals.css). Tło pojawia się płynnie,
          a pozycje wjeżdżają kolejno od góry; zamykanie jest krótsze i bez opóźnień. */}
      <div className="mobile-menu fixed inset-0 z-40 bg-background lg:hidden" data-mobile-menu aria-hidden={!isMobileMenuOpen}>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(0,255,136,0.09),transparent)]"
          aria-hidden="true"
        />
        <div className="container-site relative flex h-full flex-col pb-8 pt-20">
          <ul className="flex flex-col">
            {items.map((item, index) => {
              const isPageLink = item.href.startsWith("/");
              const isActive = activeSection === item.key || (item.key === "contact-page" && activeSection === "#contact");
              const className = `flex items-center justify-between border-b border-ink/[0.07] py-4 font-display text-2xl font-medium transition-colors ${
                isActive ? "text-primary" : "text-ink active:text-primary"
              }`;
              return (
                <li key={item.href} className="mobile-menu-item" style={menuRevealDelay(index)}>
                  {isPageLink ? (
                    <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className={className} aria-current={isActive ? "page" : undefined} tabIndex={isMobileMenuOpen ? 0 : -1}>
                      {item.label}
                      <ArrowRightIcon size={20} className="text-faint" />
                    </Link>
                  ) : (
                    <a href={resolveHref(item.href)} onClick={(e) => handleLinkClick(e, item.href)} className={className} tabIndex={isMobileMenuOpen ? 0 : -1}>
                      {item.label}
                      <ArrowRightIcon size={20} className="text-faint" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mobile-menu-item mt-auto flex flex-col gap-3" style={menuRevealDelay(items.length)}>
            <Link href={ctaHref} data-cta="nav_mobile" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full" tabIndex={isMobileMenuOpen ? 0 : -1}>
              {ctaLabel}
              <ArrowRightIcon size={18} />
            </Link>
            <div className="flex items-center justify-between text-sm text-muted">
              <a href="tel:+48516598792" className="hover:text-ink" tabIndex={isMobileMenuOpen ? 0 : -1}>
                +48 516 598 792
              </a>
              <Link
                href={getAlternateLangPath(pathname || "/")}
                hrefLang={isEnglish ? "pl" : "en"}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg border border-ink/10 px-3 py-1.5 font-semibold text-ink-soft hover:text-ink"
                aria-label={isEnglish ? "Przełącz na język polski" : "Switch to English"}
                tabIndex={isMobileMenuOpen ? 0 : -1}
              >
                {isEnglish ? "Polski" : "English"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
