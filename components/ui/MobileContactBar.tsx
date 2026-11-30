import Link from "next/link";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";

/**
 * Pasek kontaktu na telefonie (stały u dołu ekranu) na stronach usług, rozwiązań i case studies:
 * „Zadzwoń” i „Napisz” zawsze pod kciukiem. Na komputerze ukryty. Odstęp pod nim daje pusty blok na końcu strony.
 */
export default function MobileContactBar({ lang = "pl" }: { lang?: "pl" | "en" }) {
  const isPl = lang === "pl";
  return (
    <>
      <div className="h-20 md:hidden" aria-hidden="true" />
      <nav
        aria-label={isPl ? "Szybki kontakt" : "Quick contact"}
        className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
      >
        <a href="tel:+48516598792" className="btn-secondary !py-3">
          <PhoneIcon size={18} className="text-primary" />
          {isPl ? "Zadzwoń" : "Call"}
        </a>
        <Link href={isPl ? "/kontakt" : "/en/contact"} className="btn-primary !py-3">
          <MailIcon size={18} />
          {isPl ? "Napisz" : "Write"}
        </Link>
      </nav>
    </>
  );
}
