import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to make a concert wrapped for 2026";
const description = "A worked example: collecting nine concerts from 2026, counting the artists, venues, cities and miles correctly, and turning the numbers into images you can post.";
const path = "guides/concert-wrapped/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

export default function Page() {
  return <ReadingPage title={title} updated="December 23, 2026" lead="A concert wrapped is a set of images showing the concerts you went to in a year. You need a complete list first, then a few numbers counted from it. The example is a Chicago fan with nine concerts. The fan is made up; the concerts all took place in 2026.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-23"/>

    <h2>1. Collect the year’s concerts</h2>
    <p>Start a note with one line per concert: date, artist, venue, city. Then go through these places in order, adding what each one turns up.</p>
    <ol>
      <li><strong>Ticket emails.</strong> In Gmail, search <code>from:ticketmaster after:2025/01/01 before:2027/01/01</code>, then repeat it with <code>from:axs</code> and any other seller you use. Start the search a year early, because the email is dated the day you bought the ticket. Rush announced their 2026 tour in October 2025, so a search limited to 2026 can miss that order.</li>
      <li><strong>Ticket accounts.</strong> Sign in to Ticketmaster and open My Tickets, then look through your orders on AXS. Older orders are not always listed, so use this to check the emails and not to replace them.</li>
      <li><strong>Photos.</strong> In Photos on iPhone, search <code>concert 2026</code>, then scroll through the year month by month. This finds the concerts a friend bought the tickets for, which are in their email and not yours. A photo taken after midnight carries the next day’s date.</li>
      <li><strong>setlist.fm.</strong> If you press “I was there” on concert pages, sign in to <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> and open the list of concerts you attended. It holds only the ones you marked.</li>
    </ol>
    <p>An order proves you bought a ticket. Take off anything you sold, missed or had refunded. The finished list for the example:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Date</th><th>Artist</th><th>Venue</th><th>City</th></tr></thead>
      <tbody>
        <tr><th>May 14</th><td>Twin Peaks</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>June 5</th><td>Bleachers</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>June 26</th><td>Djo</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>July 16</th><td>Rush</td><td>United Center</td><td>Chicago</td></tr>
        <tr><th>September 12</th><td>Brandi Carlile</td><td>Red Rocks Amphitheatre</td><td>Morrison, Colorado</td></tr>
        <tr><th>October 31</th><td>Geese</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>December 4</th><td>Wilco</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>December 7</th><td>Wilco</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>December 9</th><td>Interpol and Modest Mouse</td><td>Aragon Ballroom</td><td>Chicago</td></tr>
      </tbody>
    </table></div>
    <p>Check the night whenever an artist played more than one. Rush were at the United Center on July 16, 18, 20 and 22, and Brandi Carlile played Red Rocks on September 11, 12 and 13. The concert date inside the ticket email settles it. If there is no email, use the method in <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</p>

    <h2>2. Count the numbers</h2>
    <p>These are the figures from that list, with the decision behind each one:</p>
    <div className="table-wrap"><table>
      <thead><tr><th>Number</th><th>Example</th><th>How it was counted</th></tr></thead>
      <tbody>
        <tr><th>Concerts</th><td>9</td><td>One per night. The December 9 double bill is one concert.</td></tr>
        <tr><th>Artists</th><td>12</td><td>Nine headliners, with Wilco counted once and both December 9 headliners included, plus three openers the fan watched: Ne-Hi, Stephen Wilson Jr. and Brigitte Calls Me Baby.</td></tr>
        <tr><th>Venues</th><td>6</td><td>Thalia Hall, the Salt Shed and the Chicago Theatre each appear twice.</td></tr>
        <tr><th>Cities</th><td>2</td><td>Red Rocks is in Morrison, not Denver.</td></tr>
        <tr><th>Most seen</th><td>Wilco, 2</td><td>Leave this out if every artist appears once.</td></tr>
        <tr><th>Busiest month</th><td>December, 3</td><td>Leave this out if two months tie.</td></tr>
        <tr><th>Farthest</th><td>About 930 miles</td><td>Chicago to Red Rocks, one way, in a straight line.</td></tr>
        <tr><th>First and last</th><td>Twin Peaks, Interpol and Modest Mouse</td><td>May 14 and December 9.</td></tr>
      </tbody>
    </table></div>
    <p>The artist count changes most with how you count. Without the openers this year has nine artists, and with them it has twelve. Either is fine if you label it, for example “12 artists, openers included”.</p>
    <p>For miles, right-click your home in Google Maps on a computer, choose “Measure distance”, then click the venue. That gives the straight line. Driving distance is longer, so use one method for every concert and say whether the total is one way or there and back.</p>
    <p>If you have a ticket for a concert between now and December 31, wait until after it. One more night changes several of these figures.</p>

    <h2>3. Make the images by hand</h2>
    <p>Any design tool will do. For Instagram Stories or TikTok, set the canvas to 1080 by 1920 pixels.</p>
    <ol>
      <li><strong>Plan five images.</strong> For the example: “9 concerts in 2026”; “12 artists, 6 venues, 2 cities”; “Most seen: Wilco, 2 concerts”; “Farthest: Red Rocks, 930 miles from home”; and the full list of nine.</li>
      <li><strong>Make the first one and duplicate it.</strong> Put one of your own photos behind the text and darken it until the words are easy to read. Copying the page keeps the type and margins the same on all five.</li>
      <li><strong>Match each photo to its fact.</strong> The Wilco image needs a photo from one of the Wilco nights.</li>
      <li><strong>Keep text away from the top and bottom.</strong> Instagram covers those areas with your name and the reply box. Leaving about 270 pixels clear at the top and 380 at the bottom avoids both.</li>
      <li><strong>Check the list image on your phone.</strong> Nine lines fit. With thirty concerts, split the list into two images or show artist names only.</li>
    </ol>
    <p>Export as PNG, and read every date against your list once more before you post.</p>

    <h2>4. Make them in Shows</h2>
    <p>Shows builds the pages from the concerts saved in it. It needs at least three from 2026, and the year in review is offered from December 1 to January 31. You need Shows Pro to add more concerts after your free allowance.</p>
    <ol>
      <li>Get the list in. Go to Settings, then Import concerts, and paste it. The format is covered in <a href={asset("/guides/import-a-concert-list/")}>how to move a concert list from Notes or a spreadsheet into a concert app</a>.</li>
      <li>To include miles, add your home ZIP code in Settings. Shows measures one way in a straight line from there.</li>
      <li>To include songs, open each imported concert so Shows can look for its setlist. The songs page needs setlists from at least two concerts.</li>
      <li>Open Stats and tap the card at the top, “2026 in concerts”. It plays your year a page at a time: the total, your months, most seen artist, artists, a map of the places, miles, songs, and your first and latest concerts. A page is left out when there is not enough to fill it.</li>
      <li>On any page you want to post, tap the share button and choose Video or Image. Both are 1080 by 1920. Images carry a small “Made with Shows” badge.</li>
    </ol>
    <p>The artist total can be lower than yours. Shows counts the artist each typed or pasted concert is saved under, so the example comes out at 8: Modest Mouse and the three openers are not counted. Saving an opener as its own concert adds the artist, but it also raises the concert total by one.</p>
  </ReadingPage>;
}
