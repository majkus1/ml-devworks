import { CaseStudiesIndexRoute, caseStudyIndexMetadata } from "@/components/case-study/caseStudyRoute";

export const metadata = caseStudyIndexMetadata("pl");

export default function RealizacjePage() {
  return <CaseStudiesIndexRoute lang="pl" />;
}
