import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site.mjs";
export const dynamic = "force-static";
// Everything on the site is public and meant to be read, by search engines and by AI
// assistants alike. The AI crawlers are named so there is no doubt they are welcome.
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI, allow: "/" }], sitemap: `${SITE_URL}/sitemap.xml` };
}
