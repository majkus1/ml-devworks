import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** 404 dla całego serwisu (dwa layouty główne: (pl) i (en) — zwykły not-found nie obsłużyłby nieznanych adresów). */
export const metadata: Metadata = {
  title: "Nie znaleziono strony | ML DevWorks",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteShell lang="pl">
      <Navbar lang="pl" />
      <main className="min-h-[70vh] pt-36">
        <div className="container-site">
          <h1 className="font-display text-4xl font-semibold text-ink md:text-5xl">Nie znaleziono strony</h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">Ten adres nie istnieje albo został zmieniony. This page doesn&apos;t exist.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">Strona główna</Link>
            <Link href="/uslugi" className="btn-secondary">Usługi</Link>
            <Link href="/kontakt" className="btn-secondary">Kontakt</Link>
            <Link href="/en" className="btn-secondary">English</Link>
          </div>
        </div>
      </main>
      <Footer lang="pl" />
    </SiteShell>
  );
}
