// Tells IndexNow (Bing, and the engines that use Bing's index) which pages are new or changed.
// Run after a deploy: npm run build && npm run indexnow
//   --urls <url> <url>   send only these pages, not the whole built sitemap
//   --dry-run            print what would be sent and send nothing
import { readdirSync, readFileSync } from "node:fs";
import { SITE_URL } from "../src/lib/site.mjs";

const fail = (message) => { console.error(message); process.exit(1); };
const root = new URL("../", import.meta.url);
const host = new URL(SITE_URL).host;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const rest = args.filter((a) => a !== "--dry-run");
if (rest.length && rest[0] !== "--urls") fail(`Unknown option: ${rest[0]}`);

function sitemapUrls() {
  try {
    return [...readFileSync(new URL("out/sitemap.xml", root), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  } catch {
    return fail("out/sitemap.xml is missing. Run npm run build first, or pass --urls.");
  }
}
const urlList = rest.length ? rest.slice(1) : sitemapUrls();
if (!urlList.length) fail("No URLs to send.");
for (const url of urlList) if (!URL.canParse(url) || new URL(url).origin !== SITE_URL) fail(`Not a page on ${SITE_URL}: ${url}`);

// The key is public: IndexNow reads it from the site to check that the sender owns it.
const keyFiles = readdirSync(new URL("public/", root)).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) fail(`Expected one IndexNow key file in public/, found ${keyFiles.length}.`);
const key = keyFiles[0].slice(0, -".txt".length);
const keyLocation = `${SITE_URL}/${key}.txt`;
const payload = { host, key, keyLocation, urlList };

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  console.log("Dry run: nothing was sent.");
} else {
  const live = await fetch(keyLocation, { cache: "no-store" }).then(async (r) => (r.ok ? (await r.text()).trim() : `HTTP ${r.status}`), (e) => String(e));
  if (live !== key) fail(`${keyLocation} does not return the key yet, so nothing was sent. Deploy first.`);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow: HTTP ${response.status} for ${urlList.length} URLs`);
  if (!response.ok) fail(await response.text());
}
