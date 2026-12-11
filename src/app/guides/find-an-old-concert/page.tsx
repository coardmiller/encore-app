import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to find the date and setlist of a concert from years ago";
const description = "You remember the band but not the night. Six places to look, in the order most likely to work, and how to save the concert once you find it.";
const path = "guides/find-an-old-concert/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

export default function Page() {
  return <ReadingPage title={title} updated="December 11, 2026" lead="Start with the artist, a rough year and the city. That is usually enough to find the exact night, and once you have the date the setlist is easy.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-11"/>
    <h2>Where to look</h2>
    <ol>
      <li><strong>setlist.fm.</strong> Search for the artist, then narrow by year and city. It holds millions of setlists, each with its date and venue. Fans add them, so small or very old concerts can be missing.</li>
      <li><strong>Your photos.</strong> Search your photo library for the city, the venue or the year. A photo from that night carries the date it was taken.</li>
      <li><strong>Your email.</strong> Search for the artist or the venue together with “ticket” or “order”. Ticket confirmations usually name the date.</li>
      <li><strong>Your ticket account.</strong> On Ticketmaster, past orders are under My Tickets in the account you bought with. Tickets bought by phone or at an outlet may not be listed.</li>
      <li><strong>Google Maps Timeline,</strong> if you had it turned on. It is now kept on your device, and anything older than your auto-delete setting is gone.</li>
      <li><strong>Whoever you went with.</strong> Someone kept the ticket stub or posted about it.</li>
    </ol>
    <h2>When you only half remember</h2>
    <ul>
      <li>If you know the venue but not the year, look at the artist’s tour history for that city. Most artists play a city once per tour.</li>
      <li>If you know the season, the tour name narrows it. Setlist pages are grouped by tour.</li>
      <li>If the setlist is missing, the date and venue are still worth saving. You can add the songs you remember.</li>
    </ul>
    <h2>Saving it in Shows</h2>
    <p>Shows does this search for you. Type the artist, then a year and a city, and it lists the concerts that match with their dates and venues. Pick yours and the setlist comes with it when setlist.fm has one.</p>
    <p>You can also start from a photo or a ticket screenshot. Shows reads when and where the photo was taken and looks for a concert that fits.</p>
    <p>More on what to save is in <a href={asset("/guides/keep-track-of-concerts/")}>how to keep track of the concerts you’ve been to</a>.</p>
  </ReadingPage>;
}
