import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Case study ML DevWorks";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug.pl }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCaseStudy(slug, "pl");
  return renderOgImage({
    kicker: item ? `Case study · ${item.name.pl}` : "Case study",
    title: item?.title.pl ?? "ML DevWorks",
    stat: item ? { value: item.results[0].value.pl, label: item.results[0].label.pl } : undefined,
    lang: "pl",
  });
}
