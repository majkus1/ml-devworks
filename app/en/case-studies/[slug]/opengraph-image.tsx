import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "ML DevWorks case study";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug.en }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCaseStudy(slug, "en");
  return renderOgImage({
    kicker: item ? `Case study · ${item.name.en}` : "Case study",
    title: item?.title.en ?? "ML DevWorks",
    stat: item ? { value: item.results[0].value.en, label: item.results[0].label.en } : undefined,
    lang: "en",
  });
}
