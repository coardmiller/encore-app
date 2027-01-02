export const BASE_PATH = "";
export const SITE_URL = "https://www.getshows.app"; // getshows.app redirects here
export const APP_ID = "6810457286";
// Shows 1.0 was released on December 1, 2026.
export const APP_STORE_LIVE = true;
// The sitemap's "last changed" date for the home page, the FAQ, the guides index and support.
// Bump it when any of those pages changes. Guides carry their own dates in guides.mjs.
export const SITE_UPDATED = "2027-01-02";
// App Store campaign links: the store reports page views and downloads by the ct name, so each
// page has its own. The guides' names are in guides.mjs. The home page and the structured data use "website".
export const PAGE_CT = { home: "website", faq: "web-faq", guides: "web-guides", roundup: "web-roundup", concertLog: "web-tool-log", altArchives: "web-alt-archives", altMomento: "web-alt-momento", altGigs: "web-alt-gigs" };
export const PROVIDER_ID = "128437869";
export const appStoreUrl = (ct) => `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=${PROVIDER_ID}&ct=${ct}&mt=8`;
export const APP_STORE_URL = appStoreUrl(PAGE_CT.home);
export const SUPPORT_EMAIL = "coard@freespaceapps.com";
export const asset = (path) => `${BASE_PATH}${path}`;
// "2026-12-28" as "December 28, 2026", or the same date the way another language writes it.
export const longDate = (iso, locale = "en-US") => new Date(iso).toLocaleDateString(locale, { dateStyle: "long", timeZone: "UTC" });
