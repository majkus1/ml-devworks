import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://ml-devworks.com"),
  title: "Automatyzacje AI dla firm i aplikacje na zamówienie | ML DevWorks",
  description: "Automatyzuję obsługę zapytań, raporty i przepisywanie danych między systemami. Wdrożenia od 2 500 zł netto. Opisz proces i poznaj możliwy zakres prac.",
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
    description: "Automatyzuję obsługę zapytań, raporty i przepisywanie danych między systemami. Wdrożenia od 2 500 zł netto. Opisz proces i poznaj możliwy zakres prac.",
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
    description: "Automatyzuję obsługę zapytań, raporty i przepisywanie danych między systemami. Wdrożenia od 2 500 zł netto. Opisz proces i poznaj możliwy zakres prac.",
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

export default function PolishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="pl">{children}</SiteShell>;
}
