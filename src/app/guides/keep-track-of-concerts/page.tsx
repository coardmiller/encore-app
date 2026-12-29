import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to keep track of the concerts you've been to";
const description = "What you have to write down yourself because nobody else records it, what you can look up later, four places to keep it compared, and how to catch up on years of concerts you never logged.";
const path = "guides/keep-track-of-concerts/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

export default function Page() {
  return <ReadingPage title={title} updated="December 11, 2026" lead="For a big concert, the date, the venue and the setlist are on setlist.fm and can be looked up years later. Who you went with, your photos and what happened that night are not recorded anywhere, so write those down the morning after.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-11"/>

    <h2>What nobody else will record for you</h2>
        <ul>
      <li><strong>Who you went with.</strong> Full names. In ten years “went with Sam” will not tell you which Sam.</li>
      <li><strong>Three photos, chosen that week.</strong> You can still tell which ones are good. Later they are forty near-identical pictures of a stage, mixed in with everything else you photographed that month.</li>
      <li><strong>One line about what happened.</strong> Write the thing a setlist cannot show: the guest who walked on, the rain, the song they stopped and started again, where you were standing. Skip “great show”; it will not remind you of anything.</li>
      <li><strong>The opening act.</strong> The headliner’s setlist page usually does not name them, and openers are the hardest part of a night to recover.</li>
      <li><strong>Which night.</strong> When a band plays the same venue two or three nights running, the pages look almost the same. The day of the week is enough to tell them apart.</li>
    </ul>

    <h2>What you can look up later</h2>
    <p>For a large tour, the date, the venue, the tour name and the full setlist are recorded on <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> by other fans, often by the next morning. You do not need to type out twenty song titles.</p>
    <p>A club show, a local band or a support slot may never be listed anywhere. For those, write down the date and the songs you recognised as well.</p>

    <h2>When to do it</h2>
    <p>The next morning. It takes about two minutes then, the setlist has usually been posted, and you still know which photos are worth keeping. A month later most people remember the artist and the venue and not much more.</p>

    <h2>Where to keep it</h2>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th></th><th>Notes or a spreadsheet</th><th>setlist.fm</th><th>Concert Archives</th><th>Shows</th></tr></thead>
      <tbody>
        <tr><th>Cost</th><td>Free</td><td>Free</td><td>Free, with paid tiers</td><td>Free to download; Pro to keep adding</td></tr>
        <tr><th>Setlists</th><td>Typed by you</td><td>Yes, it is the source</td><td>Yes</td><td>Brought in from setlist.fm</td></tr>
        <tr><th>Your photos</th><td>Kept elsewhere</td><td>No</td><td>Yes</td><td>Yes, with videos</td></tr>
        <tr><th>Stats</th><td>Only what you build</td><td>Yes</td><td>Yes</td><td>Yes, with a map and a year in review</td></tr>
        <tr><th>Account</th><td>No</td><td>Yes</td><td>Yes</td><td>No</td></tr>
        <tr><th>Where it lives</th><td>Your own file</td><td>Their website</td><td>Their website and apps</td><td>Your iPhone and your iCloud</td></tr>
      </tbody>
    </table></div>
    <ul>
      <li><strong>A note or spreadsheet</strong> suits you if a plain list is all you want, and the file stays readable whatever happens to any app. Give each concert one row, with the date written year first (2010-08-05) so the list sorts itself.</li>
      <li><strong>setlist.fm</strong> suits you if the songs are what you care about. Sign in and press “I was there” on a concert’s page. The limit is that you can only mark a concert that has a page, so for a missing one you first have to add it yourself.</li>
      <li><strong>Concert Archives</strong> suits you if you already have a long list somewhere. It imports from setlist.fm, Songkick and spreadsheets.</li>
      <li><strong>Shows</strong> suits you if you want the photos and the setlist together on your phone, with no account and no public profile. It is iPhone only.</li>
    </ul>
    <p>Bandsintown and Songkick do a different job: telling you when artists you like are coming to your city.</p>

    <h2>Catching up on the concerts you never logged</h2>
    <p>Start with a list of concerts and add the dates afterwards. Working in date order stops at the first concert you cannot place.</p>
    <ol>
      <li><strong>List from memory by place.</strong> Go through the cities you have lived in and the venues in each one. A venue is easier to remember a concert by than a year. Write artist and venue only.</li>
      <li><strong>Add the people.</strong> For each friend you used to go with, ask what you saw together. This usually adds concerts you had forgotten.</li>
      <li><strong>Let your phone add more.</strong> In Photos on iPhone, search <code>concert</code>, then each venue’s city. In your email, search the names of the ticket sellers you have used. The exact searches are in <a href={asset("/guides/find-your-past-concerts/")}>how to find out which concerts you’ve been to</a>.</li>
      <li><strong>Now find the dates,</strong> ten concerts at a sitting. The method is in <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</li>
      <li><strong>Leave the gaps in.</strong> A concert with “spring 2009?” for a date still belongs on the list. Mark the guess so you can fix it later.</li>
    </ol>

    <h2>Doing it in Shows</h2>
    <ol>
      <li>Tap the plus button and type who you saw, then where or when, for example a year and a city.</li>
      <li>Pick the concert from the list. The date and the venue come with it, and so does the setlist when setlist.fm has one. If the concert is not listed, enter it yourself.</li>
      <li>Add your three photos or videos, who you went with and your one line.</li>
    </ol>
    <p>You can also start from a photo taken that night. Shows reads when and where it was taken and looks for a concert that fits.</p>
  </ReadingPage>;
}
