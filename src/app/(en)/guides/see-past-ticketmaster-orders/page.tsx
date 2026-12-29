import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("see-past-ticketmaster-orders");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="Sign in with the email address you bought the ticket with, then open My Tickets on Ticketmaster, Orders on AXS, the Past tab under Orders on StubHub, or the History tab on SeatGeek. The example is Olivia Rodrigo at the United Center in Chicago on Tuesday, March 19, 2024.">
    <GuideJsonLd guide={guide}/>

    <p>Say you know you were there and cannot remember who sold you the ticket. Tickets for the tour first went on sale <Out href="https://www.nbcchicago.com/news/local/olivia-rodrigo-chicago-united-center-2024-guts-world-tour-dates/3227288/">through Ticketmaster</Out> in September 2023, so start there. If you bought from someone reselling, the order is on the site where you paid.</p>
    <p>The steps below come from each company’s US help pages, checked in December 2026.</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Seller</th><th>Where to look</th><th>How far back, according to its help pages</th></tr></thead>
      <tbody>
        <tr><th>Ticketmaster</th><td>My Tickets</td><td>Does not say. Receipts stop 90 days after the event.</td></tr>
        <tr><th>AXS</th><td>Orders, on AXS.com</td><td>Does not give a limit</td></tr>
        <tr><th>StubHub</th><td>Orders, then Past</td><td>12 months</td></tr>
        <tr><th>SeatGeek</th><td>History</td><td>Does not say</td></tr>
      </tbody>
    </table></div>

    <h2>1. Ticketmaster</h2>
    <ol>
      <li>Sign in at ticketmaster.com or in the app.</li>
      <li>Select <Out href="https://help.ticketmaster.com/hc/en-us/articles/9787464969873-Where-can-I-view-my-ticket-purchases">My Tickets</Out>. The help page describes Upcoming Events from there and does not say where past ones are listed.</li>
      <li>Find March 19, 2024 and open the order. Olivia Rodrigo also played the United Center on March 20, so check the date before you write it down.</li>
      <li>Take a screenshot of the order. It has the details you want, and the <Out href="https://help.ticketmaster.com/hc/en-us/articles/9757577622417-How-do-I-find-my-receipt-or-order-confirmation-number">receipt</Out> for a concert this old is no longer available.</li>
    </ol>
    <p>For a recent concert you can still get the receipt. On the website, open the order and click View Order Receipt under Your Order. The app does not show receipts.</p>
    <p>If the order total is $0, the ticket was transferred to you. Ticketmaster shows no price because you did not buy it there. If you paid a reseller, there is a second order there. Count the two as one concert.</p>

    <h2>2. AXS</h2>
    <p>This concert was not sold through AXS, so an empty AXS account tells you nothing about March 19. For a venue that sells through AXS:</p>
    <ol>
      <li>Sign in at AXS.com and click <Out href="https://support.axs.com/hc/en-us/articles/10199625597596-Where-can-I-find-my-order-details">Orders</Out>. It shows the details of your ticket transactions.</li>
      <li>In the app, tap the ticket icon at the bottom to open My Events. AXS describes this as the place for upcoming events, so use the website for old ones.</li>
      <li>If nothing is there, open an old AXS confirmation email. Some venues and teams have <Out href="https://support.axs.com/hc/en-us/articles/200747645-What-is-an-AXS-account">their own AXS accounts</Out>, and the address for signing in to them is in that email.</li>
    </ol>

    <h2>3. StubHub</h2>
    <ol>
      <li>Sign in and go to Orders.</li>
      <li>Select the <Out href="https://support.stubhub.com/articles/61000276797-finding-past-stubhub-orders">Past</Out> tab. In the app, tap the second drop-down menu to find it.</li>
    </ol>
    <p>StubHub says this covers the last 12 months. A March 2024 order is too old, so for the example go to your email and search <code>StubHub Olivia Rodrigo</code>.</p>
    <p>Two other things hide a StubHub order:</p>
    <ul>
      <li><strong>You checked out as a guest.</strong> Guest orders do not appear in a registered account, even one with the same email address, and StubHub says its past-orders view is “not available for guest users”. To look up a guest order, sign out, choose Sign In (Profile in the app), then “<Out href="https://support.stubhub.com/articles/61000276840-log-in-as-a-guest-with-your-access-code">Guest purchase? Find your order</Out>”. You need your email address, your phone number and the 6-digit access code from the confirmation email. StubHub does not say how long a guest order stays there.</li>
      <li><strong>You used Sign in with Apple.</strong> The website and the app used to make separate accounts for the same person. Signing in with Apple now opens the app’s account. To reach the website’s one, find an old order email, copy the address it was sent to, which ends in <code>@privaterelay.appleid.com</code>, and <Out href="https://support.stubhub.com/articles/61000310244-can-t-find-your-tickets-using-sign-in-with-apple">sign in with that address</Out>.</li>
    </ul>

    <h2>4. SeatGeek</h2>
    <ol>
      <li>Sign in to your SeatGeek account.</li>
      <li>Open the <Out href="https://support.seatgeek.com/hc/en-us/articles/360020367634-How-do-I-get-a-copy-of-my-receipt">History</Out> tab, which has your past transactions.</li>
      <li>If the order is missing, search your email for <code>transactions@seatgeek.com</code>. SeatGeek treats its confirmation email as the receipt.</li>
    </ol>
    <p>The order and the ticket can be in different places. When a seller delivers by <Out href="https://support.seatgeek.com/hc/en-us/articles/360018039394-What-is-mobile-transfer-ticket-delivery">mobile transfer</Out>, SeatGeek keeps the order and the ticket goes to Ticketmaster, AXS or whichever company the venue uses.</p>

    <h2>5. When the order is missing</h2>
    <p>Work through these in order:</p>
    <ol>
      <li><strong>Try your other email addresses.</strong> Search each inbox for the artist’s name. When you find a confirmation, look at the address it was sent to and sign in with that one. Ticketmaster’s emails have a View Your Tickets button that <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">leads to the right account</Out>. Sign out first.</li>
      <li><strong>Check for a mistyped address.</strong> On SeatGeek, changing your account email <Out href="https://support.seatgeek.com/hc/en-us/articles/4410337073555-How-do-I-update-my-SeatGeek-account-email">does not move past orders</Out>. If you mistyped your address on Ticketmaster, its <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">help page</Out> says to correct it under Profile Details on the desktop site.</li>
      <li><strong>Look for a transfer.</strong> If a friend sent you the ticket, the order is in their account. Yours has the ticket if you accepted it. Search your email for <code>transfer</code> with the artist’s name.</li>
      <li><strong>Ask whoever bought it.</strong> If your friend kept all the tickets on their phone, you have no order anywhere. Ask them to open theirs and send you a screenshot.</li>
      <li><strong>Check your bank or card statement.</strong> For the example, look from September 2023 to March 2024. The charge gives you the seller’s name and the day you paid. A pending charge that later disappeared may be a purchase that never went through.</li>
      <li><strong>Think about where the concert was.</strong> For a concert outside the United States and Canada, Ticketmaster sends you to <Out href="https://help.ticketmaster.com/hc/en-us/articles/9750859910673-How-do-I-find-help-with-international-events-and-orders">that country’s site</Out>.</li>
      <li><strong>Contact the seller.</strong> Give them the date, the venue, the email address you think you used and the charge from your statement.</li>
    </ol>
    <p>If every account is empty, your photos and calendar may still have the night. That search is covered in <a href={asset("/guides/find-your-past-concerts/")}>how to find out which concerts you’ve been to</a>.</p>

    <h2>6. Write down what you found</h2>
    <p>Copy the concert out of the account while you have it open:</p>
    <p><code>Olivia Rodrigo, 2024-03-19, United Center, Chicago</code></p>
    <p>Add the section, row and seat if you want them. An order shows that a ticket was bought, so leave out anything you sold or missed.</p>
    <p>In Shows, you can paste a list of these lines under Settings, Import concerts, Notes, or start one concert from a ticket screenshot. The format is in <a href={asset("/guides/import-a-concert-list/")}>how to move a concert list from Notes or a spreadsheet into a concert app</a>.</p>
  </ReadingPage>;
}
