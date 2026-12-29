import { APP_ID, APP_STORE_URL, SITE_URL, SUPPORT_EMAIL } from "@/lib/site.mjs";
import { FAQ, FEATURES, SUMMARY } from "@/lib/facts.mjs";
import { GUIDES, guidePath } from "@/lib/guides.mjs";
import { ROUNDUP, ROUNDUP_APPS } from "@/lib/roundup.mjs";

type Guide = (typeof GUIDES)[number];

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

export async function AppJsonLd() {
  const maker = { "@type": "Person", name: "Coard Miller", email: SUPPORT_EMAIL };
  return <Script data={{
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: "Shows", description: SUMMARY, inLanguage: "en", publisher: maker },
      {
        "@type": ["SoftwareApplication", "MobileApplication"], "@id": `${SITE_URL}/#app`,
        name: "Shows – Concert Tracker", alternateName: ["Shows", "Shows Concert Tracker"],
        description: SUMMARY, url: `${SITE_URL}/`, image: `${SITE_URL}/app-icon.png`,
        screenshot: ["02-home", "03-pins", "04-add", "05-keep", "06-stats", "07-share"].map((f) => `${SITE_URL}/gallery/${f}.jpg`),
        applicationCategory: "MusicApplication", operatingSystem: "iOS 26.0 or later", availableOnDevice: "iPhone", inLanguage: "en",
        installUrl: APP_STORE_URL, downloadUrl: APP_STORE_URL, sameAs: [`https://apps.apple.com/app/id${APP_ID}`],
        featureList: FEATURES, author: maker, datePublished: "2026-12-01",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD", description: "Free to download. Shows Pro (monthly, annual or lifetime) is needed to use it." },
        aggregateRating: await rating(),
      },
    ],
  }}/>;
}

export function FaqJsonLd({ items = FAQ }: { items?: string[][] }) {
  return <Script data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]: string[]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }}/>;
}

// Where the page sits in the site, from the home page down. Paths are relative to the site.
export function BreadcrumbJsonLd({ trail }: { trail: [name: string, path: string][] }) {
  return <Script data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}/${path}` })) }}/>;
}

function ArticleJsonLd({ page, path, about }: { page: { title: string; description: string; published: string; updated: string }; path: string; about?: unknown }) {
  const { title, description, published, updated } = page;
  return <Script data={{ "@context": "https://schema.org", "@type": "Article", headline: title, description, url: `${SITE_URL}/${path}`, dateModified: updated, datePublished: published, inLanguage: "en", author: { "@type": "Person", name: "Coard Miller" }, publisher: { "@id": `${SITE_URL}/#site` }, about }}/>;
}

export function GuideJsonLd({ guide }: { guide: Guide }) {
  const path = guidePath(guide);
  return <>
    <ArticleJsonLd page={guide} path={path} about={{ "@id": `${SITE_URL}/#app` }}/>
    <BreadcrumbJsonLd trail={[["Guides", "guides/"], [guide.title, path]]}/>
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
