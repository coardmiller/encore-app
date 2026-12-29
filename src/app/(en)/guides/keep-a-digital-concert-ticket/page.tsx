import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("keep-a-digital-concert-ticket");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="Take a screenshot of the ticket before you leave for the concert, save the confirmation email as a PDF, and check whether the venue sells a printed souvenir ticket. The example is The Strokes at Red Rocks Amphitheatre in Morrison, Colorado, on Wednesday, July 22, 2026, a concert sold through AXS.">
    <GuideJsonLd guide={guide}/>

    <p>Do the first step before the concert if you can. The help pages for Ticketmaster, AXS and SeatGeek do not say how long a ticket stays on screen once the event is over.</p>

    <h2>1. Get a picture of the ticket</h2>
    <p>Open the ticket on the day, with the artist, date and seat showing. On an iPhone, press the side button and the volume up button at the same time and let go. To trim it, tap the thumbnail and drag the handles. If the screenshot fills the screen, swipe up, or tap the Selected button and choose an option, to save it to Photos.</p>
    <p>What you can capture depends on who sold it:</p>
    <ul>
      <li><strong>AXS.</strong> The Strokes ticket is an AXS Mobile ID, a QR code in the AXS app that keeps changing. AXS says <Out href="https://support.axs.com/hc/en-us/articles/201086794-Do-I-need-the-AXS-App-to-use-my-AXS-Mobile-ID">screenshots are not available</Out> for these. Photograph the phone with a friend’s phone, or take a screenshot of the order details at AXS.com under Orders.</li>
      <li><strong>Ticketmaster.</strong> The barcode can take until <Out href="https://help.ticketmaster.com/hc/en-us/articles/9612898725905-How-do-I-find-my-ticket-barcode">three to seven days before</Out> the event to appear. One with a moving line <Out href="https://help.ticketmaster.com/hc/en-us/articles/26584309038353-Why-do-my-tickets-have-a-moving-barcode">refreshes every 15 seconds</Out>, so a screenshot will not get you in. It is still a picture of your ticket, and you do not need to catch the code at any particular moment.</li>
      <li><strong>SeatGeek and StubHub.</strong> If the ticket was sent by mobile transfer, open it in the app it was sent to, such as Ticketmaster or AXS. SeatGeek says venues often release these 24 to 48 hours before the event.</li>
      <li><strong>A PDF ticket.</strong> Keep the file. On StubHub, go to Orders and select <Out href="https://support.stubhub.com/articles/61000276809-access-and-download-etickets">Get tickets</Out>. On Ticketmaster’s website, a Print button appears on print-at-home orders.</li>
    </ul>
    <p>Do not post the picture before the concert. A PDF ticket works for whoever is scanned first. Crop out the barcode and the order number if you share it.</p>

    <h2>2. Find it in Apple Wallet afterwards</h2>
    <p>Red Rocks says its tickets arrive in the Red Rocks or AXS app, so the Strokes ticket may never have been in Wallet. For a ticket you did add, from Ticketmaster for example, look in the list of expired passes. Wallet moves some event tickets there <Out href="https://support.apple.com/en-us/102544">after they expire</Out>, which hides them from the main view.</p>
    <ol>
      <li>Open Wallet, tap the More button, then tap Expired.</li>
      <li>Tap the ticket to see it, and take a screenshot.</li>
      <li>Tap the Unhide button to put it back in the main view.</li>
    </ol>
    <p>The Delete button is on the same screen. It removes the pass permanently, and from Wallet on your other devices too.</p>
    <p>To stop tickets being hidden in future, open Settings, go to Wallet &amp; Apple Pay and turn off Hide Expired Passes.</p>
    <p>Two things can go wrong here:</p>
    <ul>
      <li><strong>The ticket is in Wallet and nowhere else.</strong> SeatGeek warns that a ticket added to Wallet <Out href="https://support.seatgeek.com/hc/en-us/articles/39583745885075-How-do-I-add-and-use-tickets-in-Google-Wallet-or-Apple-Wallet">may no longer appear</Out> in your account. Take the screenshot before you delete any passes.</li>
      <li><strong>The ticket is gray or says it is invalid.</strong> On a Ticketmaster ticket this means it was transferred, sold or canceled. If you sent it to a friend, they have the valid one.</li>
    </ul>

    <h2>3. Save the confirmation email as a PDF</h2>
    <p>The email has what the ticket screen leaves out. AXS says its confirmation has all the details of the purchase, including the order number, the seats and the total. Search your inbox for <code>AXS Strokes</code>, then:</p>
    <ol>
      <li>In Mail on iPhone, open the message, tap the Reply button, then <Out href="https://support.apple.com/guide/iphone/print-emails-iph847a4e5a2/ios">tap Print</Out>. In the Gmail app, tap More at the top right of the email, then Print.</li>
      <li>Touch and hold the small preview of the email, then tap the larger one that opens. You do not need a printer.</li>
      <li>Tap Share, then Books. The email is saved there as a PDF.</li>
    </ol>
    <p>Apple’s page stops at Print. The last two steps are from <Out href="https://www.adobe.com/acrobat/hub/how-to-convert-email-to-pdf.html">Adobe’s instructions</Out> for Mail, and the screens may look a little different on your version of iOS.</p>
    <p>On a Mac, open the email, choose File, then Print, then <Out href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac">Save as PDF</Out> from the PDF menu. This also lets you name the file. Put the date first:</p>
    <p><code>2026-07-22 The Strokes, Red Rocks.pdf</code></p>
    <p>If the email is gone, sign in to the seller and take a screenshot of the order. Where each one keeps old orders is in <a href={asset("/guides/see-past-ticketmaster-orders/")}>how to see your past orders on Ticketmaster, AXS, StubHub and SeatGeek</a>.</p>

    <h2>4. Buy a printed souvenir ticket, if there is one</h2>
    <p>Red Rocks offers an official one for some shows, ordered with the tickets. The <Out href="https://www.redrocksonline.com/collector-tickets/">Collector Ticket</Out> is printed on ticket stock with the headliner’s name and the date and time of the event. In 2026 it cost an extra $10 per ticket.</p>
    <ol>
      <li>Buy your ticket from the Red Rocks event calendar, which sends you to AXS.</li>
      <li>For the delivery method, select AXS Mobile ID + Collector Ticket.</li>
      <li>Use the AXS Mobile ID to get in. The printed ticket is mailed after the event and can take up to five weeks.</li>
    </ol>
    <p>You choose it while you are paying, and there is a limited number for each event. The page does not offer a way to add one later. The Red Rocks page for The Strokes does not mention a Collector Ticket, so do not count on one for that show.</p>
    <p>Elsewhere it depends on the event:</p>
    <ul>
      <li><strong>Ticketmaster UK</strong> sells a <Out href="https://help.ticketmaster.co.uk/hc/en-us/articles/360006346373-What-is-a-Collector-Ticket">Collector Ticket</Out> for some events. It is a card on a lanyard with its own design, and it is also the ticket you get in with. Everyone on the order has to have one, and a lost one is not replaced.</li>
      <li><strong>Ticketmaster US, StubHub and SeatGeek.</strong> We found no general souvenir ticket for concerts in their help pages in December 2026. Look at the delivery options when you pay, and at the venue’s own website.</li>
    </ul>

    <h2>5. Keep it with the rest of the night</h2>
    <p>For The Strokes you would finish with a photo of the ticket and a PDF of the email. Put them in one folder, or print the picture. If you have a souvenir ticket from another show, keep it with that show’s picture. Add who you went with, since none of these will tell you.</p>
    <p>Shows can start a concert from a ticket screenshot. The date, the venue, your photos and your notes are then kept together. For the pictures you took that night, see <a href={asset("/guides/find-concert-photos-on-iphone/")}>how to find your concert photos and videos on iPhone</a>.</p>
  </ReadingPage>;
}
