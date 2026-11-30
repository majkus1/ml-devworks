import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { blogPosts } from "@/lib/blog";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "ML DevWorks blog post";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slugEn }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slugEn === slug);
  return renderOgImage({ kicker: "Blog", title: post?.title.en ?? "ML DevWorks", lang: "en" });
}
