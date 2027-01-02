import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PrintButton } from "@/components/PrintButton";
import { ReadingPage } from "@/components/ReadingPage";
import { alternates } from "@/lib/i18n/index.mjs";
import { PAGE_CT } from "@/lib/site.mjs";
import { CONCERT_LOG } from "@/lib/tools.mjs";
import "./concert-log.css";

const { title, description, path } = CONCERT_LOG;
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path } };

const COLUMNS = ["Date", "Artist", "Venue", "City", "Who I went with", "Notes"];
const ROWS = 20;

// The only part of the page that prints.
function Sheet() {
  return <div className="log-sheet" role="region" aria-label="Concert log sheet" tabIndex={0}>
    <table>
      <caption>Concert log</caption>
      <thead><tr>{COLUMNS.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{Array.from({ length: ROWS }, (_, row) => <tr key={row}>{COLUMNS.map((c) => <td key={c}/>)}</tr>)}</tbody>
    </table>
  </div>;
}

export default function Page() {
  return <ReadingPage title={title} path={path} ct={PAGE_CT.concertLog} after={<Sheet/>}>
    <BreadcrumbJsonLd trail={[["Guides", "guides/"], [title, path]]}/>
    <p>This is a blank sheet for writing down the concerts you go to. It has 20 rows and fits on one page, US Letter or A4.</p>
    <p>Press Print, or Command-P on a Mac and Ctrl-P on Windows. Only the sheet prints.</p>
    <PrintButton/>
    <h2>Keep the log on your iPhone</h2>
    <p>The Shows app keeps the same log, with the setlist and your photos attached to each concert. Pick the band and type the year, and it finds the concert and saves the setlist if setlist.fm has one. There are no ads and you don’t need an account.</p>
  </ReadingPage>;
}
