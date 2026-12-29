import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { GUIDES, guidePath } from "../src/lib/guides.mjs";
import { ROUNDUP } from "../src/lib/roundup.mjs";
import { SITE_URL } from "../src/lib/site.mjs";

const root = new URL("../", import.meta.url);

test("guides.mjs and the guide page folders match", () => {
  const folders = readdirSync(new URL("src/app/(en)/guides/", root), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  assert.deepEqual(GUIDES.map((g) => g.slug).sort(), folders.sort());
  for (const g of GUIDES) {
    assert.ok(existsSync(new URL(`src/app/(en)/${guidePath(g)}page.tsx`, root)), g.slug);
    assert.ok(g.published <= g.updated, `${g.slug} was updated before it was published`);
  }
});

test("the built sitemap has every guide, and a lastmod on every page", () => {
  const file = new URL("out/sitemap.xml", root);
  assert.ok(existsSync(file), "out/sitemap.xml is missing: run npm run build first");
  const dates = new Map([...readFileSync(file, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [u.match(/<loc>(.*?)<\/loc>/)[1], u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]]));
  for (const g of GUIDES) assert.equal(dates.get(`${SITE_URL}/${guidePath(g)}`), g.updated);
  assert.equal(dates.get(`${SITE_URL}/${ROUNDUP.path}`), ROUNDUP.updated);
  for (const [url, date] of dates) assert.match(date ?? "", /^\d{4}-\d{2}-\d{2}$/, url);
});
