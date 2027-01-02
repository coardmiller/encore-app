import { alternativeMetadata, AlternativePage, NOT_STATED } from "@/components/AlternativePage";
import { asset, PAGE_CT } from "@/lib/site.mjs";

export const metadata = alternativeMetadata("gigs");

export default function Page() {
  return <AlternativePage slug="gigs" ct={PAGE_CT.altGigs}
    lead="This page is for people who use Gigs: Concert Tracker, or are thinking about it, and want to see another iPhone app. Shows is a private concert journal for iPhone. It keeps the setlist, your photos and your notes for each concert, with no ads and no account."
    facts={{
      price: "Free to start. Gold $2.99 a month. Annual listed at $9.99 and $19.99, lifetime at $29.99 and $59.99",
      account: NOT_STATED,
      ads: "Gold is ad-free",
      platforms: "iPhone and iPad, with iOS 26.1 or later",
      setlists: "Yes",
      photos: "Yes. Unlimited with Gold",
      importing: "setlist.fm, Concert Archives, CSV. Unlimited with Gold",
      exporting: "CSV, with Gold",
      friends: "Share gigs and stats",
      upcoming: "Yes, with a heads-up when new shows are announced",
    }}>
    <h2>Where Gigs is the better choice</h2>
    <ul>
      <li><strong>You want to find your next concert.</strong> Gigs suggests upcoming concerts and gives you a heads-up when artists you saved announce new ones. Shows has no tour alerts.</li>
      <li><strong>You want to start without paying.</strong> Gigs is free to start, and Gold is optional. Shows needs Pro after the trial.</li>
      <li><strong>You use an iPad.</strong> Gigs has an iPad app. Shows is only on iPhone.</li>
      <li><strong>You want your ticket in the app.</strong> Gigs keeps the ticket and its barcode, and can put a countdown on your Home Screen or Lock Screen.</li>
      <li><strong>You want to import from Concert Archives directly.</strong> Shows would need a spreadsheet from it.</li>
    </ul>

    <h2>Where Shows is different</h2>
    <ul>
      <li><strong>It is mainly for concerts you have been to.</strong> You can look up an upcoming concert and add it, and Shows will not suggest others.</li>
      <li><strong>There are no ads.</strong> In Gigs, going ad-free is part of Gold.</li>
      <li><strong>Every Pro plan is the same.</strong> Monthly, annual and lifetime all include photos, imports, iCloud sync and export.</li>
      <li><strong>There is no account.</strong> Your concerts are saved on your iPhone and sync through your own iCloud. The pages we read for Gigs do not say whether it needs an account.</li>
      <li><strong>You add a concert by band and year.</strong> Pick the band and type the year, and Shows finds the concert. It saves the setlist when setlist.fm has one.</li>
    </ul>

    <h2>Moving your concerts over</h2>
    <ol>
      <li>Export a CSV file from Gigs. This needs Gigs Gold.</li>
      <li>Open it and check that it has a column for the artist and a column for the date.</li>
      <li>In Shows, go to Settings, then Import concerts, and choose the file.</li>
    </ol>
    <p>We have not tried this with a Gigs file, so read the list Shows gives you before you add it. Photos do not come across. <a href={asset("/guides/import-a-concert-list/")}>How to import a concert list</a> covers the column names and date formats.</p>
    <p>If your concerts are also marked on setlist.fm, you can skip the file. Type your setlist.fm username in Shows to import them from there.</p>
  </AlternativePage>;
}
