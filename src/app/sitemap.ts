import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site.mjs";
import { PAGES } from "@/lib/facts.mjs";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...PAGES.map(([p]: string[]) => p), "guides/", "support/", "privacy/", "terms/"].map((p) => ({ url: `${SITE_URL}/${p}` }));
}
