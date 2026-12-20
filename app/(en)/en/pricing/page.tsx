import PricingRoute, { pricingMetadata } from "@/components/seo/PricingRoute";

export const metadata = pricingMetadata("en");

export default function PricingPage() {
  return <PricingRoute lang="en" />;
}
