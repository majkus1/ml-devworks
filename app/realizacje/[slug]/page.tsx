import { CaseStudyRoute, caseStudyMetadata, caseStudyParams } from "@/components/case-study/caseStudyRoute";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudyParams("pl");
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return caseStudyMetadata(slug, "pl");
}

export default async function RealizacjeDetailPage({ params }: Props) {
  const { slug } = await params;
  return <CaseStudyRoute slug={slug} lang="pl" />;
}
