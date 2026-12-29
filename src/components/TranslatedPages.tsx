import { BreadcrumbJsonLd, FaqJsonLd, GuideJsonLd } from "@/components/JsonLd";
import { ReadingPage } from "@/components/ReadingPage";
import { pageMetadata } from "@/components/SiteLayout";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { guideText, localHref, translatedGuide, TRANSLATIONS, type Translated } from "@/lib/i18n/index.mjs";
import { ROUNDUP } from "@/lib/roundup.mjs";
import { asset, longDate, PAGE_CT } from "@/lib/site.mjs";

// The pages under /es/, /fr/, /de/ and /ja/. Their words are in src/lib/i18n/<language>.mjs.

export function FaqPage({ lang }: { lang: Translated }) {
  const { faq, faqPage, menu } = TRANSLATIONS[lang];
  return <ReadingPage lang={lang} title={faqPage.heading} path="faq/" ct={PAGE_CT.faq}>
    <FaqJsonLd items={faq} lang={lang}/>
    <BreadcrumbJsonLd lang={lang} trail={[[menu.questions, "faq/"]]}/>
    {faq.map(([q, a]) => <section key={q}><h2>{q}</h2><p>{a}</p></section>)}
  </ReadingPage>;
}

// Every guide, with its translated title. One that is not translated yet links to the English page and says so.
export function GuidesPage({ lang }: { lang: Translated }) {
  const { guidesPage, menu, roundup } = TRANSLATIONS[lang];
  const items = [...GUIDES.map((g) => ({ path: guidePath(g), text: guideText(lang, g.slug) })), { path: ROUNDUP.path, text: roundup }];
  return <ReadingPage lang={lang} title={guidesPage.heading} path="guides/" ct={PAGE_CT.guides}>
    <BreadcrumbJsonLd lang={lang} trail={[[menu.guides, "guides/"]]}/>
    {items.map(({ path, text: [title, summary] }) => {
      const href = localHref(lang, path);
      const english = !href.startsWith(`/${lang}/`);
      return <section key={path}><h2><a href={asset(href)} hrefLang={english ? "en" : undefined}>{title}</a>{english && <span className="in-english"> {menu.inEnglish}</span>}</h2>{summary && <p>{summary}</p>}</section>;
    })}
  </ReadingPage>;
}

// A translated guide. Its page is src/app/<language>/guides/<slug>/page.tsx and its dates and
// description are in translatedGuides in src/lib/i18n/<language>.mjs. See README.md.
function findTranslatedGuide(lang: Translated, slug: string) {
  const guide = translatedGuide(lang, slug);
  if (!guide) throw new Error(`No translated guide "${slug}" in translatedGuides in src/lib/i18n/${lang}.mjs`);
  return guide;
}

export function guideMetadata(lang: Translated, slug: string) {
  const guide = findTranslatedGuide(lang, slug);
  return pageMetadata(lang, guide.path, guide, "article");
}

export function TranslatedGuide({ lang, slug, lead, children }: { lang: Translated; slug: string; lead: string; children: React.ReactNode }) {
  const guide = findTranslatedGuide(lang, slug);
  const { ct } = GUIDES.find((g) => g.slug === slug)!;
  return <ReadingPage lang={lang} title={guide.title} path={guide.path} ct={ct} updated={longDate(guide.updated, TRANSLATIONS[lang].dateLocale)} lead={lead}>
    <GuideJsonLd guide={guide} lang={lang}/>
    {children}
  </ReadingPage>;
}
