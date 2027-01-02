export const BASE_PATH: string; export const SITE_URL: string; export const APP_ID: string;
export const APP_STORE_LIVE: boolean; export const APP_STORE_URL: string; export const PROVIDER_ID: string; export const SUPPORT_EMAIL: string;
export function asset(path: string): string;
export const SITE_UPDATED: string; export const PAGE_CT: { home: string; faq: string; guides: string; roundup: string; concertLog: string; altArchives: string; altMomento: string; altGigs: string };
export function appStoreUrl(ct: string): string; export function longDate(iso: string, locale?: string): string;
