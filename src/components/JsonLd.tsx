import { APP_ID, appStoreUrl, PAGE_CT, SITE_URL, SUPPORT_EMAIL } from "@/lib/site.mjs";
import { FAQ } from "@/lib/facts.mjs";
import { campaign, langUrl, STRINGS, type Lang } from "@/lib/i18n/index.mjs";
import { ALTERNATIVES } from "@/lib/alternatives.mjs";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { ROUNDUP, ROUNDUP_APPS } from "@/lib/roundup.mjs";

type Guide = Pick<(typeof GUIDES)[number], "slug" | "title" | "description" | "published" | "updated">;

// Structured data: the same facts people read on the page, labelled for search
// engines and AI assistants. Nothing here may say more than the page does.
export function Script({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}/>;
}

// The App Store rating, read when the site is built. Left out if the lookup fails
// or there are no ratings, so the site never shows a rating Apple does not.
async function rating() {
  try {
    const r = await fetch(`https://itunes.apple.com/lookup?id=${APP_ID}&country=us`, { cache: "force-cache" });
    const a = (await r.json()).results?.[0];
    if (a?.userRatingCount > 0) return { "@type": "AggregateRating", ratingValue: Number(a.averageUserRating.toFixed(1)), ratingCount: a.userRatingCount, bestRating: 5 };
  } catch {}
  return undefined;
}

export async function AppJsonLd({ lang }: { lang: Lang }) {
  const { summary, features, data } = STRINGS[lang];
  const store = appStoreUrl(campaign(lang, PAGE_CT.home));
  const folder = lang === "en" ? "gallery" : `gallery/${lang}`;
  const maker = { "@type": "Person", name: "Coard Miller", email: SUPPORT_EMAIL };
  return <Script data={{
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: "Shows", description: summary, inLanguage: lang, publisher: maker },
      {
        "@type": ["SoftwareApplication", "MobileApplication"], "@id": `${SITE_URL}/#app`,
        name: "Shows – Concert Tracker", alternateName: ["Shows", "Shows Concert Tracker"],
        description: summary, url: langUrl(lang, ""), image: `${SITE_URL}/app-icon.png`,
        screenshot: ["02-home", "03-pins", "04-add", "05-keep", "06-stats", "07-share"].map((f) => `${SITE_URL}/${folder}/${f}.jpg`),
        applicationCategory: "MusicApplication", operatingSystem: data.requires, availableOnDevice: "iPhone", inLanguage: lang,
        installUrl: store, downloadUrl: store, sameAs: [`https://apps.apple.com/app/id${APP_ID}`],
        featureList: features, author: maker, datePublished: "2026-12-01",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD", description: data.offer },
        aggregateRating: await rating(),
      },
    ],
  }}/>;
}

export function FaqJsonLd({ items = FAQ, lang = "en" }: { items?: string[][]; lang?: Lang }) {
  return <Script data={{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: items.map(([q, a]: string[]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }}/>;
}

// Where the page sits in the site, from the home page down. Paths are the English ones.
export function BreadcrumbJsonLd({ trail, lang = "en" }: { trail: [name: string, path: string][]; lang?: Lang }) {
  return <Script data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[STRINGS[lang].menu.home, ""], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: langUrl(lang, path) })) }}/>;
}

function ArticleJsonLd({ page, path, about, lang = "en" }: { page: { title: string; description: string; published: string; updated: string }; path: string; about?: unknown; lang?: Lang }) {
  const { title, description, published, updated } = page;
  return <Script data={{ "@context": "https://schema.org", "@type": "Article", headline: title, description, url: langUrl(lang, path), dateModified: updated, datePublished: published, inLanguage: lang, author: { "@type": "Person", name: "Coard Miller" }, publisher: { "@id": `${SITE_URL}/#site` }, about }}/>;
}

export function GuideJsonLd({ guide, lang = "en" }: { guide: Guide; lang?: Lang }) {
  const path = guidePath(guide);
  return <>
    <ArticleJsonLd lang={lang} page={guide} path={path} about={{ "@id": `${SITE_URL}/#app` }}/>
    <BreadcrumbJsonLd lang={lang} trail={[[STRINGS[lang].menu.guides, "guides/"], [guide.title, path]]}/>
  </>;
}

export function AlternativeJsonLd({ page }: { page: (typeof ALTERNATIVES)[number] }) {
  return <>
    <ArticleJsonLd page={page} path={page.path} about={{ "@id": `${SITE_URL}/#app` }}/>
    <BreadcrumbJsonLd trail={[["Guides", "guides/"], [ROUNDUP.title, ROUNDUP.path], [page.title, page.path]]}/>
  </>;
}

// The list is marked unordered because the page does not rank the apps.
export function RoundupJsonLd() {
  const { title, path } = ROUNDUP;
  return <>
    <ArticleJsonLd page={ROUNDUP} path={path}/>
    <Script data={{ "@context": "https://schema.org", "@type": "ItemList", name: title, url: `${SITE_URL}/${path}`, itemListOrder: "https://schema.org/ItemListUnordered", numberOfItems: ROUNDUP_APPS.length, itemListElement: ROUNDUP_APPS.map(({ name, url }, i) => ({ "@type": "ListItem", position: i + 1, name, url })) }}/>
    <BreadcrumbJsonLd trail={[["Guides", "guides/"], [title, path]]}/>
  </>;
}
