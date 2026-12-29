import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { ArticleJsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/site.mjs";

const title = "How to find your concert photos and videos on iPhone";
const description = "A worked example with two Coldplay nights at the Rose Bowl: searching Photos by city, month and “concert”, using the map, fixing photos with no location, and making an album.";
const path = "guides/find-concert-photos-on-iphone/";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} updated="December 28, 2026" lead="In Photos, tap the Search button and type the city the venue is in. Find one photo from the night, then use its date to find the rest. The example is Coldplay at the Rose Bowl in Pasadena, California, where they played on Saturday, September 30 and Sunday, October 1, 2023.">
    <ArticleJsonLd path={path} title={title} description={description} updated="2026-12-28"/>

    <p>The button names here come from Apple’s guide for iOS 27. Older versions of Photos are laid out differently.</p>

    <h2>1. Search for one photo from the night</h2>
    <p>Tap the Search button in the bottom-right corner of Photos and type:</p>
    <p><code>Pasadena</code></p>
    <p>Tap a suggestion, or tap the Search button again. You get what you took in Pasadena on any date. Use the city the venue is actually in. You may remember this as a Los Angeles concert, but the Rose Bowl is in Pasadena. To put the results in date order, tap the Sort and Filter button, then Captured.</p>
    <p>If there are too many, or none, try these:</p>
    <ul>
      <li><code>Rose Bowl</code>: the name of the place. Apple says you can search business names, but not every venue is recognised. Go back to the city if it finds nothing.</li>
      <li><code>September 2023</code>: the month it was taken. The second night was October 1, so it needs <code>October 2023</code>. So does anything taken after midnight on the Saturday.</li>
      <li><code>concert</code>: pictures Photos recognises as a concert. It covers every concert you have photographed. Pictures of friends, the parking lot or a dark stage may not count as one.</li>
      <li><code>Pasadena video</code>: only the videos. Change the word to the type you want, such as portrait.</li>
    </ul>
    <p>Try terms together, such as <code>concert Pasadena 2023</code>. Apple’s guide does not say which combinations work, so results vary. Each word you add can also remove photos you want: one with no location drops out as soon as you type a city. If a long search finds little, take words away.</p>
    <p>On an iPhone 15 Pro or later with Apple Intelligence turned on, you can describe the picture instead, for example <code>stadium crowd with glowing wristbands</code>.</p>

    <h2>2. Or find the venue on the map</h2>
    <p>This works when you remember where it was and have no idea when.</p>
    <ol>
      <li>Tap Library, tap the Sort and Filter button, then tap Show Map.</li>
      <li>Drag and pinch until you can see the venue. The Rose Bowl is north-west of downtown Pasadena.</li>
      <li>Tap the thumbnail there to open everything taken at that spot, including any other day you went.</li>
    </ol>
    <p>The map leaves out photos that have no location, so an empty map does not prove you took none.</p>

    <h2>3. Get the date, then the rest of the night</h2>
    <p>Open the photo you found and swipe up, or tap the Info button. You will see the date, the time and where it was taken. For some concerts, Photos also shows information about the event.</p>
    <p>Say it reads Saturday, September 30, 2023, 8:52 PM. That is the first night. If it reads Sunday, October 1, 12:20 AM, it is still the first night, on the way home.</p>
    <p>If the date looks wrong, use a video. The two concerts were almost the same, but in the middle of the set they played <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20230930">Everglow on the Saturday</Out> and <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20231001">Let Somebody Go on the Sunday</Out>, with Selena Gomez. For another concert, compare the setlists as in <a href={asset("/guides/find-a-concert-setlist/")}>how to find the setlist from a concert you went to</a>.</p>
    <p>Now collect everything around that photo:</p>
    <ol>
      <li>Go back to Library and swipe down on the grid. Tap Years, then Months, to reach September 2023.</li>
      <li>Tap All. Years and Months leave out similar photos, which can be most of what you took at a concert.</li>
      <li>Scroll from the afternoon to the early hours of the next day. This picks up the queue, the food and the pictures that no search recognised.</li>
    </ol>

    <h2>4. Fix photos with no location</h2>
    <p>If the Info panel says “Add a location”, the photo was saved without one. You can add it to the whole batch:</p>
    <ol>
      <li>Tap Select, then tap each photo from the night.</li>
      <li>Tap the More button, then Adjust Info, then Adjust Location.</li>
      <li>Type <code>Rose Bowl, Pasadena</code> and tap the right one under Map Locations.</li>
    </ol>
    <p>If all your recent photos are missing a location, go to Settings, Privacy &amp; Security, Location Services, Camera, and check that it is not set to Never. Changing it affects new photos only.</p>

    <h2>5. Find the ones other people sent you</h2>
    <p>Tap Collections, then Recently Saved. It holds pictures you were sent by AirDrop and ones you saved from Messages, Mail and other apps. For older ones, go to Library, tap the Sort and Filter button and choose Added. They are then placed by the day you received them, so look in the days after the concert.</p>
    <p>Whether they turn up in a search depends on how they were sent:</p>
    <ul>
      <li><strong>AirDrop, Messages or Mail from Photos.</strong> Apple says the date, time and location are shared with the picture. The sender can turn Location off under Options before sending, and then it arrives without a place.</li>
      <li><strong>Any other app.</strong> Apple’s guide does not cover these. The date may be the day you saved the picture, so check the Info panel.</li>
      <li><strong>A screenshot.</strong> It has the date of the screenshot.</li>
    </ul>
    <p>The best fix is to ask for them again. Your friend selects the photos, taps the Share button, taps Options, leaves Location on, turns on All Photos Data, and sends them by AirDrop. That option sends the original file.</p>
    <p>If they cannot, correct your copy. Tap the More button, then Adjust Info, then Adjust Date &amp; Time. Set the evening of the concert, and the picture will sit with yours.</p>

    <h2>6. Put the night in an album</h2>
    <ol>
      <li>In Library, tap Select and tap everything from the night.</li>
      <li>Tap the More button, then Add To, and create a new album.</li>
      <li>Name it with the date first: <code>2023-09-30 Coldplay, Rose Bowl</code>.</li>
      <li>Open the best photo, swipe up and type <code>Coldplay</code> as the caption. Photos searches captions, so next time the artist’s name will find it.</li>
    </ol>
    <p>The photos stay in your library as well. Deleting the album later does not delete them.</p>

    <h2>Keeping them with the concert in Shows</h2>
    <p>Shows can start from one of these photos. It reads when and where the photo was taken and looks for a concert that fits, so choose one with the right date and a location. If the photo has neither, type the artist, the city and the year instead.</p>
    <p>Then add the photos and videos you want to keep. They are saved with the date, the venue, your notes and the setlist when setlist.fm has one. For a photo of a concert you had forgotten altogether, see <a href={asset("/guides/find-your-past-concerts/")}>how to find out which concerts you’ve been to</a>.</p>
  </ReadingPage>;
}
