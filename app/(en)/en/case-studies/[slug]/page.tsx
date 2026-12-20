import { CaseStudyRoute, caseStudyMetadata, caseStudyParams } from "@/components/case-study/caseStudyRoute";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudyParams("en");
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return caseStudyMetadata(slug, "en");
}

export default async function CaseStudiesDetailPage({ params }: Props) {
  const { slug } = await params;
  return <CaseStudyRoute slug={slug} lang="en" />;
}
