import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("find-a-concert-setlist");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="Search setlist.fm for the artist, year and city, then check the date and venue before you trust the songs. The example is Pearl Jam at Wrigley Field in Chicago in 2024, where they played two nights with very different setlists.">
    <GuideJsonLd guide={guide}/>

    <h2>1. Find the page for your concert</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> is a free site where fans record what was played at each concert. Type the artist, the year and the city into its search box:</p>
    <p><code>Pearl Jam 2024 Chicago</code></p>
    <p>You are looking for Wrigley Field, and there are two dates: Thursday, August 29 and Saturday, August 31. Each night has its own page. If you do not know the year, or the search does not find the concert, start with <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</p>

    <h2>2. Check it is your night</h2>
    <p>Pearl Jam change the set every night. They played 26 songs on the Thursday and 25 on the Saturday, and only seven were in both: Given to Fly, Wreckage, Even Flow, Dark Matter, Porch, Setting Sun and Alive. If you remember Even Flow and Alive, you have not narrowed it down. These would:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th>Thursday, August 29</th><th><Out href="https://www.setlist.fm/setlist/pearl-jam/2024/wrigley-field-chicago-il-53aa4335.html">Saturday, August 31</Out></th></tr></thead>
      <tbody>
        <tr><th>Opened with</th><td>Release</td><td>Garden</td></tr>
        <tr><th>Closed with</th><td>Rockin’ in the Free World</td><td>Little Wing</td></tr>
        <tr><th>Played only that night</th><td>Black, Corduroy, Daughter</td><td>Jeremy, Rearviewmirror, Yellow Ledbetter</td></tr>
        <tr><th>Guest moment</th><td>A fan sang Won’t Tell with Eddie Vedder</td><td>Glen Hansard sang Falling Slowly</td></tr>
      </tbody>
    </table></div>
    <p>Two details on these pages can mislead you:</p>
    <ul>
      <li><strong>Songs played from tape.</strong> The Saturday page begins with Dark Entree and ends with a Tom Waits song. Both were recordings played over the speakers. The first song the band performed was Garden.</li>
      <li><strong>Part of a song.</strong> On the Thursday, Vedder started Better Man, then switched to Corduroy. You may remember hearing a song that is not listed as played in full.</li>
    </ul>
    <p>A tour playlist or an “average setlist” is no use for this. It shows what the band usually played on the tour, not what they played on your night. Bands with a fixed production are easier, because one night is close to the next, but still check the encore.</p>

    <h2>3. Find the opening act’s songs</h2>
    <p>The headliner’s page has only the headliner’s songs. The Saturday page does name the other act, Glen Hansard, with a start time of 7:00 PM. His set has its own entry under his name, same venue and same date. He played eight songs, ending with Revelate.</p>
    <p>When the page does not name an opener, look at the ticket email or the poster, or search the artist, venue and date for a review. Then search for the opener by name.</p>

    <h2>4. Find a festival set</h2>
    <p>Search for the act, not the festival, because each act has its own setlist. For Chappell Roan at Lollapalooza in Chicago, search <code>Chappell Roan 2024 Chicago</code> and look for August 1, 2024. The venue is Grant Park, where the festival is held. Her set ended with Pink Pony Club.</p>
    <p>For a whole festival day, write down the acts you watched first, then look up each one.</p>

    <h2>5. When the setlist is empty or incomplete</h2>
    <p>A page can exist with a date and venue and no songs, or stop after the first few. If the concert was last night, look again in a day or two. If it was longer ago, rebuild the list from evidence:</p>
    <ol>
      <li><strong>Your own videos.</strong> Sort them by time. Each clip gives you a song and its place in the order.</li>
      <li><strong>Other people’s videos.</strong> Search YouTube for the artist, venue and date. Check the date in the description, since clips from the previous night often come up too.</li>
      <li><strong>An official recording.</strong> Some bands sell recordings of their concerts, and the track list is public. Both Wrigley nights are <Out href="https://www.nugs.net/live-download-of-pearl-jam-wrigley-field-chicago-il-08-29-2024-mp3-flac-or-online-music-streaming/37007.html">listed on nugs.net</Out> with every song in order.</li>
      <li><strong>A photo of the printed setlist.</strong> This is what the band planned. On the Saturday at Wrigley, two songs on the written list were not played.</li>
    </ol>
    <p>You can then fix the page for everyone. Sign in to setlist.fm with a free account, open the concert, choose “Edit setlist”, and add the songs you can support. Every edit needs a source, such as a video link or the fact that you were there. If you know a song was played but cannot name it, enter <code>@Unknown</code> on that line. If the concert has no page at all, use “Add Setlist” at the top of the site.</p>
    <p>For a small concert with no videos, write down the songs you are sure of and note that the list is incomplete.</p>

    <h2>6. Keep it with the concert</h2>
    <p>Copy the songs somewhere you keep the date and your photos, along with the link to the page. The page can be corrected later, and the link takes you to the current version. To listen to the songs in order, see <a href={asset("/guides/setlist-to-playlist/")}>how to turn a concert setlist into an Apple Music or Spotify playlist</a>.</p>
    <p>In Shows, the setlist comes in when you add the concert. Type the artist, the year and the city, and pick your night from the list. The other cases work like this:</p>
    <ul>
      <li><strong>No setlist yet.</strong> The concert is saved without one. While it has no songs, Shows looks again when you open the concert, up to once a day. It needs the exact date. You can also tap “Add songs manually”.</li>
      <li><strong>An incomplete setlist.</strong> Shows does not replace songs you have already saved on its own. After the setlist.fm page has been filled in, tap “Find another setlist” under the songs, then “Import this setlist”, and confirm. To correct a song yourself, tap the pencil and choose “Edit setlist”.</li>
      <li><strong>Openers and festivals.</strong> The concert page names the opening acts when Ticketmaster or setlist.fm lists them, without their songs. To keep an opener’s setlist or a second festival set, add that act as its own concert on the same date.</li>
    </ul>
  </ReadingPage>;
}
