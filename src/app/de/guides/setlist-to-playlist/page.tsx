import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "setlist-to-playlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="setlist-to-playlist" lead="Such das Konzert auf setlist.fm und füge die Songs in der gespielten Reihenfolge zu einer neuen Playlist in Apple Music oder Spotify hinzu. Das Beispiel ist Paul McCartney am 11. November 2025 in der PPG Paints Arena in Pittsburgh. Das Konzert hatte 35 Songs.">
    <h2>1. Die richtige Setlist öffnen</h2>
    <p>Such auf setlist.fm nach <code>Paul McCartney 2025 Pittsburgh</code>. Für den 11. November gibt es zwei Seiten. Bei einer steht als Tourname „VIP soundchecks with ticketed audience“ (VIP-Soundchecks mit Publikum). Sie zeigt, was er beim Soundcheck gespielt hat. Das Konzert ist die Seite mit <Out href="https://www.setlist.fm/setlist/paul-mccartney/2025/ppg-paints-arena-pittsburgh-pa-63456a53.html">Got Back</Out>. Dort ist der erste Song Help! und der letzte The End.</p>
    <p>Wenn du nicht sicher bist, welcher Abend oder welche Seite deine ist, fang mit der Anleitung <a href={asset(localHref("de", "guides/find-a-concert-setlist/"))}>So findest du die Setlist eines Konzerts, auf dem du warst</a> an.</p>
    <p>setlist.fm erstellt die Playlist nicht für dich. Auf der Hilfeseite und in den FAQ steht nichts davon, und im Juli 2024 schrieb jemand aus der Administration, es gebe dafür <Out href="https://www.setlist.fm/forum/setlistfm/feature-ideas/enable-setlists-to-become-playlists-73d70ac5">noch immer keine offizielle Funktion</Out>. Andere haben Tools gebaut, die das mit einem Link zu setlist.fm machen. Wenn du so eins benutzt, vergleiche das Ergebnis mit der Seite, denn das Tool muss raten, welche Aufnahme du willst.</p>

    <h2>2. Nachsehen, ob es schon eine offizielle Playlist gibt</h2>
    <p>Künstler:innen können auf Apple Music eigene <Out href="https://artists.apple.com/support/5466-promote-shows-set-lists">Set-List-Playlists</Out> veröffentlichen. Sie erscheinen dort auf ihrer Künstlerseite. Von McCartney gibt es <Out href="https://music.apple.com/us/playlist/paul-mccartneys-got-back-2025-tour-set-list/pl.0d52c48e9b364c68b7e86d26fcaecf10">eine zur Tour 2025</Out> mit 33 Songs.</p>
    <p>Sie gilt für die ganze Tour, also vergleiche sie mit deinem Abend. Im Dezember 2026 wich sie an drei Stellen von Pittsburgh ab:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Pittsburgh, auf setlist.fm</th><th>Playlist in Apple Music</th><th>Was du änderst</th></tr></thead>
      <tbody>
        <tr><th>Drive My Car, dann Letting Go</th><td>Letting Go, dann Drive My Car</td><td>Vertausche die beiden</td></tr>
        <tr><th>Sgt. Pepper’s (Reprise)</th><td>Der Titelsong vom Anfang des Albums</td><td>Ersetze ihn durch die Reprise</td></tr>
        <tr><th>Golden Slumbers, Carry That Weight, The End</th><td>Endet nach Golden Slumbers</td><td>Füge die letzten beiden hinzu</td></tr>
      </tbody>
    </table></div>
    <p>Mach dir eine eigene Kopie, bevor du etwas änderst. Erstelle eine Playlist wie in Schritt 3, halte dann die Playlist der Künstler:in gedrückt, tippe auf „Zu Playlist hinzufügen“ und wähle deine aus. Eine Kopie ist auch sicherer: Wenn eine Set List gelöscht wird, entfernt Apple sie aus den Mediatheken der Hörer:innen.</p>

    <h2>3. Die Playlist in Apple Music erstellen</h2>
    <p>Das sind <Out href="https://support.apple.com/guide/iphone/create-edit-and-delete-playlists-iph21addc265/ios">Apples Schritte</Out> für das iPhone mit iOS 27. Um Songs aus dem Katalog von Apple Music hinzuzufügen, <Out href="https://support.apple.com/en-us/118288">brauchst du ein Abo</Out>.</p>
    <ol>
      <li>Tippe in der App „Musik“ auf „Playlists“, dann auf die Taste „Neue Playlist“ und auf „Neue Playlist erstellen“.</li>
      <li>Gib einen Titel mit Datum ein: <code>Paul McCartney, Pittsburgh, 2025-11-11</code>.</li>
      <li>Tippe auf die Taste „Fertig“ und dann auf „Musik hinzufügen“ (Add Music).</li>
      <li>Such nach dem ersten Song, Help!, und tippe auf die Taste „Hinzufügen“. Geh die Setlist der Reihe nach durch.</li>
      <li>Wenn du die Reihenfolge später ändern willst, tippe auf die Playlist, auf die Taste „Mehr“ und dann auf „Bearbeiten“. Zieh neben einem Song an der Taste „Neu anordnen“.</li>
    </ol>
    <p>Bei so vielen Songs geht es am Mac leichter. Wähle in der App „Musik“ im Menü „Ablage“ den Eintrag „Neu“ und dann „Playlist“ und zieh die Songs hinein.</p>

    <h2>4. Die Playlist in Spotify erstellen</h2>
    <p>So geht es auf dem Handy, nach der <Out href="https://support.spotify.com/us/article/create-playlists/">Anleitung von Spotify</Out>:</p>
    <ol>
      <li>Tippe auf „Create“ (Erstellen), wähle „Playlist“, gib ihr einen Namen und tippe auf „Create“.</li>
      <li>Tippe auf „Add to this playlist“ (Zu dieser Playlist hinzufügen) und such nach jedem Song.</li>
    </ol>
    <p>Füge die Songs in der Reihenfolge hinzu, in der sie gespielt wurden. Auf dem Handy kannst du sie nur mit Premium durch Ziehen umsortieren. Für den Computer nennt Spotify diese Einschränkung nicht.</p>
    <p>Wenn ein Titel häufig vorkommt, grenz die Suche mit den <Out href="https://support.spotify.com/us/article/search/">Such-Tags von Spotify</Out> ein:</p>
    <p><code>track:help artist:beatles</code></p>
    <p>Mit einem kostenlosen Konto läuft die fertige Playlist auf dem Handy nicht in der richtigen Reihenfolge. Laut Spotify ist dort <Out href="https://support.spotify.com/us/article/shuffle-play/">Smart Shuffle immer aktiv</Out>. Das mischt die Reihenfolge und fügt empfohlene Songs hinzu. Mit Premium tippst du auf das Shuffle-Symbol, bis die Zufallswiedergabe aus ist.</p>

    <h2>5. Songs, die Probleme machen</h2>
    <ul>
      <li><strong>Songs unter einem anderen Namen.</strong> setlist.fm schreibt in Klammern dazu, von wem das Original ist. Bei diesem Konzert steht meistens „The Beatles song“ (Song der Beatles) oder „Wings song“ (Song der Wings). Wenn du unter Paul McCartney suchst, findest du sie vielleicht nicht. In Spite of All the Danger steht unter The Quarrymen.</li>
      <li><strong>Coverversionen.</strong> Am selben Hinweis erkennst du, von wem der Song ist. Such zuerst nach einer Aufnahme von der Band, die du gesehen hast. Wenn es keine gibt, nimm das Original.</li>
      <li><strong>Medleys.</strong> Golden Slumbers, Carry That Weight und The End gehen auf Abbey Road ineinander über und sind drei einzelne Titel. Füge alle drei der Reihe nach hinzu. Öffne für Apple Music „Einstellungen“, „Apps“, „Musik“ und schalte <Out href="https://support.apple.com/en-us/105067">„Titelübergänge“</Out> aus, damit die App sie nicht auf ihre eigene Art überblendet. In Spotify findest du unter „Settings and privacy“ (Einstellungen und Datenschutz), „Playback“ (Wiedergabe) die Option „Gapless playback“ (Wiedergabe ohne Pausen). Schalte sie ein.</li>
      <li><strong>Angespielte Songs.</strong> Let Me Roll It endete mit einem Stück aus Foxy Lady von The Jimi Hendrix Experience. Auf der Seite steht das als Hinweis, also braucht es keinen eigenen Titel. Lass auch das Intro oben auf der Seite weg. So werden aus 36 Zeilen 35 Songs.</li>
      <li><strong>Mehrere Versionen eines Songs.</strong> Carry That Weight gibt es in Apple Music zum Beispiel als Remaster und als Mix von 2019. Beide passen. Achte auf Zusätze wie „Take 3“ oder „Live“ im Titel, bevor du einen Song hinzufügst.</li>
      <li><strong>Unveröffentlichte Songs.</strong> In Pittsburgh gab es keine. Wenn bei deinem Konzert einer dabei war, gibt es noch nichts Offizielles, das du hinzufügen kannst. Schreib den Titel und die Stelle in deine Notizen und sieh noch einmal nach, wenn das nächste Album erschienen ist.</li>
    </ul>

    <h2>6. Live- oder Studioversionen</h2>
    <p>Studioversionen sind leichter zu finden, und es gibt sie für fast alles. Wenn es mehr nach dem Konzert klingen soll, such nach dem Titel und dem Wort „live“. Auf Apple Music enthält McCartneys <em>Good Evening New York City</em>, 2009 im Citi Field aufgenommen, Liveversionen von vielen dieser Songs, darunter Drive My Car, Got to Get You Into My Life, Let Me Roll It, Blackbird, Jet, Band on the Run, Let It Be, Live and Let Die und Hey Jude.</p>
    <p>Diese Aufnahmen stammen von einem anderen Abend mit einem anderen Publikum. Von deinem eigenen Konzert müsste es eine veröffentlichte Aufnahme geben. Wenn du Live- und Studioversionen mischst, ist der Applaus mal da und mal weg. Vielleicht machst du lieber zwei Playlists.</p>

    <h2>7. Prüfen und aufbewahren</h2>
    <p>Vergleiche die Zahl der Songs mit der Setlist. Bei Pittsburgh müssen es 35 sein. Lies dann beide Listen einmal von oben nach unten durch und achte besonders auf die Zugabe, denn dort lagen zwei der drei Unterschiede aus Schritt 2.</p>
    <p>In Shows wird die Setlist beim Konzert gesichert, wenn es auf setlist.fm eine gibt. Du kannst die Songs mit Apple Music abspielen, wofür du ein eigenes Abo brauchst, oder sie auf Spotify suchen.</p>
  </TranslatedGuide>;
}
