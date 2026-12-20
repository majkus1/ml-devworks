import { IBM_Plex_Sans, Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import CookieBanner from "@/components/CookieBanner";
import HashNavigationHandler from "@/components/HashNavigationHandler";
import ContactClickTracker from "@/components/analytics/ContactClickTracker";
import { AiAssistantProvider } from "@/components/ai-assistant/AiAssistantProvider";
import AiAssistantFloating from "@/components/ai-assistant/AiAssistantFloating";
import { isAiAssistantEnabled } from "@/lib/ai-assistant/openai";
import { MOBILE_MENU_BOOT_SCRIPT } from "@/lib/mobile-menu";
import { preload } from "react-dom";
import { criticalFontUrls } from "@/lib/font-preload";
import "@/app/globals.css";

/**
 * Wspólna powłoka dokumentu dla obu layoutów głównych: app/(pl)/layout.tsx i app/(en)/layout.tsx.
 * Język przychodzi z layoutu grupy (bez headers()), dzięki czemu strony generują się statycznie i są serwowane z CDN.
 */
// Tekst: IBM Plex Sans — czytelny, rzeczowy, z charakterem „inżynierskim”, pełne polskie znaki.
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap", weight: ["400", "500", "600"] });
// Nagłówki: Schibsted Grotesk — zwarty krój prasowy, mniej oklepany niż Inter czy Space Grotesk.
const display = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap", weight: ["500", "600", "700"] });

export default function SiteShell({ lang, children }: { lang: "pl" | "en"; children: React.ReactNode }) {
  const aiAssistantEnabled = isAiAssistantEnabled();
  // Preload czcionek nagłówka i tekstu (React umieszcza te linki w <head>).
  for (const href of criticalFontUrls()) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang={lang} className={`${sans.variable} ${display.variable} scroll-smooth overflow-x-hidden`} suppressHydrationWarning>
      <body className="font-sans overflow-x-hidden">
        {/* Zwykły skrypt w HTML (nie next/script): burger działa, zanim wczyta się reszta skryptów strony. */}
        <script dangerouslySetInnerHTML={{ __html: MOBILE_MENU_BOOT_SCRIPT }} />
        {/* Prevent default hash scroll behavior - runs before React hydration */}
        <script
          id="prevent-hash-scroll"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Only run on client side
                if (typeof window === 'undefined') return;
                
                // Force scroll to top immediately - do this multiple times to ensure it sticks
                window.scrollTo(0, 0);
                setTimeout(function() { window.scrollTo(0, 0); }, 0);
                setTimeout(function() { window.scrollTo(0, 0); }, 10);
                
                if (window.location.hash) {
                  // Store hash for later use (will be handled by HashNavigationHandler after hydration)
                  window.__pendingHash = window.location.hash;
                  // Remove hash temporarily to prevent browser scroll
                  if (window.history && window.history.replaceState) {
                    // Zachowaj parametry (np. ?temat=… wybranego tematu formularza), zdejmij tylko kotwicę.
                    window.history.replaceState(null, null, window.location.pathname + window.location.search);
                  }
                }
              })();
            `,
          }}
        />
        {/* Google Consent Mode - musi być pierwszy, przed GTM i GA */}
        <script
          id="google-consent-mode"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        
        {/* Google Tag Manager: ładowany przy pierwszej interakcji (przewinięcie, dotyk, klik, klawisz) albo po 4 s od wczytania.
            Wcześniej (lazyOnload) GTM + GA4 zajmowały ok. 0,9 s głównego wątku tuż po starcie na telefonie. Zdarzenia z dataLayer
            z pierwszych sekund nie giną — GTM odczyta je po starcie. Zgody ustawia skrypt wyżej. */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){var done=false,ev=['scroll','pointerdown','keydown','touchstart'];
function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true})});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(w,d,'script','dataLayer','GTM-WRFR2ZQ8');}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true})});
function later(){setTimeout(load,4000)}
if(d.readyState==='complete')later();else w.addEventListener('load',later);})(window,document);`,
          }}
        />

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WRFR2ZQ8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        
        <AiAssistantProvider enabled={aiAssistantEnabled}>
          {children}
          <HashNavigationHandler />
          <ContactClickTracker />
          <CookieBanner />
          <AiAssistantFloating />
        </AiAssistantProvider>
      </body>
    </html>
  );
}
