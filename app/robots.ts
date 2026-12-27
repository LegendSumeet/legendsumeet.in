import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/lib/seo";

const privateRoutes = ["/api/", "/studio/"];
const searchAndAiCrawlers = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privateRoutes,
      },
      {
        userAgent: searchAndAiCrawlers,
        allow: "/",
        disallow: privateRoutes,
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
