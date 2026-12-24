import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to move a concert list from Notes or a spreadsheet into a concert app";
const description = "A worked example: turning eight untidy lines from Notes into a list an app can read, dealing with missing dates, exporting a spreadsheet correctly, and checking the result.";
const path = "guides/import-a-concert-list/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

export default function Page() {
  return <ReadingPage title={title} updated="December 23, 2026" lead="Put one concert on each line as artist, date, venue, city, with the date written year first. Most of the work is in the lines you wrote for yourself years ago. The example is a made-up note with eight real concerts in it.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-23"/>

    <h2>1. Start from a copy</h2>
    <p>Duplicate the note or the spreadsheet and work on the copy. The original has details you will want later, such as who you went with. Here is the note:</p>
    <ul>
      <li><code>radiohead lolla 08</code></li>
      <li><code>arcade fire msg, 2nd night, 2010</code></li>
      <li><code>Wilco riviera 2014? w/ Dana</code></li>
      <li><code>PJ wrigley 8/29/24</code></li>
      <li><code>chappell roan lolla thurs 2024</code></li>
      <li><code>Rush UC 7/16/26</code></li>
      <li><code>wilco thalia hall dec 7</code></li>
      <li><code>Interpol + Modest Mouse, Aragon 12/9/26</code></li>
    </ul>
    <p>You can read every line of this. An app cannot know that PJ is Pearl Jam, that UC is the United Center, or which year “dec 7” was.</p>

    <h2>2. Rewrite each line the same way</h2>
    <p>Use artist, date, venue, city, separated by commas:</p>
    <ul>
      <li><code>Radiohead, 2008-08-01, Grant Park, Chicago</code></li>
      <li><code>Arcade Fire, 2010-08-05, Madison Square Garden, New York</code></li>
      <li><code>Wilco, December 2014, Riviera Theatre, Chicago</code></li>
      <li><code>Pearl Jam, 2024-08-29, Wrigley Field, Chicago</code></li>
      <li><code>Chappell Roan, 2024-08-01, Grant Park, Chicago</code></li>
      <li><code>Rush, 2026-07-16, United Center, Chicago</code></li>
      <li><code>Wilco, 2026-12-07, Thalia Hall, Chicago</code></li>
      <li><code>Interpol, 2026-12-09, Aragon Ballroom, Chicago</code></li>
    </ul>
    <p>What changed, and why:</p>
    <ul>
      <li><strong>Nicknames became full names.</strong> Lookups go by the artist’s name, so “PJ” can find the wrong artist or nothing.</li>
      <li><strong>Every date got a year.</strong> “dec 7” was obvious the week you wrote it.</li>
      <li><strong>Dates are year first.</strong> 7/8/24 is July 8 in the United States and August 7 in most of Europe. 2024-07-08 is the same day to everyone, and it sorts correctly.</li>
      <li><strong>Festival sets use the act and the park.</strong> Both Lollapalooza lines are saved under the artist, at Grant Park. If you watched five acts, that is five lines.</li>
      <li><strong>A shared bill is saved under one artist.</strong> Keep Modest Mouse in your notes, or add a second line for them if you want both setlists.</li>
      <li><strong>Remarks came out.</strong> “w/ Dana” is still in the original, ready to add once the concert is in the app.</li>
    </ul>

    <h2>3. Deal with the missing dates</h2>
    <p>Two of these can be worked out from the clue in the note. Arcade Fire played Madison Square Garden on August 4 and 5, 2010, so the second night is August 5. Lollapalooza 2024 began on Thursday, August 1, so “thurs” gives that date.</p>
    <p>The Wilco line cannot. They played the Riviera on six nights in December 2014: the 5th, 6th, 8th, 9th, 11th and 12th. Look for a photo or a ticket email, using <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</p>
    <p>If you find nothing, write only what you know: <code>December 2014</code>, or just <code>2014</code>. Do not put December 1 or January 1 to fill the space. In a year’s time it will look like a real date, and any setlist lookup will search a night the band did not play.</p>

    <h2>4. If the list is in a spreadsheet</h2>
    <p>Make the first row column names, with one concert in each row below: <code>artist, date, venue, city, country, notes</code>. If one column holds “Wrigley Field, Chicago”, split it into two. If you keep a separate sheet for each year, combine them, because a CSV file holds one sheet.</p>
    <p>Then export a CSV:</p>
    <ul>
      <li><strong>Numbers:</strong> File, Export To, CSV.</li>
      <li><strong>Excel:</strong> File, Save As, then CSV UTF-8. The plain CSV option can damage names with accents, such as Sigur Rós.</li>
      <li><strong>Google Sheets:</strong> File, Download, Comma Separated Values.</li>
    </ul>
    <p>Dates are where this usually goes wrong. A spreadsheet often exports a date as 8/29/2024 whatever you typed. In Excel or Google Sheets, add a column with <code>=TEXT(B2,&quot;yyyy-mm-dd&quot;)</code>, where B2 is the first date, and fill it down. Copy that column and paste it over the old dates as values only. The formula is for full dates, so type partial ones such as 2014-12 by hand afterwards, in cells formatted as plain text.</p>
    <p>Open the finished CSV in a text editor and read a few lines. If the dates start with the year there, they are right.</p>

    <h2>5. Import it into Shows</h2>
    <p>In Shows, go to Settings, then Import concerts, and choose where the list is:</p>
    <ul>
      <li><strong>Notes:</strong> paste the lines and tap “Find concerts”. Commas are not required, and it also reads forms like “5/3/94 Nirvana @ Roseland Ballroom”.</li>
      <li><strong>Spreadsheet:</strong> choose the CSV file. The artist and date columns must be there, though a date can be blank. Dates have to be 2024-08-29, 2024-08 or 2024. For a short sheet with other date styles, copy the cells and paste them under Notes instead.</li>
      <li><strong>setlist.fm:</strong> type your username to bring in every concert you marked “I was there”.</li>
    </ul>
    <p>Nothing is saved yet. For the example, Shows lists seven concerts as ready and one under Needs Review:</p>
    <ol>
      <li><strong>Read the ready ones.</strong> Check the artist, date and venue on each, and deselect anything that is wrong. If a pasted line has a full date but no venue, Shows looks the venue up on setlist.fm.</li>
      <li><strong>Open Needs Review.</strong> This holds lines without an exact day and lines it could not read. For Wilco it searches for their concerts at the Riviera in 2014. Pick your night, or tap “Add anyway” to keep December 2014 as the date. It does not choose for you.</li>
      <li><strong>Look at the labels.</strong> “Might already be in Shows” means there is a concert by that artist that could be the same one. Those start deselected.</li>
      <li><strong>Tap Add.</strong> All the selected concerts go in together. You need Shows Pro to add more than your free allowance.</li>
    </ol>
    <p>The import brings in concert details, not photos or setlists. Open a concert with an exact date and Shows looks for its setlist.</p>

    <h2>6. Check the result</h2>
    <p>Compare the number of concerts in the app with the number of lines in your cleaned list. If they differ, look first at lines you skipped and at duplicates. Then open the oldest concert, the newest one and one from the middle, and compare each with the original note.</p>
    <p>Keep the original. It still has Dana in it. Add the people and the remarks to each concert when you have time, starting with the ones you remember best. What is worth writing down is covered in <a href={asset("/guides/keep-track-of-concerts/")}>how to keep track of the concerts you’ve been to</a>.</p>
  </ReadingPage>;
}
