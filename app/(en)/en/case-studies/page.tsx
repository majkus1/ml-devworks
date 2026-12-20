import { CaseStudiesIndexRoute, caseStudyIndexMetadata } from "@/components/case-study/caseStudyRoute";

export const metadata = caseStudyIndexMetadata("en");

export default function CaseStudiesPage() {
  return <CaseStudiesIndexRoute lang="en" />;
}
