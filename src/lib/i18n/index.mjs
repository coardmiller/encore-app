import { findGuide, guidePath } from "../guides.mjs";
import { SITE_URL } from "../site.mjs";
import en from "./en.mjs";
import es from "./es.mjs";
import fr from "./fr.mjs";
import de from "./de.mjs";
import ja from "./ja.mjs";

// The site's languages. English pages keep their addresses; the others live under /es/, /fr/,
// /de/ and /ja/ with the same paths. A path here is always the English one, such as "faq/".
/** @typedef {"es" | "fr" | "de" | "ja"} Translated */
/** @typedef {"en" | Translated} Lang */
export const TRANSLATIONS = { es, fr, de, ja };
export const STRINGS = { en, ...TRANSLATIONS };
export const LANGS = /** @type {Lang[]} */ (Object.keys(STRINGS));
const TRANSLATED = /** @type {Translated[]} */ (Object.keys(TRANSLATIONS));

// The pages every language has. Guides are translated one at a time, through translatedGuides in each language's file.
export const SHARED_PAGES = ["", "faq/", "guides/", "support/"];

export const langPath = (/** @type {Lang} */ lang, /** @type {string} */ path) => (lang === "en" ? path : `${lang}/${path}`);
export const langUrl = (/** @type {Lang} */ lang, /** @type {string} */ path) => `${SITE_URL}/${langPath(lang, path)}`;

/** @returns {{ slug: string, title: string, summary: string, path: string, description: string, published: string, updated: string } | undefined} */
export function translatedGuide(/** @type {Translated} */ lang, /** @type {string} */ slug) {
  const entry = TRANSLATIONS[lang].translatedGuides[slug];
  if (!entry) return undefined;
  const [title, summary] = guideText(lang, slug);
  return { slug, title, summary, path: guidePath({ slug }), ...entry };
}

// A guide's title and summary for the index. An English guide with no translated title yet keeps its English one.
export function guideText(/** @type {Translated} */ lang, /** @type {string} */ slug) {
  const texts = /** @type {Record<string, string[]>} */ (TRANSLATIONS[lang].guides);
  return texts[slug] ?? [findGuide(slug).title, ""];
}

// The languages a page exists in. The hreflang tags, the footer's language row and the sitemap all
// come from here, so a page never points to a translation that is not there.
export function languagesOf(/** @type {string} */ path) {
  const slug = path.match(/^guides\/(.+)\/$/)?.[1];
  return /** @type {Lang[]} */ (["en", ...TRANSLATED.filter((lang) => SHARED_PAGES.includes(path) || (slug && translatedGuide(lang, slug)))]);
}

/** The hreflang map, or undefined for a page that is only in English. @returns {Record<string, string> | undefined} */
export function hreflang(/** @type {string} */ path) {
  const langs = languagesOf(path);
  if (langs.length === 1) return undefined;
  return { ...Object.fromEntries(langs.map((lang) => [lang, langUrl(lang, path)])), "x-default": langUrl("en", path) };
}

export const alternates = (/** @type {Lang} */ lang, /** @type {string} */ path) => ({ canonical: langUrl(lang, path), languages: hreflang(path) });

// The address of a page for a reader in this language: the translation, or the English page until there is one.
export const localHref = (/** @type {Lang} */ lang, /** @type {string} */ path) => `/${langPath(languagesOf(path).includes(lang) ? lang : "en", path)}`;

// App Store campaign names carry the language at the end: "web-faq" is "web-faq-de" on the German page.
export const campaign = (/** @type {Lang} */ lang, /** @type {string} */ ct) => (lang === "en" ? ct : `${ct}-${lang}`);
