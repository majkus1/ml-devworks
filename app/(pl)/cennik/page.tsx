import PricingRoute, { pricingMetadata } from "@/components/seo/PricingRoute";

export const metadata = pricingMetadata("pl");

export default function CennikPage() {
  return <PricingRoute lang="pl" />;
}
