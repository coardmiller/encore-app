import type { Metadata, Viewport } from "next";
import { AiSource } from "@/components/AiSource";
import { AppJsonLd } from "@/components/JsonLd";
import { alternates, campaign, langPath, STRINGS, TRANSLATIONS, type Lang, type Translated } from "@/lib/i18n/index.mjs";
import { APP_ID, PROVIDER_ID, SITE_URL } from "@/lib/site.mjs";

// Each language has its own root layout, so <html lang> is right in the static page. They are
// src/app/(en)/layout.tsx for English and src/app/<language>/layout.tsx for the others, and all of
// them are made from this file.
export const viewport: Viewport = { themeColor: "#0a0807" };

// What every page in a language starts from. A page's own metadata replaces the parts it sets.
export function siteMetadata(lang: Lang): Metadata {
  const { title, description } = STRINGS[lang].home;
  return {
    metadataBase: new URL(SITE_URL + "/"),
    title,
    description,
    alternates: { canonical: "./" },
    verification: { google: "n--ozv0YJM7izGPcf89vxz7VgJSUz6w_tWYIHoi-48Q" },
    openGraph: openGraph(lang, "", title, description),
    twitter: { card: "summary", title, description, images: ["app-icon.png"] },
    // The Safari banner on iPhone, counted separately as "website-banner".
    other: { "apple-itunes-app": `app-id=${APP_ID}, affiliate-data=pt=${PROVIDER_ID}&ct=${campaign(lang, "website-banner")}` },
  };
}

function openGraph(lang: Lang, path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata["openGraph"] {
  const locale = lang === "en" ? undefined : TRANSLATIONS[lang].ogLocale;
  return { title, description, url: `${SITE_URL}/${langPath(lang, path)}`, siteName: "Shows", images: [{ url: "app-icon.png", width: 1024, height: 1024, alt: STRINGS[lang].iconAlt }], type, locale };
}

// A translated page's metadata. path is the English path, such as "faq/".
export function pageMetadata(lang: Translated, path: string, { title, description }: { title: string; description: string }, type: "website" | "article" = "website"): Metadata {
  return { title, description, alternates: alternates(lang, path), openGraph: openGraph(lang, path, title, description, type), twitter: { card: "summary", title, description, images: ["app-icon.png"] } };
}

export function SiteLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <html lang={lang}><body style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{children}<AppJsonLd lang={lang}/><AiSource/></body></html>;
}
