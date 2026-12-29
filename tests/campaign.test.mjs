import test from "node:test";
import assert from "node:assert/strict";
import { AI_SOURCES, CT_MAX, aiSource, campaignName } from "../src/lib/campaign.mjs";
import { GUIDES } from "../src/lib/guides.mjs";
import { LANGS, campaign } from "../src/lib/i18n/index.mjs";
import { APP_STORE_URL, PAGE_CT, appStoreUrl } from "../src/lib/site.mjs";

const english = [...Object.values(PAGE_CT), ...GUIDES.map((g) => g.ct), "website-banner"];
const pages = LANGS.flatMap((lang) => english.map((ct) => campaign(lang, ct)));

test("campaignName adds the assistant to the page's name", () => {
  assert.equal(campaignName("web-faq", "chatgpt"), "web-faq-chatgpt");
  assert.equal(campaignName("website", undefined), "website");
  assert.equal(campaignName("web-faq-chatgpt", "chatgpt"), "web-faq-chatgpt");
});

test("campaignName cleans and shortens the page's name, never the assistant's", () => {
  assert.equal(campaignName("Web FAQ!", "claude"), "web-faq--claude");
  const long = campaignName("x".repeat(60), "perplexity");
  assert.equal(long.length, CT_MAX);
  assert.ok(long.endsWith("-perplexity"));
});

test("every page's name is unique and every final name is a valid ct", () => {
  assert.equal(new Set(pages).size, pages.length);
  for (const page of pages) for (const source of [undefined, ...AI_SOURCES]) {
    const ct = campaignName(page, source);
    assert.equal(ct, source ? `${page}-${source}` : page);
    assert.match(ct, /^[a-z0-9-]{1,39}$/);
  }
});

test("aiSource reads utm_source first, then the referrer's host", () => {
  assert.equal(aiSource("?utm_source=chatgpt.com", ""), "chatgpt");
  assert.equal(aiSource("?utm_source=perplexity.ai", "https://chatgpt.com/"), "perplexity");
  assert.equal(aiSource("?utm_source=newsletter", "https://claude.ai/chat/1"), "claude");
  for (const [host, name] of [["chatgpt.com", "chatgpt"], ["chat.openai.com", "chatgpt"], ["www.perplexity.ai", "perplexity"], ["gemini.google.com", "gemini"], ["copilot.microsoft.com", "copilot"], ["claude.ai", "claude"]])
    assert.equal(aiSource("", `https://${host}/`), name);
  for (const other of ["", "https://www.google.com/", "https://notclaude.ai/", "https://claude.ai.example.com/"])
    assert.equal(aiSource("", other), undefined);
});

test("a translated page's name ends with its language", () => {
  assert.equal(campaign("en", "web-faq"), "web-faq");
  assert.equal(campaign("de", "web-faq"), "web-faq-de");
  assert.equal(campaignName(campaign("ja", "website"), "perplexity"), "website-ja-perplexity");
});

test("appStoreUrl carries the ct and the plain link stays on website", () => {
  assert.equal(new URL(appStoreUrl("web-faq")).searchParams.get("ct"), "web-faq");
  assert.equal(APP_STORE_URL, "https://apps.apple.com/app/apple-store/id6810457286?pt=128437869&ct=website&mt=8");
});
