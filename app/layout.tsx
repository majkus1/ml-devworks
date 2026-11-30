import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import CookieBanner from "@/components/CookieBanner";
import HashNavigationHandler from "@/components/HashNavigationHandler";
import ContactClickTracker from "@/components/analytics/ContactClickTracker";
import { AiAssistantProvider } from "@/components/ai-assistant/AiAssistantProvider";
import AiAssistantFloating from "@/components/ai-assistant/AiAssistantFloating";
import { isAiAssistantEnabled } from "@/lib/ai-assistant/openai";
import { headers } from "next/headers";
import { MOBILE_MENU_BOOT_SCRIPT } from "@/lib/mobile-menu";
import "./globals.css";

// Tekst: IBM Plex Sans — czytelny, rzeczowy, z charakterem „inżynierskim”, pełne polskie znaki.
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap", weight: ["400", "500", "600"] });
// Nagłówki: Schibsted Grotesk — zwarty krój prasowy, mniej oklepany niż Inter czy Space Grotesk.
const display = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap", weight: ["500", "600", "700", "800"] });
// Liczby, ceny i drobne etykiety.
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://ml-devworks.com"),
  title: "Automatyzacje AI dla firm i aplikacje na zamówienie | ML DevWorks",
  description: "Agenci AI, aplikacje i integracje dla małych i średnich firm. Działający prototyp w 2–5 dni za darmo, automatyzacje od 2 500 zł netto. Programista z Krakowa.",
  keywords: ["strony internetowe", "aplikacje webowe", "aplikacje mobilne", "sklepy internetowe", "devops", "wdrożenia w chmurze", "cloud deployment", "development"],
  authors: [{ name: "ML DevWorks" }],
  creator: "ML DevWorks",
  publisher: "ML DevWorks",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://ml-devworks.com",
    siteName: "ML DevWorks",
    title: "Automatyzacje AI dla firm i aplikacje na zamówienie | ML DevWorks",
    description: "Agenci AI, aplikacje i integracje dla małych i średnich firm. Działający prototyp w 2–5 dni za darmo, automatyzacje od 2 500 zł netto. Programista z Krakowa.",
    images: [
      {
        url: "https://ml-devworks.com/ogimg.png",
        width: 1200,
        height: 630,
        alt: "ML DevWorks - strony internetowe i aplikacje",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automatyzacje AI dla firm i aplikacje na zamówienie | ML DevWorks",
    description: "Agenci AI, aplikacje i integracje dla małych i średnich firm. Działający prototyp w 2–5 dni za darmo, automatyzacje od 2 500 zł netto. Programista z Krakowa.",
    images: ["https://ml-devworks.com/ogimg.png"],
  },
  alternates: {
    canonical: "https://ml-devworks.com",
    languages: {
      "pl": "https://ml-devworks.com",
      "en": "https://ml-devworks.com/en",
      "x-default": "https://ml-devworks.com",
    },
  },
  category: "Technology",
  classification: "Web Development Services",
  icons: {
    icon: [
      { url: "https://ml-devworks.com/favicon.ico", sizes: "any" },
      { url: "https://ml-devworks.com/icon.ico", sizes: "any" },
      { url: "https://ml-devworks.com/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "https://ml-devworks.com/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "https://ml-devworks.com/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "https://ml-devworks.com/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "https://ml-devworks.com/favicon.ico",
  },
  manifest: "/site.webmanifest",
  other: {
    "theme-color": "#07090c",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";
  const lang = pathname.startsWith("/en") ? "en" : "pl";
  const aiAssistantEnabled = isAiAssistantEnabled();
  
  return (
    <html lang={lang} className={`${sans.variable} ${display.variable} ${mono.variable} scroll-smooth overflow-x-hidden`} suppressHydrationWarning>
      <body className="font-sans overflow-x-hidden">
        {/* Zwykły skrypt w HTML (nie next/script): burger działa, zanim wczyta się reszta skryptów strony. */}
        <script dangerouslySetInnerHTML={{ __html: MOBILE_MENU_BOOT_SCRIPT }} />
        {/* Prevent default hash scroll behavior - runs before React hydration */}
        <Script
          id="prevent-hash-scroll"
          strategy="beforeInteractive"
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
                    window.history.replaceState(null, null, window.location.pathname);
                  }
                }
              })();
            `,
          }}
        />
        {/* Google Consent Mode - musi być pierwszy, przed GTM i GA */}
        <Script
          id="google-consent-mode"
          strategy="beforeInteractive"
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
        
        {/* Google Tag Manager: ładowany po wczytaniu strony, gdy przeglądarka jest wolna (GTM + GA blokowały telefon
            na ok. 0,3–1 s w pierwszych sekundach, m.in. pierwsze stuknięcia w menu). Zgody ustawia skrypt wyżej. */}
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WRFR2ZQ8');`,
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

