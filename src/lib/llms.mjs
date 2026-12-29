import { APP_ID, SITE_URL, SUPPORT_EMAIL } from "./site.mjs";
import { FAQ, FEATURES, PAGES, SUMMARY } from "./facts.mjs";
import { LANGS, langUrl, STRINGS } from "./i18n/index.mjs";

// /llms.txt: a short plain-text description of the site for AI assistants, in the
// llmstxt.org layout. /llms-full.txt adds every question and answer.
const head = `# Shows – Concert Tracker

> ${SUMMARY}

- Platform: iPhone, iOS 26 or later. No Android, iPad or web version.
- Price: free to download. Shows Pro (monthly, annual or one-time lifetime) is needed to use it. Prices and any eligible free trial are shown in the app.
- Account: none needed. Concerts are saved on the device and sync through the user's own iCloud.
- App Store: https://apps.apple.com/app/id${APP_ID}
- Languages of this site: ${LANGS.map((lang) => `${STRINGS[lang].name} ${langUrl(lang, "")}`).join(", ")}
- Maker: Coard Miller, independent developer. Contact: ${SUPPORT_EMAIL}
`;
const links = `## Pages

- [Home](${SITE_URL}/): what Shows does, with screenshots
${PAGES.map(([p, t, d]) => `- [${t}](${SITE_URL}/${p}): ${d}`).join("\n")}
- [Support](${SITE_URL}/support/): purchases, iCloud and getting help
- [Privacy](${SITE_URL}/privacy/): what data the app uses and where it goes
- [Terms](${SITE_URL}/terms/)
`;
export const llms = () => `${head}\n## What it does\n\n${FEATURES.map((f) => `- ${f}`).join("\n")}\n\n${links}`;
export const llmsFull = () => `${llms()}\n## Questions and answers\n\n${FAQ.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}\n`;
