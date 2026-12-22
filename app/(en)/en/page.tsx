import { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Realizations from "@/components/Realizations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StructuredData from "@/components/StructuredData";
import AboutIntro from "@/components/AboutIntro";
import PricingSection from "@/components/PricingSection";
import HomeFAQ from "@/components/HomeFAQ";
import TrustBar from "@/components/TrustBar";
import HomeProof from "@/components/HomeProof";
import HomePaths from "@/components/HomePaths";
import HomeProcess from "@/components/HomeProcess";

export const metadata: Metadata = {
  title: "AI Automation and Business Apps for EU Companies | ML DevWorks",
  description: "I automate enquiry handling, reports, and copying data between systems for SMEs in Poland and the EU. From PLN 2,500 net. Developer in Krakow.",
  alternates: {
    canonical: "https://ml-devworks.com/en",
    languages: {
      "pl": "https://ml-devworks.com",
      "en": "https://ml-devworks.com/en",
      "x-default": "https://ml-devworks.com",
    },
  },
};

export default function EnglishPage() {
  return (
    <>
      <StructuredData lang="en" />
      <Navbar lang="en" />
      <main className="min-h-screen">
        <Hero lang="en" />
        <TrustBar lang="en" />
        <HomePaths lang="en" />
        <PricingSection lang="en" />
        <HomeProof lang="en" />
        <Realizations lang="en" />
        <HomeProcess lang="en" />
        <AboutIntro lang="en" />
        <Services lang="en" />
        <HomeFAQ lang="en" />
        <Contact lang="en" compact />
      </main>
      <Footer lang="en" />
    </>
  );
}

