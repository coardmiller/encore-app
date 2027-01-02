# Shows website

Public marketing, support, privacy and terms pages for Shows – Concert Tracker (iOS; the app was called Encore until November 2026).
Static Next.js export deployed on Vercel (project `encore-concerts`) at https://getshows.app. The older https://encore-concerts-lac.vercel.app address still works and older app builds link to it.

Adapted from the FishLogger website. Legal and support text mirrors `docs/launch/` in the Encore app repo.
Screenshots are native simulator captures using the app's sample concerts. The gallery row (`public/gallery/`) is the App Store screenshot set, frames 2 to 7; replace both when the store set changes.
Shows went live on December 1, 2026 (`APP_STORE_LIVE = true` in `src/lib/site.mjs`). The download button is Apple's own badge file in `public/badges/`, unmodified; do not redraw it. The banner at the top of the page in Safari on iPhone is Apple's Smart App Banner, switched on by the `apple-itunes-app` tag in `src/components/SiteLayout.tsx`.

## Search engines and AI assistants (December 11, 2026)

`src/lib/facts.mjs` is the one place the facts about Shows are written down. The FAQ page, the questions on the home page, the structured data (`src/components/JsonLd.tsx`) and `/llms.txt` and `/llms-full.txt` (`src/lib/llms.mjs`) are all built from it, so change a fact there and nowhere else. Keep it true to the app and to `src/lib/legal.json`, and keep prices out of it: they are shown in the app and in the tables on the app comparison and alternative pages. The line about the free trial, under the App Store button on the guides, the printable concert log and the alternative pages, is `trial` in each `src/lib/i18n/` file. Change all five when the trial changes.

The App Store rating in the structured data is read from Apple when the site is built and left out if that fails. `robots.txt` names the AI crawlers and allows them. Guides live in `src/app/(en)/guides/`; what they say about other products was checked against those products' own pages on December 11, 2026, and should be rechecked before it is extended.

## Guide list, download names and IndexNow (December 28, 2026)

`src/lib/guides.mjs` is the list of guides: title, descriptions, the date each one was published and last updated, and its App Store campaign name. The guide pages, the guides index, the sitemap, the structured data and `/llms.txt` read from it. To add a guide, add it there and make its page in `src/app/(en)/guides/<slug>/`. When a guide changes, change its `updated` date. When the home page, FAQ, guides index or support page changes, change `SITE_UPDATED` in `src/lib/site.mjs`. The privacy and terms dates are in `effective.ts` beside each page.

`src/lib/roundup.mjs` holds the title, dates, app list and questions for the page comparing concert tracker apps, `/best-concert-tracker-apps/`. Its prices and facts about other apps were checked on its `updated` date. Check them all again before changing that date, and at least every three months.

`src/lib/alternatives.mjs` holds the "alternative to" pages. There are two, `/alternatives/concert-archives/` and `/alternatives/momento/` (January 2, 2027). The owner has used both apps: the Momento page says from that use that it needs an account and has no setlists, and the Concert Archives import was built and tested with its export file. A page for Gigs was written the same day and left out, because nobody searches for a Gigs alternative. For each one it keeps the title, dates and `claims`: everything the page says about the other app, with the address it was read at on the `updated` date. Check every claim again before changing that date, and at least every three months. The words are in `src/app/(en)/alternatives/<slug>/page.tsx`; the table, the disclosure and Shows' own column are in `src/components/AlternativePage.tsx`. Prices appear only in the table. To add one, add it to the list, add its campaign name to `PAGE_CT` and make its page. These pages and the app comparison are the only ones that may name other concert trackers. The guides must not. The one exception is `keep-track-of-concerts`, which has had Concert Archives in its table since December 2026.

Each page's App Store link has its own campaign name (`ct`), so App Store Connect shows which page a download came from. The home page is `website`, the FAQ is `web-faq`, the guides index is `web-guides`, the app comparison is `web-roundup`, the printable concert log is `web-tool-log`, the alternative pages are `web-alt-` plus a short name and each guide is `web-g-` plus a short name. The Safari banner is `website-banner` on every page. If the visitor came from ChatGPT, Perplexity, Gemini, Copilot or Claude, `src/components/AiSource.tsx` adds that name to the end in the browser, such as `web-faq-chatgpt`. It stores and sends nothing, so it only works on the first page of the visit.

`src/lib/tools.mjs` holds the title, descriptions and date of the printable concert log, `/tools/concert-log/`. It is only in English. Its print styles are in `concert-log.css` beside the page. The sheet is hidden on screen and appears only on paper (owner, January 2, 2027, on the sheet shown in the page: "That looks really bad!").

IndexNow tells Bing, and the engines that use Bing's index, about new and changed pages. `public/c9a39866f0c14f2878632e42eaf8f429.txt` is the key that proves the site is ours. It is public by design; keep it in place. After a deploy is live, run `npm run build && npm run indexnow`. To send only some pages, run `npm run indexnow -- --urls <url> <url>`. Add `--dry-run` to see what would be sent without sending it. The script sends nothing if the key file is not live yet.

`npm test` checks the built pages, so run `npm run build` first.

## Languages (December 28, 2026)

The site is in English, Spanish, French, German and Japanese. English keeps its addresses. The others are under `/es/`, `/fr/`, `/de/` and `/ja/` with the same paths. The home page, the questions, the guides index and support are in every language. Privacy, terms, the app comparison, the alternative pages and the printable concert log are only in English. Nobody is redirected by browser language; the links are in the footer.

- **Words.** One file per language: `src/lib/i18n/es.mjs`, `fr.mjs`, `de.mjs`, `ja.mjs`. `en.mjs` has the English home page, menus and labels; the English questions are in `facts.mjs`, guides in `guides.mjs` and support in `legal.json`. When English changes, change the same text in the four files. The questions stay in the English order.
- **Wording.** App terms and the tagline follow the app's String Catalog and App Store pages. Spanish is Latin American (the app's `es-419`), with tú. German uses du, French vous, Japanese です/ます. Apple's names, such as Einstellungen or Fototeca, are Apple's own translations.
- **Pages.** Each language has its own root layout, so `<html lang>` is right in the static file: `src/app/(en)/` for English and `src/app/<language>/` for the rest. There is no shared `src/app/layout.tsx`; the layouts are made from `src/components/SiteLayout.tsx`, and the 404 page is `src/app/global-not-found.tsx`.
- **hreflang, the footer row and the sitemap** come from `languagesOf()` in `src/lib/i18n/index.mjs`, so a page never points to a translation that does not exist.
- **App Store links** end in the language: `website-de`, `web-faq-de`, `website-banner-de`. With an assistant's name that is `web-faq-de-chatgpt`.
- **Pictures.** `public/product/<language>/` and `public/gallery/<language>/` are the app and store screenshots in that language. The badges are Apple's own translated files.

### Add a translated guide

The example is the German version of `find-an-old-concert`.

1. Make `src/app/de/guides/find-an-old-concert/page.tsx`:

   ```tsx
   import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
   import { localHref } from "@/lib/i18n/index.mjs";
   import { asset } from "@/lib/site.mjs";

   export const metadata = guideMetadata("de", "find-an-old-concert");

   export default function Page() {
     return <TranslatedGuide lang="de" slug="find-an-old-concert" lead="...">
       <h2>...</h2>
       <p>... <a href={asset(localHref("de", "guides/find-a-concert-setlist/"))}>...</a></p>
     </TranslatedGuide>;
   }
   ```

2. Add it to `translatedGuides` in `src/lib/i18n/de.mjs`:

   ```js
   "find-an-old-concert": { description: "...", published: "2026-12-29", updated: "2026-12-29" },
   ```

The title and the index summary are already in `guides` in the same file; the title there is also the page's title. The index then links to the German page without "(Englisch)", and the hreflang tags, footer rows, sitemap and IndexNow follow. Use `localHref` for links to other guides: it gives the translation when there is one and the English page until then.
