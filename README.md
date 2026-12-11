# Shows website

Public marketing, support, privacy and terms pages for Shows – Concert Tracker (iOS; the app was called Encore until November 2026).
Static Next.js export deployed on Vercel (project `encore-concerts`) at https://getshows.app. The older https://encore-concerts-lac.vercel.app address still works and older app builds link to it.

Adapted from the FishLogger website. Legal and support text mirrors `docs/launch/` in the Encore app repo.
Screenshots are native simulator captures using the app's sample concerts. The gallery row (`public/gallery/`) is the App Store screenshot set, frames 2 to 7; replace both when the store set changes.
Shows went live on December 1, 2026 (`APP_STORE_LIVE = true` in `src/lib/site.mjs`). The download button is Apple's own badge file in `public/badges/`, unmodified; do not redraw it. The banner at the top of the page in Safari on iPhone is Apple's Smart App Banner, switched on by the `apple-itunes-app` tag in `src/app/layout.tsx`.

## Search engines and AI assistants (December 11, 2026)

`src/lib/facts.mjs` is the one place the facts about Shows are written down. The FAQ page, the questions on the home page, the structured data (`src/components/JsonLd.tsx`) and `/llms.txt` and `/llms-full.txt` (`src/lib/llms.mjs`) are all built from it, so change a fact there and nowhere else. Keep it true to the app and to `src/lib/legal.json`, and keep prices out of it: they are shown in the app.

The App Store rating in the structured data is read from Apple when the site is built and left out if that fails. `robots.txt` names the AI crawlers and allows them. Guides live in `src/app/guides/`; what they say about other products was checked against those products' own pages on December 11, 2026, and should be rechecked before it is extended.
