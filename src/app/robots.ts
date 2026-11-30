import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";

/**
 * AI search and assistant crawlers, named explicitly so the site is clearly
 * opted in to being read, cited and recommended by AI answer engines (GEO).
 * Each named group must repeat the disallow rules, because a crawler that
 * matches a named group ignores the "*" group.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "Amazonbot",
  "CCBot",
];

const DISALLOW = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
