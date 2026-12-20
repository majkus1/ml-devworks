import AboutRoute, { aboutMetadata } from "@/components/seo/AboutRoute";

export const metadata = aboutMetadata("en");

export default function AboutPage() {
  return <AboutRoute lang="en" />;
}
