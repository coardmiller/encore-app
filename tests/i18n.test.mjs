import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { ALTERNATIVES } from "../src/lib/alternatives.mjs";
import { FAQ, FEATURES } from "../src/lib/facts.mjs";
import { GUIDES, guidePath } from "../src/lib/guides.mjs";
import { LANGS, SHARED_PAGES, STRINGS, TRANSLATIONS, langPath, langUrl, languagesOf } from "../src/lib/i18n/index.mjs";
import { ROUNDUP } from "../src/lib/roundup.mjs";
import { PAGE_CT, SITE_URL, longDate } from "../src/lib/site.mjs";
import { CONCERT_LOG } from "../src/lib/tools.mjs";

const root = new URL("../", import.meta.url);
const out = new URL("out/", root);
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const page = (lang, path) => {
  const file = new URL(`${langPath(lang, path)}index.html`, out);
  assert.ok(existsSync(file), `${file.pathname} is missing: run npm run build first`);
  return readFileSync(file, "utf8");
};
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\s([^>]*)>`, "g"))].map(([, attrs]) => Object.fromEntries([...attrs.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, k, v]) => [k.toLowerCase(), decode(v)])));
const hreflangs = (html) => Object.fromEntries(tags(html, "link").filter((l) => l.rel === "alternate" && l.hreflang).map((l) => [l.hreflang, l.href]));
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(([, s]) => { const d = JSON.parse(s); return d["@graph"] ?? [d]; });
const visible = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, "\n"));

const everyPath = [...SHARED_PAGES, ...GUIDES.map(guidePath), ROUNDUP.path, ...ALTERNATIVES.map((a) => a.path), CONCERT_LOG.path, "privacy/", "terms/"];
const built = everyPath.flatMap((path) => languagesOf(path).map((lang) => [lang, path]));

// The same keys and list lengths, so nothing is missing from a language.
const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]).sort()) : typeof v);

test("every language file has everything the others have", () => {
  const { translatedGuides: _, ...first } = TRANSLATIONS.es;
  for (const [lang, strings] of Object.entries(TRANSLATIONS)) {
    const { translatedGuides, ...rest } = strings;
    assert.deepEqual(shape(rest), shape(first), lang);
    assert.deepEqual(shape(strings.home), shape(STRINGS.en.home), lang);
    assert.equal(strings.faq.length, FAQ.length, `${lang}: a question is missing`);
    assert.equal(strings.features.length, FEATURES.length, `${lang}: a feature is missing`);
    for (const slug of [...Object.keys(strings.guides), ...Object.keys(translatedGuides)]) assert.ok(GUIDES.some((g) => g.slug === slug), `${lang}: no guide called ${slug}`);
    for (const slug of Object.keys(translatedGuides)) assert.ok(strings.guides[slug], `${lang}: ${slug} has no translated title`);
  }
});

test("each language's list of translated guides matches its guide page folders", () => {
  for (const [lang, { translatedGuides }] of Object.entries(TRANSLATIONS)) {
    const folders = readdirSync(new URL(`src/app/${lang}/guides/`, root), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
    assert.deepEqual(folders.sort(), Object.keys(translatedGuides).sort(), lang);
    for (const [slug, g] of Object.entries(translatedGuides)) assert.ok(g.published <= g.updated, `${lang}: ${slug} was updated before it was published`);
  }
});

test("html lang, canonical and share address are right on every page", () => {
  for (const [lang, path] of built) {
    const html = page(lang, path);
    const at = langPath(lang, path);
    assert.equal(html.match(/<html[^>]*\blang="([^"]*)"/)?.[1], lang, at);
    assert.deepEqual(tags(html, "link").filter((l) => l.rel === "canonical").map((l) => l.href), [langUrl(lang, path)], at);
    if (lang !== "en") {
      assert.equal(tags(html, "meta").find((m) => m.property === "og:url")?.content, langUrl(lang, path), at);
      const [title, og] = [decode(html.match(/<title>(.*?)<\/title>/)[1]), tags(html, "meta").find((m) => m.property === "og:title")?.content];
      assert.equal(og, title, at);
      assert.doesNotMatch(page("en", path), new RegExp(`<title>${html.match(/<title>(.*?)<\/title>/)[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</title>`), `${at} has the English title`);
    }
  }
});

test("hreflang tags are reciprocal and only on pages with a translation", () => {
  for (const [lang, path] of built) {
    const at = langPath(lang, path);
    const found = hreflangs(page(lang, path));
    const langs = languagesOf(path);
    if (langs.length === 1) { assert.deepEqual(found, {}, `${at} advertises a translation it does not have`); continue; }
    assert.deepEqual(found, { ...Object.fromEntries(langs.map((l) => [l, langUrl(l, path)])), "x-default": langUrl("en", path) }, at);
    for (const other of langs) assert.equal(hreflangs(page(other, path))[lang], langUrl(lang, path), `${other} does not point back to ${at}`);
  }
});

test("structured data is in the page's language and the questions match the page", () => {
  for (const [lang, path] of built) {
    const html = page(lang, path);
    for (const item of jsonLd(html)) if ("inLanguage" in item) assert.equal(item.inLanguage, lang, `${langPath(lang, path)} ${item["@type"]}`);
    if (path !== "faq/") continue;
    const text = visible(html);
    const questions = jsonLd(html).find((d) => d["@type"] === "FAQPage").mainEntity;
    assert.equal(questions.length, FAQ.length);
    for (const q of questions) assert.ok(text.includes(q.name) && text.includes(q.acceptedAnswer.text), `${lang}: ${q.name}`);
  }
});

test("App Store links on translated pages carry the language", () => {
  for (const [lang, path] of built) {
    if (lang === "en") continue;
    const cts = tags(page(lang, path), "a").filter((a) => a.href?.startsWith("https://apps.apple.com/")).map((a) => new URL(a.href).searchParams.get("ct"));
    for (const ct of cts) assert.ok(ct.endsWith(`-${lang}`), `${langPath(lang, path)}: ${ct}`);
    if (path !== "support/") assert.ok(cts.length, `${langPath(lang, path)} has no App Store link`);
  }
});

test("the free trial is under the App Store button on every guide, the concert log and the alternative pages, and nowhere else", () => {
  for (const [lang, path] of built) {
    const found = page(lang, path).split(`<p class="trial">${STRINGS[lang].trial}</p>`).length - 1;
    assert.equal(found, /^(guides|tools|alternatives)\/./.test(path) ? 1 : 0, langPath(lang, path));
  }
});

test("each alternative page has its disclosure, date, own campaign name and sources, and the roundup links to it", () => {
  const folders = readdirSync(new URL("src/app/(en)/alternatives/", root), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  assert.deepEqual(folders.sort(), ALTERNATIVES.map((a) => a.slug).sort());
  const roundup = page("en", ROUNDUP.path);
  const llms = readFileSync(new URL("llms.txt", out), "utf8");
  const names = new Set();
  for (const a of ALTERNATIVES) {
    const html = page("en", a.path);
    const text = visible(html);
    assert.equal(html.split("<h1").length - 1, 1, a.slug);
    assert.ok(text.includes("This page is written by the maker of Shows."), a.slug);
    assert.match(text, new RegExp(`Checked on\\s+${longDate(a.updated)}`), a.slug);
    assert.ok(text.includes(`Where ${a.app} is the better choice`), a.slug);
    const cts = new Set(tags(html, "a").filter((l) => l.href?.includes("pt=")).map((l) => new URL(l.href).searchParams.get("ct")));
    assert.equal(cts.size, 1, a.slug);
    const [ct] = cts;
    assert.ok(ct.startsWith("web-alt-") && Object.values(PAGE_CT).includes(ct), `${a.slug}: ${ct}`);
    names.add(ct);
    assert.ok(a.claims.length && a.claims.every(([claim, source]) => claim && URL.canParse(source)), `${a.slug}: a claim has no source`);
    assert.ok(roundup.includes(`href="/${a.path}"`), `the roundup does not link to ${a.slug}`);
    assert.ok(llms.includes(`${SITE_URL}/${a.path}`), a.slug);
  }
  assert.equal(names.size, ALTERNATIVES.length);
});

// keep-track-of-concerts has compared Concert Archives in its table since December 2026. No other guide may.
test("guides do not name the other concert trackers", () => {
  for (const [lang, path] of built) if (/^guides\/./.test(path) && path !== "guides/keep-track-of-concerts/") assert.doesNotMatch(visible(page(lang, path)), /Concert Archives|Momento: Live|Gigs: Concert/, langPath(lang, path));
});

test("links between pages, and pictures, exist in the built site", () => {
  for (const [lang, path] of built) {
    const html = page(lang, path);
    const urls = [...tags(html, "a").map((a) => a.href), ...tags(html, "img").map((i) => i.src)].filter((u) => u?.startsWith("/"));
    for (const url of urls) assert.ok(existsSync(new URL(`.${url.endsWith("/") ? `${url}index.html` : url}`, out)), `${langPath(lang, path)} links to ${url}`);
  }
});

test("the guides index links to a translation when there is one and marks the rest as English", () => {
  for (const [lang, strings] of Object.entries(TRANSLATIONS)) {
    const html = page(lang, "guides/");
    for (const { slug } of GUIDES) {
      const translated = slug in strings.translatedGuides;
      assert.ok(html.includes(`href="${translated ? `/${lang}` : ""}/guides/${slug}/"`), `${lang}: ${slug}`);
    }
    const marks = html.split('class="in-english"').length - 1;
    assert.equal(marks, GUIDES.length - Object.keys(strings.translatedGuides).length + 1, `${lang}: "(English)" marks`); // + 1 for the app comparison
  }
});

test("the sitemap and IndexNow have every page in every language, with its alternates", () => {
  const xml = readFileSync(new URL("sitemap.xml", out), "utf8");
  const entries = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [u.match(/<loc>(.*?)<\/loc>/)[1], u]));
  assert.deepEqual([...entries.keys()].sort(), built.map(([lang, path]) => langUrl(lang, path)).sort());
  for (const [lang, path] of built) {
    const entry = entries.get(langUrl(lang, path));
    assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    const links = Object.fromEntries([...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([, l, href]) => [l, href]));
    assert.deepEqual(links, hreflangs(page(lang, path)), langPath(lang, path));
  }
  const sent = execFileSync(process.execPath, [new URL("scripts/indexnow.mjs", root).pathname, "--dry-run"], { encoding: "utf8" });
  const { urlList } = JSON.parse(sent.slice(0, sent.lastIndexOf("}") + 1));
  assert.deepEqual(urlList.sort(), [...entries.keys()].sort());
});

test("llms.txt lists the languages", () => {
  const text = readFileSync(new URL("llms.txt", out), "utf8");
  for (const lang of LANGS) assert.ok(text.includes(`${STRINGS[lang].name} ${langUrl(lang, "")}`), lang);
  assert.ok(text.includes(SITE_URL));
});
