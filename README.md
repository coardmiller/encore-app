# Shows website

Public marketing, support, privacy and terms pages for Shows – Concert Tracker (iOS; the app was called Encore until November 2026).
Static Next.js export deployed on Vercel (project `encore-concerts`) at https://getshows.app. The older https://encore-concerts-lac.vercel.app address still works and older app builds link to it.

Adapted from the FishLogger website. Legal and support text mirrors `docs/launch/` in the Encore app repo.
Screenshots are native simulator captures using the app's sample concerts. The gallery row (`public/gallery/`) is the App Store screenshot set, frames 2 to 7; replace both when the store set changes.
Shows went live on December 1, 2026 (`APP_STORE_LIVE = true` in `src/lib/site.mjs`). The download button is Apple's own badge file in `public/badges/`, unmodified; do not redraw it. The banner at the top of the page in Safari on iPhone is Apple's Smart App Banner, switched on by the `apple-itunes-app` tag in `src/app/layout.tsx`.

## Search engines and AI assistants (December 11, 2026)

`src/lib/facts.mjs` is the one place the facts about Shows are written down. The FAQ page, the questions on the home page, the structured data (`src/components/JsonLd.tsx`) and `/llms.txt` and `/llms-full.txt` (`src/lib/llms.mjs`) are all built from it, so change a fact there and nowhere else. Keep it true to the app and to `src/lib/legal.json`, and keep prices out of it: they are shown in the app.

The App Store rating in the structured data is read from Apple when the site is built and left out if that fails. `robots.txt` names the AI crawlers and allows them. Guides live in `src/app/guides/`; what they say about other products was checked against those products' own pages on December 11, 2026, and should be rechecked before it is extended.

## Guide list, download names and IndexNow (December 28, 2026)

`src/lib/guides.mjs` is the list of guides: title, descriptions, the date each one was published and last updated, and its App Store campaign name. The guide pages, the guides index, the sitemap, the structured data and `/llms.txt` read from it. To add a guide, add it there and make its page in `src/app/guides/<slug>/`. When a guide changes, change its `updated` date. When the home page, FAQ, guides index or support page changes, change `SITE_UPDATED` in `src/lib/site.mjs`. The privacy and terms dates are in `effective.ts` beside each page.

`src/lib/roundup.mjs` holds the title, dates, app list and questions for the page comparing concert tracker apps, `/best-concert-tracker-apps/`. Its prices and facts about other apps were checked on its `updated` date. Check them all again before changing that date, and at least every three months.

Each page's App Store link has its own campaign name (`ct`), so App Store Connect shows which page a download came from. The home page is `website`, the FAQ is `web-faq`, the guides index is `web-guides`, the app comparison is `web-roundup` and each guide is `web-g-` plus a short name. The Safari banner is `website-banner` on every page. If the visitor came from ChatGPT, Perplexity, Gemini, Copilot or Claude, `src/components/AiSource.tsx` adds that name to the end in the browser, such as `web-faq-chatgpt`. It stores and sends nothing, so it only works on the first page of the visit.

IndexNow tells Bing, and the engines that use Bing's index, about new and changed pages. `public/c9a39866f0c14f2878632e42eaf8f429.txt` is the key that proves the site is ours. It is public by design; keep it in place. After a deploy is live, run `npm run build && npm run indexnow`. To send only some pages, run `npm run indexnow -- --urls <url> <url>`. Add `--dry-run` to see what would be sent without sending it. The script sends nothing if the key file is not live yet.

`npm test` checks the built sitemap, so run `npm run build` first.
