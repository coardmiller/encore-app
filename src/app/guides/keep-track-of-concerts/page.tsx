import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to keep track of the concerts you've been to";
const description = "What to write down after a concert, and four ways to keep it: a notes file, setlist.fm, Concert Archives or a concert tracker app like Shows.";
const path = "guides/keep-track-of-concerts/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

export default function Page() {
  return <ReadingPage title={title} updated="December 11, 2026" lead="Write down six things the morning after, and keep them somewhere you will still have in ten years. Any of the four ways below works; they differ in what they do with the list afterwards.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-11"/>
    <h2>What to write down</h2>
    <ol>
      <li><strong>The date.</strong> It is the first thing people forget, and everything else can be looked up from it.</li>
      <li><strong>The venue and the city.</strong></li>
      <li><strong>Who played,</strong> including the opener.</li>
      <li><strong>Who you went with.</strong></li>
      <li><strong>The setlist,</strong> or at least what they opened and closed with.</li>
      <li><strong>Two or three photos and one line about the night.</strong></li>
    </ol>
    <h2>Four ways to keep it</h2>
    <h3>A notes file or spreadsheet</h3>
    <p>Free, works on anything, and yours to keep. You get no setlists and no stats, and the photos live somewhere else.</p>
    <h3>setlist.fm</h3>
    <p>Free. Sign in and mark “I Was There” on a concert’s setlist; it counts the concerts you attended and builds statistics from them, and you can keep a private note on each one. It is a website built around setlists, so a concert only counts once its setlist page exists.</p>
    <h3>Concert Archives</h3>
    <p>A concert diary with setlists, photos, videos and stats. It can import from setlist.fm, Songkick and spreadsheets, which helps if you already have a long list. It is free to start, with paid tiers.</p>
    <h3>Shows</h3>
    <p>A private journal on your iPhone: the concert, its setlist and the photos and videos you took that night, with stats, a map and a year in review. There is no account. It is iPhone only, and free to download; Shows Pro is needed to keep adding concerts.</p>
    <p>Bandsintown and Songkick are built for the other half of the job: finding out when artists you like are playing near you.</p>
    <h2>Which one to pick</h2>
    <ul>
      <li>If you only want a list, use a note or a spreadsheet. It will outlast every app.</li>
      <li>If you care most about the songs, and you are happy keeping your list on a website, use setlist.fm.</li>
      <li>If you already have years of concerts in a spreadsheet or on another site and want to bring them in, look at Concert Archives.</li>
      <li>If you want the photos and the setlist kept together on your phone, without an account, use Shows.</li>
    </ul>
    <h2>Keeping track with Shows</h2>
    <ol>
      <li>Tap the plus button and type who you saw. Then type where or when, for example a year and a city.</li>
      <li>Pick the concert from the list. Shows brings in the date, the venue and the setlist when setlist.fm has one.</li>
      <li>Add the photos and videos you took that night, who you went with and a line about it.</li>
    </ol>
    <p>If the concert is not found you can enter it yourself. For older concerts, see <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</p>
  </ReadingPage>;
}
