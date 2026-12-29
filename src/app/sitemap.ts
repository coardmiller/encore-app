import type { MetadataRoute } from "next";
import { SITE_UPDATED, SITE_URL } from "@/lib/site.mjs";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { ROUNDUP } from "@/lib/roundup.mjs";
import { EFFECTIVE as PRIVACY_EFFECTIVE } from "./privacy/effective";
import { EFFECTIVE as TERMS_EFFECTIVE } from "./terms/effective";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["", SITE_UPDATED], ["faq/", SITE_UPDATED],
    ...GUIDES.map((g) => [guidePath(g), g.updated]),
    [ROUNDUP.path, ROUNDUP.updated],
    ["guides/", SITE_UPDATED], ["support/", SITE_UPDATED],
    ["privacy/", PRIVACY_EFFECTIVE], ["terms/", TERMS_EFFECTIVE],
  ];
  return pages.map(([path, lastModified]) => ({ url: `${SITE_URL}/${path}`, lastModified }));
}
