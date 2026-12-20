import AboutRoute, { aboutMetadata } from "@/components/seo/AboutRoute";

export const metadata = aboutMetadata("pl");

export default function OMniePage() {
  return <AboutRoute lang="pl" />;
}
