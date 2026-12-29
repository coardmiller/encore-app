// App Store campaign names for visitors who arrive from an AI assistant: the page's own
// name plus the assistant, such as "web-faq-chatgpt". Used in the browser by AiSource.tsx.
const SOURCES = [
  ["chatgpt.com", "chatgpt"], ["chat.openai.com", "chatgpt"], ["perplexity.ai", "perplexity"],
  ["gemini.google.com", "gemini"], ["copilot.microsoft.com", "copilot"], ["claude.ai", "claude"],
];
export const AI_SOURCES = [...new Set(SOURCES.map(([, name]) => name))];
export const CT_MAX = 40;

const match = (/** @type {string} */ host) => SOURCES.find(([h]) => host === h || host.endsWith(`.${h}`))?.[1];

// Which assistant sent this visit, from the address's ?utm_source or else the referrer's host.
export function aiSource(/** @type {string} */ search, /** @type {string} */ referrer) {
  const tagged = match((new URLSearchParams(search).get("utm_source") ?? "").trim().toLowerCase());
  if (tagged) return tagged;
  try { return match(new URL(referrer).hostname); } catch { return undefined; }
}

// Lowercase letters, digits and hyphens, at most 40 characters. The page part is shortened
// before the assistant's name is, and adding the same name twice changes nothing.
export function campaignName(/** @type {string} */ page, /** @type {string | undefined} */ source) {
  const suffix = source ? `-${source}` : "";
  const clean = page.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const base = suffix && clean.endsWith(suffix) ? clean.slice(0, -suffix.length) : clean;
  return base.slice(0, CT_MAX - suffix.length) + suffix;
}
