import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        // Osobna grupa dla robotów AI zastępuje grupę „*”, więc wykluczenie /api/ trzeba powtórzyć.
        // Decyzja o dostępie (w tym trenowaniu modeli) bez zmian: strony publiczne dozwolone.
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-User"],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://ml-devworks.com/sitemap.xml",
    host: "https://ml-devworks.com",
  };
}

