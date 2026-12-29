import type { Metadata } from "next";
import { ReadingPage } from "@/components/ReadingPage";
import { GuideJsonLd } from "@/components/JsonLd";
import { findGuide, guidePath } from "@/lib/guides.mjs";
import { alternates } from "@/lib/i18n/index.mjs";
import { asset, longDate } from "@/lib/site.mjs";

const guide = findGuide("setlist-to-playlist");
const { title, description } = guide;
const path = guidePath(guide);
export const metadata: Metadata = { title, description, alternates: alternates("en", path), openGraph: { title, description, url: path, type: "article" } };

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <ReadingPage title={title} path={path} ct={guide.ct} updated={longDate(guide.updated)} lead="Find the concert on setlist.fm, then add its songs to a new playlist in Apple Music or Spotify in the order they were played. The example is Paul McCartney at PPG Paints Arena in Pittsburgh on November 11, 2025, which had 35 songs.">
    <GuideJsonLd guide={guide}/>

    <h2>1. Open the right setlist</h2>
    <p>On setlist.fm, search <code>Paul McCartney 2025 Pittsburgh</code>. There are two pages for November 11. One has the tour name “VIP soundchecks with ticketed audience” and lists what he played at the soundcheck. The concert is the one marked <Out href="https://www.setlist.fm/setlist/paul-mccartney/2025/ppg-paints-arena-pittsburgh-pa-63456a53.html">Got Back</Out>, where the first song is Help! and the last is The End.</p>
    <p>If you are not sure which night or page is yours, start with <a href={asset("/guides/find-a-concert-setlist/")}>how to find the setlist from a concert you went to</a>.</p>
    <p>setlist.fm will not make the playlist for you. Its help page and FAQ do not mention one, and in July 2024 one of its administrators wrote that there was <Out href="https://www.setlist.fm/forum/setlistfm/feature-ideas/enable-setlists-to-become-playlists-73d70ac5">still no official feature</Out> for it. Other people have made tools that do it from a setlist.fm link. If you use one, compare the result with the page, because it has to guess which recording you want.</p>

    <h2>2. See if the artist has already published one</h2>
    <p>Artists can publish their own <Out href="https://artists.apple.com/support/5466-promote-shows-set-lists">Set List playlists</Out> on Apple Music. They appear on the artist’s page there. McCartney has <Out href="https://music.apple.com/us/playlist/paul-mccartneys-got-back-2025-tour-set-list/pl.0d52c48e9b364c68b7e86d26fcaecf10">one for the 2025 tour</Out> with 33 songs.</p>
    <p>It covers the tour as a whole, so check it against your night. In December 2026 it differed from Pittsburgh in three places:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Pittsburgh, on setlist.fm</th><th>Apple Music playlist</th><th>What to change</th></tr></thead>
      <tbody>
        <tr><th>Drive My Car, then Letting Go</th><td>Letting Go, then Drive My Car</td><td>Swap them</td></tr>
        <tr><th>Sgt. Pepper’s (Reprise)</th><td>The title track that opens the album</td><td>Replace it with the Reprise</td></tr>
        <tr><th>Golden Slumbers, Carry That Weight, The End</th><td>Stops after Golden Slumbers</td><td>Add the last two</td></tr>
      </tbody>
    </table></div>
    <p>Make your own copy before you change anything. Create a playlist as in step 3, then touch and hold the artist’s playlist, tap Add to a Playlist and choose yours. A copy is also safer to keep: if an artist deletes a Set List, Apple removes it from listeners’ libraries.</p>

    <h2>3. Build it in Apple Music</h2>
    <p>These are <Out href="https://support.apple.com/guide/iphone/create-edit-and-delete-playlists-iph21addc265/ios">Apple’s steps</Out> for iPhone on iOS 27. Adding songs from the Apple Music catalog <Out href="https://support.apple.com/en-us/118288">needs a subscription</Out>.</p>
    <ol>
      <li>In the Music app, tap Playlists, tap the New Playlist button, then tap Create New Playlist.</li>
      <li>Type a title with the date in it: <code>Paul McCartney, Pittsburgh, 2025-11-11</code>.</li>
      <li>Tap the Done button, then tap Add Music.</li>
      <li>Search for the first song, Help!, and tap the Add button. Go down the setlist in order.</li>
      <li>To fix the order later, tap the playlist, tap the More button, then Edit. Drag the Reorder button next to a song.</li>
    </ol>
    <p>With this many songs a Mac is easier. In the Music app, choose File, New, Playlist, then drag songs onto it.</p>

    <h2>4. Build it in Spotify</h2>
    <p>On your phone, following <Out href="https://support.spotify.com/us/article/create-playlists/">Spotify’s steps</Out>:</p>
    <ol>
      <li>Tap Create, select Playlist, name it and tap Create.</li>
      <li>Tap “Add to this playlist” and search for each song.</li>
    </ol>
    <p>Add the songs in the order they were played. Only Premium members can drag songs into a new order on a phone. On a computer, Spotify lists dragging without that limit.</p>
    <p>When a title is common, narrow the search with <Out href="https://support.spotify.com/us/article/search/">Spotify’s search tags</Out>:</p>
    <p><code>track:help artist:beatles</code></p>
    <p>With a free account, the finished playlist will not play in order on your phone. Spotify says <Out href="https://support.spotify.com/us/article/shuffle-play/">Smart Shuffle is always active</Out> there, which mixes the order and adds songs it recommends. With Premium, tap the shuffle icon until shuffle is off.</p>

    <h2>5. The songs that cause trouble</h2>
    <ul>
      <li><strong>Songs under another name.</strong> setlist.fm puts the original artist in brackets. Most of this concert is marked “The Beatles song” or “Wings song”, so searching under Paul McCartney can miss them. In Spite of All the Danger is listed under The Quarrymen.</li>
      <li><strong>Covers.</strong> The same note tells you whose song it is. Search for your artist’s own recording first. If there is none, add the original.</li>
      <li><strong>Medleys.</strong> Golden Slumbers, Carry That Weight and The End run together on Abbey Road and are three separate tracks. Add all three, in order. In Apple Music, go to Settings, Apps, Music, and turn <Out href="https://support.apple.com/en-us/105067">Song Transitions</Out> off so that it does not blend them its own way. In Spotify, look under Settings and privacy, Playback, and turn Gapless playback on.</li>
      <li><strong>Part of a song.</strong> Let Me Roll It ended with a piece of Foxy Lady by The Jimi Hendrix Experience. The page has it as a note, so it does not need its own track. Leave out the Intro at the top of the page as well, which is why 36 lines become 35 songs.</li>
      <li><strong>Several versions of one song.</strong> Apple Music has Carry That Weight as a remaster and as a 2019 mix, for example. Either will do. Check the title for words like “Take 3” or “Live” before you add it.</li>
      <li><strong>Unreleased songs.</strong> There were none in Pittsburgh. If your concert had one, there is nothing official to add yet. Write its name and position in your notes, and look again when the artist’s next album is out.</li>
    </ul>

    <h2>6. Live or studio versions</h2>
    <p>Studio versions are easier to find and will cover nearly everything. For something closer to the concert, search the title with the word “live”. On Apple Music, McCartney’s <em>Good Evening New York City</em>, recorded at Citi Field in 2009, has live versions of many of these songs, including Drive My Car, Got to Get You Into My Life, Let Me Roll It, Blackbird, Jet, Band on the Run, Let It Be, Live and Let Die and Hey Jude.</p>
    <p>Those are from a different night with a different crowd. For your own concert, you would need the artist to have released a recording of it. Mixing live and studio tracks also means the applause comes and goes, so you may prefer to make two playlists.</p>

    <h2>7. Check it and keep it</h2>
    <p>Compare the number of songs with the setlist. For Pittsburgh it should be 35. Then read down both lists once, looking at the encore most closely, since two of the three differences in step 2 were there.</p>
    <p>In Shows, the setlist is saved with the concert when setlist.fm has one. You can play the songs with Apple Music, which needs its own subscription, or look them up on Spotify.</p>
  </ReadingPage>;
}
