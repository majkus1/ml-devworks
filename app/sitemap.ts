import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { serviceItems } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { caseStudies } from "@/lib/case-studies";
import { CONTENT_DATES, SERVICE_DATES } from "@/lib/content-dates";

const BASE_URL = "https://ml-devworks.com";
// lastmod z dat istotnych zmian treści (lib/content-dates.ts), a nie z daty builda.

function localizedEntry({
  plPath,
  enPath,
  lastModified,
  priority,
  changeFrequency,
}: {
  plPath: string;
  enPath: string;
  lastModified: Date;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}${plPath}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          pl: `${BASE_URL}${plPath}`,
          en: `${BASE_URL}${enPath}`,
          "x-default": `${BASE_URL}${plPath}`,
        },
      },
    },
    {
      url: `${BASE_URL}${enPath}`,
      lastModified,
      changeFrequency,
      priority: Math.min(priority, 0.9),
      alternates: {
        languages: {
          pl: `${BASE_URL}${plPath}`,
          en: `${BASE_URL}${enPath}`,
          "x-default": `${BASE_URL}${plPath}`,
        },
      },
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries = serviceItems.flatMap((service) =>
    localizedEntry({
      plPath: service.href.pl,
      enPath: service.href.en,
      lastModified: new Date(SERVICE_DATES[service.id] ?? SERVICE_DATES.default),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
  );

  const solutionEntries = solutions.flatMap((solution) =>
    localizedEntry({
      plPath: solution.href.pl,
      enPath: solution.href.en,
      lastModified: new Date(solution.lastModified),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const caseStudyEntries = [
    ...localizedEntry({
      plPath: "/realizacje",
      enPath: "/en/case-studies",
      lastModified: new Date(Math.max(...caseStudies.map((item) => new Date(item.publishedAt).getTime()))),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    ...caseStudies.flatMap((item) =>
      localizedEntry({
        plPath: `/realizacje/${item.slug.pl}`,
        enPath: `/en/case-studies/${item.slug.en}`,
        lastModified: new Date(item.publishedAt),
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
  ];

  const blogPostEntries = blogPosts.flatMap((post) =>
    localizedEntry({
      plPath: `/blog/${post.slug}`,
      enPath: `/en/blog/${post.slugEn}`,
      lastModified: new Date(post.dateModified ?? post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const latestBlogModification = new Date(
    Math.max(...blogPosts.map((post) => new Date(post.dateModified ?? post.publishedAt).getTime())),
  );

  return [
    ...localizedEntry({
      plPath: "",
      enPath: "/en",
      lastModified: new Date(CONTENT_DATES.home),
      changeFrequency: "monthly",
      priority: 1,
    }),
    ...localizedEntry({
      plPath: "/uslugi",
      enPath: "/en/services",
      lastModified: new Date(CONTENT_DATES.services),
      changeFrequency: "monthly",
      priority: 0.95,
    }),
    ...localizedEntry({
      plPath: "/programista-krakow",
      enPath: "/en/software-developer-krakow",
      lastModified: new Date(CONTENT_DATES.local),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    ...serviceEntries,
    ...solutionEntries,
    ...caseStudyEntries,
    ...localizedEntry({
      plPath: "/cennik",
      enPath: "/en/pricing",
      lastModified: new Date(CONTENT_DATES.pricing),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...localizedEntry({
      plPath: "/o-mnie",
      enPath: "/en/about",
      lastModified: new Date(CONTENT_DATES.about),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...localizedEntry({
      plPath: "/kontakt",
      enPath: "/en/contact",
      lastModified: new Date(CONTENT_DATES.contact),
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    ...localizedEntry({
      plPath: "/blog",
      enPath: "/en/blog",
      lastModified: latestBlogModification,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...blogPostEntries,
  ];
}
