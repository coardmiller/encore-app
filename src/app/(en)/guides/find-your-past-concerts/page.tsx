import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("find-your-past-concerts");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="Search your email for ticket orders first, then look through your photos for the concerts someone else paid for. The example follows one concert, Billie Eilish at Madison Square Garden on October 17, 2024, through each place it could turn up. The fan is made up; the concert and the dates are real.">
    <GuideJsonLd guide={guide}/>

    <p>Open a note and add a line for everything you find: artist, venue, date, and where you found it. Leave blanks for now.</p>

    <h2>1. Search your email</h2>
    <p>In Gmail, start with one seller and one year:</p>
    <p><code>from:ticketmaster after:2024/01/01 before:2025/01/01 <span style={{ whiteSpace: "nowrap" }}>-category:promotions</span></code></p>
    <p>The last part leaves out what Gmail filed under Promotions, which is where marketing emails usually go. For the example, look for an order from about May 2024. General sale for the Madison Square Garden concerts opened on May 3, more than five months before the concert. Open the email and copy the concert date from inside it.</p>
    <p>Change the year and repeat. Then run these:</p>
    <ul>
      <li><code>from:axs</code>: AXS orders. AXS lists <code>guestservices@boxoffice.axs.com</code> as the address its e-tickets come from.</li>
      <li><code>from:ticketmaster transfer</code>: tickets a friend sent you. The order email went to them. A transfer can also arrive by text or WhatsApp, so check your messages too.</li>
      <li><code>&quot;Madison Square Garden&quot;</code>: a venue you go to often. This finds sellers you have forgotten and emails from friends making plans.</li>
      <li><code>in:anywhere from:ticketmaster</code>: every Ticketmaster email, with Spam and Trash included. Gmail leaves both out otherwise.</li>
    </ul>
    <p>If a year you remember well comes back empty, remove <code>-category:promotions</code> and try again, in case Gmail filed the order there. Then try <code>from:</code> with the other sellers you have used, such as SeatGeek, StubHub or the venue’s own box office.</p>
    <p>In Apple Mail on iPhone, tap the search field and type <code>Ticketmaster order</code>. Choose all mailboxes above the results, then use the Before and After options to work through one year at a time. Apple does not list the Gmail codes above as working in Mail, so type plain words here.</p>
    <p>Repeat this in every address you have bought tickets with, including an old school or work one if you can still open it.</p>

    <h2>2. Check your ticket accounts</h2>
    <p>An order whose email you deleted may still be listed in your account. Neither seller’s help pages say how many years back the list goes.</p>
    <ul>
      <li><strong>Ticketmaster.</strong> Sign in and select My Tickets. Take the artist, venue and date from the order itself, because receipts are unavailable once the event is more than 90 days old.</li>
      <li><strong>AXS.</strong> Sign in at AXS.com and click “Your Tickets”, or tap the ticket icon at the bottom of the app. For past orders, sign in at AXS.com and click Orders, which lists your ticket transactions. Some venues have their own AXS account page, and the link to it is in the confirmation email.</li>
      <li><strong>Live Nation.</strong> For tickets you already bought, its <Out href="https://help.livenation.com/hc/en-us/articles/36339509492369">help page</Out> sends you to whichever company sold them. Look there.</li>
    </ul>
    <p>An account shows only the orders made with the email address you signed in with. A ticket a friend transferred to you, and you accepted, is in your account too, and Ticketmaster may show its price as $0. If your friend kept both tickets on their phone, your account has no trace of the night. For StubHub and SeatGeek, guest orders and orders that have gone missing, see <a href={asset("/guides/see-past-ticketmaster-orders/")}>how to see your past orders on Ticketmaster, AXS, StubHub and SeatGeek</a>.</p>

    <h2>3. Look through your photos</h2>
    <p>In Photos on iPhone, tap the Search button and type <code>concert</code>. Tap the Sort and Filter button, then Captured, so the results run in the order they were taken. Scroll through and stop at each new stage. To check one month, try the city with it: <code>New York October 2024</code>. If that finds nothing, search the month alone.</p>
    <p>Then use the map, which is quicker for a venue you have been to many times:</p>
    <ol>
      <li>Tap Library, tap the Sort and Filter button, then tap Show Map.</li>
      <li>Pinch to zoom in on the venue. For the example, that is Madison Square Garden, above Penn Station in Manhattan.</li>
      <li>Tap the thumbnail on the building to see everything you took there, whatever the year.</li>
      <li>Open one photo from each night and swipe up for the date.</li>
    </ol>
    <p>Expect some basketball and hockey in the results at an arena. Photos saved without a location will not be on the map at all. Finding those is covered in <a href={asset("/guides/find-concert-photos-on-iphone/")}>how to find your concert photos and videos on iPhone</a>.</p>

    <h2>4. Try your calendar and bank statements</h2>
    <p>In the iPhone Calendar app, tap the Search button and type a venue or the word <code>tickets</code>. It searches titles, locations, notes and the people invited.</p>
    <p>If you use Gmail, search Google Calendar as well. It can add an event when a ticket confirmation arrives, with a link back to the email. This is off by default in the UK, the European Economic Area, Switzerland and Japan.</p>
    <p>Leave bank statements until last. Search your bank’s website for <code>Ticketmaster</code> or <code>AXS</code>. The wording on a statement varies, and a charge tells you the day you paid without naming the artist. Use that day to go back to your email. For a charge on May 3, 2024, search Gmail for everything around it:</p>
    <p><code>after:2024/05/01 before:2024/05/06 tickets</code></p>

    <h2>5. Turn it into a dated list</h2>
    <p>You will now have several lines for the same night. For the example:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Found in</th><th>What it says</th><th>What to take from it</th></tr></thead>
      <tbody>
        <tr><th>Order email</th><td>Sent May 3, 2024, for October 17</td><td>Artist, venue and concert date</td></tr>
        <tr><th>Photos</th><td>41 photos, October 17, 8:15 PM to 10:40 PM</td><td>You were there</td></tr>
        <tr><th>Bank statement</th><td>A charge in May</td><td>Nothing more, now the email is found</td></tr>
      </tbody>
    </table></div>
    <p>Those become one line, with the date written year first so the list sorts correctly:</p>
    <p><code>Billie Eilish, 2024-10-17, Madison Square Garden, New York</code></p>
    <p>Then deal with the lines that do not match up:</p>
    <ul>
      <li><strong>A ticket and no photos.</strong> You may have sold it, been ill or been refunded. Search your email for the artist’s name and look at what came after the order.</li>
      <li><strong>Photos and no ticket.</strong> Someone else bought it. Ask them to search their email for the order.</li>
      <li><strong>A run of nights.</strong> Billie Eilish played Madison Square Garden on October 16, 17 and 18. Check the date against the ticket. A photo taken after midnight carries the next day’s date and can put you at the wrong one.</li>
      <li><strong>An artist and no date.</strong> Use <a href={asset("/guides/find-an-old-concert/")}>how to find the date and setlist of a concert from years ago</a>.</li>
    </ul>
    <p>Paper tickets, cash at the door and nights before you had a camera phone may leave nothing to search. For those, list from memory by venue, which is covered in <a href={asset("/guides/keep-track-of-concerts/")}>how to keep track of the concerts you’ve been to</a>.</p>

    <h2>Doing it in Shows</h2>
    <p>Paste the finished list into Shows: go to Settings, then Import concerts, then Notes. You check each concert before it is saved. The format, and what to do with a line that has only a month or a year, is in <a href={asset("/guides/import-a-concert-list/")}>how to move a concert list from Notes or a spreadsheet into a concert app</a>.</p>
    <p>For a concert you found as a photo or a ticket screenshot, you can start from that picture instead of typing. You need Shows Pro to use the app.</p>
  </ReadingPage>;
}
