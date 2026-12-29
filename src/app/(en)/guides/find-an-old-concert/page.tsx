import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("find-an-old-concert");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="If you remember the band, the city and roughly the year, you can usually find the exact night. The example used throughout is Arcade Fire in New York in 2010.">
    <GuideJsonLd guide={guide}/>

    <h2>1. Search setlist.fm with three plain words</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> is a free site where fans record what was played at each concert. Its search box takes ordinary words, so type the artist, the year and the city:</p>
    <p><code>Arcade Fire 2010 New York</code></p>
    <p>That search returns four results:</p>
    <ul>
      <li>November 13, 2010: Saturday Night Live</li>
      <li>August 12, 2010: The Daily Show</li>
      <li>August 5, 2010: Madison Square Garden</li>
      <li>August 4, 2010: Madison Square Garden</li>
    </ul>
    <p>Television appearances are listed as concerts, so ignore the first two. The other two are the same venue on consecutive nights, so the search has found the week but not the night.</p>

    <h3>If the plain search does not find it</h3>
    <ul>
      <li><strong>You are not sure of the year.</strong> Open the artist’s page, choose “Show filter options” and use the Year menu. Each year shows how many concerts it has, and a second menu narrows by venue.</li>
      <li><strong>You remember the venue but not the year.</strong> Open the venue’s page and pick the artist from the “All Artists” menu. Do not scroll instead: Madison Square Garden alone has about 7,000 setlists.</li>
      <li><strong>You need a date range.</strong> <Out href="https://www.setlist.fm/search/advanced">Advanced search</Out> has no year box. Set From to January 1 and To to December 31 of the year you want. It has no state box either, so search by city.</li>
    </ul>

    <h2>2. Work out which night you were at</h2>
    <p>Open both setlists side by side. For the two Madison Square Garden nights:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-43d5bf87.html">Wednesday, August 4</Out></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-33d5b859.html">Thursday, August 5</Out></th></tr></thead>
      <tbody>
        <tr><th>Opened with</th><td>Ready to Start</td><td>Ready to Start</td></tr>
        <tr><th>Closed with</th><td>Wake Up</td><td>Wake Up</td></tr>
        <tr><th>Played only that night</th><td>Half Light II (No Celebration)</td><td>Empty Room</td></tr>
        <tr><th>Encore began with</th><td>Keep the Car Running</td><td>Neighborhood #1 (Tunnels)</td></tr>
        <tr><th>Noted on the page</th><td></td><td>Streamed live on YouTube; the band restarted Sprawl II</td></tr>
      </tbody>
    </table></div>
    <p>Both nights opened and closed with the same songs, and most of the middle is shared too. The songs only settle it if you clearly remember one of the differences. Usually you need something with a date on it. In the order most likely to work:</p>
    <ol>
      <li><strong>A photo from that night.</strong> In Photos on iPhone, tap Search and type the city, a month and year such as <code>August 2010</code>, or <code>concert</code>. Open a photo and swipe up to see the date, the time and a map. One catch: a photo taken after midnight carries the next day’s date. If the search misses it, try the other ways in <a href={asset("/guides/find-concert-photos-on-iphone/")}>how to find your concert photos and videos on iPhone</a>.</li>
      <li><strong>The ticket email.</strong> In Gmail, search <code>from:ticketmaster (subject:tickets OR subject:order OR subject:confirmation) before:2011/01/01</code>, changing the seller and the year. The date the email arrived is the day you bought the ticket. The concert date is inside the email.</li>
      <li><strong>The day of the week.</strong> Search results show only the date, so work out the weekday. If you remember going straight from work with nothing on the next morning, a Thursday fits better than a Wednesday.</li>
      <li><strong>Whoever you went with.</strong> Ask them to run the same photo search. Their camera roll may go back further than yours.</li>
      <li><strong>Your ticket account.</strong> On Ticketmaster, sign in and open My Tickets. Older orders are sometimes listed and sometimes not, so try the email first.</li>
      <li><strong>Apple Wallet.</strong> If the ticket was in Wallet, tap the More button, then Expired. To save what you find there, see <a href={asset("/guides/keep-a-digital-concert-ticket/")}>how to keep a digital concert ticket as a keepsake</a>.</li>
    </ol>
    <p>Google Maps Timeline is often suggested for this. It rarely helps: it is off unless you turned it on, and it deletes anything older than 3, 18 or 36 months unless you switched that off.</p>

    <h2>3. If the concert is not on setlist.fm</h2>
    <p>Small venues, support slots and older concerts are the usual gaps. Try these next:</p>
    <ul>
      <li><strong>Songkick.</strong> On the artist’s page, choose “Show all past events”. It lists dates and venues without songs, newest first, and there is no year menu, so you page back to the year you want.</li>
      <li><strong>A review.</strong> Search the artist, the venue and the year together. Local papers and music sites reviewed the larger concerts with the date in the first line, and reviews often name the opening act, which the headliner’s setlist page usually does not.</li>
      <li><strong>The opening act’s own page.</strong> If you remember who opened, search for them instead. A small band has far fewer concerts to look through.</li>
    </ul>
    <p>If you find the date somewhere else, you can add the concert to setlist.fm yourself with a free account, using “Add setlist”. They ask for songs that were actually played, not the ones you assume were.</p>
    <p>If you find nothing, save the concert anyway with the month and year you believe, and say in your notes that the date is a guess. You can correct the date if you find it later.</p>

    <h2>4. Save what you found</h2>
    <p>Keep the date, the venue, the songs, and how you worked out which night it was. Where to keep it is covered in <a href={asset("/guides/keep-track-of-concerts/")}>how to keep track of the concerts you’ve been to</a>.</p>
    <p>Shows does step 1 inside the app. Type the artist, then a year and a city, and it lists the matching concerts with their dates and venues. Pick yours and the setlist comes in with it when setlist.fm has one. You can also start from a photo taken that night: Shows reads when and where it was taken and looks for a concert that fits, which answers the two-nights question at the same time.</p>
  </ReadingPage>;
}
