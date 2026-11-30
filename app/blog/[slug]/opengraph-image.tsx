import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { blogPosts } from "@/lib/blog";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Wpis na blogu ML DevWorks";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return renderOgImage({ kicker: "Blog", title: post?.title.pl ?? "ML DevWorks", lang: "pl" });
}
