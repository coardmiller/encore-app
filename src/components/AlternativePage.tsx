import type { Metadata } from "next";
import { AlternativeJsonLd } from "@/components/JsonLd";
import { ReadingPage } from "@/components/ReadingPage";
import { findAlternative } from "@/lib/alternatives.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { ROUNDUP } from "@/lib/roundup.mjs";
import { asset, longDate, SUPPORT_EMAIL } from "@/lib/site.mjs";

// What every "alternative to" page shares: the disclosure, the table and the closing link.
// The rows are in this order on each page. Shows' column is the same on all of them and has
// to agree with its column on the roundup page.
const SHOWS = {
  price: "Free to download. Pro is needed to use the app: $3.99 a month, $19.99 a year or $59.99 once. 14-day free trial",
  account: "No",
  ads: "No",
  platforms: "iPhone, with iOS 26 or later",
  setlists: "Yes, when setlist.fm has one, or add your own",
  photos: "Yes",
  importing: "A list from Notes, a spreadsheet (CSV), setlist.fm",
  exporting: "Yes, a journal backup",
  friends: "Note who you went with. No public profile or feed",
  upcoming: "Look one up and add it. No tour alerts",
};
type Facts = Record<keyof typeof SHOWS, string>;
const LABELS: Facts = { price: "Price", account: "Account needed", ads: "Ads", platforms: "Works on", setlists: "Setlists", photos: "Photos and videos", importing: "Import", exporting: "Export", friends: "Friends", upcoming: "Upcoming concerts" };
const ROWS = Object.keys(LABELS) as (keyof Facts)[];

// For a fact the other app's pages say nothing about. Never write "No" for one of these.
export const NOT_STATED = "Not stated";

export function alternativeMetadata(slug: string): Metadata {
  const { title, description, path } = findAlternative(slug);
  return { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };
}

export function AlternativePage({ slug, ct, lead, facts, children }: { slug: string; ct: string; lead: string; facts: Facts; children: React.ReactNode }) {
  const page = findAlternative(slug);
  const { app, title, path, url } = page;
  const checked = longDate(page.updated);
  return <ReadingPage title={title} path={path} ct={ct} lead={lead}>
    <AlternativeJsonLd page={page}/>
    <p>This page is written by the maker of Shows. The facts about <a href={url} rel="noopener">{app}</a> come from its store listings and its maker’s own pages. We did not install or test it.</p>
    <p className="text-[13px]">Checked on {checked}</p>

    <h2>Shows and {app} compared</h2>
    <div className="table-wrap" role="region" aria-label={`Shows and ${app} compared`} tabIndex={0}><table className="compare two">
      <thead><tr><td/><th scope="col">{app}</th><th scope="col">Shows</th></tr></thead>
      <tbody>{ROWS.map((row) => <tr key={row}><th scope="row">{LABELS[row]}</th><td>{facts[row]}</td><td>{SHOWS[row]}</td></tr>)}</tbody>
    </table></div>
    <p>Prices are in US dollars from the US App Store and vary by country.{Object.values(facts).includes(NOT_STATED) && " “Not stated” means we found nothing about it on the pages we read."}</p>

    {children}

    <h2>Other concert apps</h2>
    <p><a href={asset(`/${ROUNDUP.path}`)}>{ROUNDUP.title}</a> compares more of them. If something on this page is wrong, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
  </ReadingPage>;
}
