import type { MetadataRoute } from "next";
import { SITE_UPDATED } from "@/lib/site.mjs";
import { hreflang, languagesOf, langUrl, translatedGuide } from "@/lib/i18n/index.mjs";
import { ALTERNATIVES } from "@/lib/alternatives.mjs";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { ROUNDUP } from "@/lib/roundup.mjs";
import { CONCERT_LOG } from "@/lib/tools.mjs";
import { EFFECTIVE as PRIVACY_EFFECTIVE } from "./(en)/privacy/effective";
import { EFFECTIVE as TERMS_EFFECTIVE } from "./(en)/terms/effective";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["", SITE_UPDATED], ["faq/", SITE_UPDATED],
    ...GUIDES.map((g) => [guidePath(g), g.updated]),
    [ROUNDUP.path, ROUNDUP.updated], ...ALTERNATIVES.map((a) => [a.path, a.updated]),
    [CONCERT_LOG.path, CONCERT_LOG.updated],
    ["guides/", SITE_UPDATED], ["support/", SITE_UPDATED],
    ["privacy/", PRIVACY_EFFECTIVE], ["terms/", TERMS_EFFECTIVE],
  ];
  // Each page once per language it exists in. A translated guide has its own date.
  return pages.flatMap(([path, lastModified]) => languagesOf(path).map((lang) => {
    const slug = GUIDES.find((g) => guidePath(g) === path)?.slug;
    const translation = lang !== "en" && slug ? translatedGuide(lang, slug) : undefined;
    const languages = hreflang(path);
    return { url: langUrl(lang, path), lastModified: translation?.updated ?? lastModified, ...(languages && { alternates: { languages } }) };
  }));
}
