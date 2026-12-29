import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "find-a-concert-setlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="find-a-concert-setlist" lead="Such auf setlist.fm nach Künstler:in, Jahr und Stadt. Prüf dann Datum und Veranstaltungsort, bevor du dich auf die Songs verlässt. Das Beispiel ist Pearl Jam 2024 im Wrigley Field in Chicago. Die Band spielte dort zwei Abende mit sehr unterschiedlichen Setlists.">
    <h2>1. Die Seite zu deinem Konzert finden</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> ist eine kostenlose Website, auf der Fans festhalten, was auf Konzerten gespielt wurde. Gib Künstler:in, Jahr und Stadt in das Suchfeld ein:</p>
    <p><code>Pearl Jam 2024 Chicago</code></p>
    <p>Du suchst das Wrigley Field, und dafür gibt es zwei Termine: Donnerstag, 29. August, und Samstag, 31. August. Jeder Abend hat eine eigene Seite. Wenn du das Jahr nicht kennst oder die Suche das Konzert nicht findet, fang mit der Anleitung <a href={asset(localHref("de", "guides/find-an-old-concert/"))}>So findest du Datum und Setlist eines Konzerts von vor Jahren</a> an.</p>

    <h2>2. Prüfen, ob es dein Abend ist</h2>
    <p>Pearl Jam ändern ihr Set jeden Abend. Am Donnerstag spielten sie 26 Songs und am Samstag 25. Nur sieben kamen an beiden Abenden vor: Given to Fly, Wreckage, Even Flow, Dark Matter, Porch, Setting Sun und Alive. Wenn du dich an Even Flow und Alive erinnerst, weißt du also noch nicht, welcher Abend es war. Daran erkennst du ihn:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th>Donnerstag, 29. August</th><th><Out href="https://www.setlist.fm/setlist/pearl-jam/2024/wrigley-field-chicago-il-53aa4335.html">Samstag, 31. August</Out></th></tr></thead>
      <tbody>
        <tr><th>Erster Song</th><td>Release</td><td>Garden</td></tr>
        <tr><th>Letzter Song</th><td>Rockin’ in the Free World</td><td>Little Wing</td></tr>
        <tr><th>Nur an diesem Abend</th><td>Black, Corduroy, Daughter</td><td>Jeremy, Rearviewmirror, Yellow Ledbetter</td></tr>
        <tr><th>Gast auf der Bühne</th><td>Ein Fan sang Won’t Tell mit Eddie Vedder</td><td>Glen Hansard sang Falling Slowly</td></tr>
      </tbody>
    </table></div>
    <p>Zwei Angaben auf diesen Seiten können dich in die Irre führen:</p>
    <ul>
      <li><strong>Songs vom Band.</strong> Die Seite für Samstag beginnt mit Dark Entree und endet mit einem Song von Tom Waits. Beides waren Aufnahmen, die über die Lautsprecher liefen. Der erste Song, den die Band selbst spielte, war Garden.</li>
      <li><strong>Angespielte Songs.</strong> Am Donnerstag fing Vedder mit Better Man an und wechselte dann zu Corduroy. Vielleicht erinnerst du dich an einen Song, der nicht als ganz gespielt aufgeführt ist.</li>
    </ul>
    <p>Eine Playlist zur Tour oder eine „average setlist“ (durchschnittliche Setlist) hilft dir hier nicht. Sie zeigt, was die Band auf der Tour meistens gespielt hat. Dein Abend kann anders gewesen sein. Bei Bands mit einer festen Show ist es einfacher, weil sich die Abende kaum unterscheiden. Prüf trotzdem die Zugabe.</p>

    <h2>3. Die Songs der Vorband finden</h2>
    <p>Auf der Seite des Headliners stehen nur dessen Songs. Die Seite für Samstag nennt immerhin den anderen Act, Glen Hansard, mit Beginn um 19 Uhr. Sein Set hat einen eigenen Eintrag unter seinem Namen, mit demselben Veranstaltungsort und demselben Datum. Er spielte acht Songs, zuletzt Revelate.</p>
    <p>Wenn die Seite keine Vorband nennt, sieh in der Ticket-E-Mail oder auf dem Plakat nach, oder such mit Künstler:in, Veranstaltungsort und Datum nach einer Konzertkritik. Such dann nach dem Namen der Vorband.</p>

    <h2>4. Ein Festival-Set finden</h2>
    <p>Such nach dem Act statt nach dem Festival, denn jeder Act hat eine eigene Setlist. Für Chappell Roan auf dem Lollapalooza in Chicago suchst du <code>Chappell Roan 2024 Chicago</code> und dann den 1. August 2024. Als Veranstaltungsort steht dort Grant Park, wo das Festival stattfindet. Ihr Set endete mit Pink Pony Club.</p>
    <p>Wenn du einen ganzen Festivaltag suchst, schreib zuerst auf, welche Acts du gesehen hast, und such sie dann einzeln.</p>

    <h2>5. Wenn die Setlist leer oder unvollständig ist</h2>
    <p>Manche Seiten haben Datum und Veranstaltungsort, aber keine Songs, oder sie hören nach den ersten auf. Wenn das Konzert gestern war, sieh in ein, zwei Tagen noch einmal nach. Wenn es länger her ist, stell die Liste anhand von Belegen zusammen:</p>
    <ol>
      <li><strong>Deine eigenen Videos.</strong> Sortiere sie nach Uhrzeit. Jeder Clip zeigt dir einen Song und seine Stelle in der Reihenfolge.</li>
      <li><strong>Videos von anderen.</strong> Such auf YouTube nach Künstler:in, Veranstaltungsort und Datum. Prüf das Datum in der Beschreibung, denn oft tauchen auch Clips vom Abend davor auf.</li>
      <li><strong>Eine offizielle Aufnahme.</strong> Manche Bands verkaufen Mitschnitte ihrer Konzerte, und die Titelliste ist öffentlich. Beide Abende im Wrigley Field sind <Out href="https://www.nugs.net/live-download-of-pearl-jam-wrigley-field-chicago-il-08-29-2024-mp3-flac-or-online-music-streaming/37007.html">auf nugs.net aufgeführt</Out>, mit allen Songs in der richtigen Reihenfolge.</li>
      <li><strong>Ein Foto der gedruckten Setlist.</strong> Darauf steht, was die Band geplant hatte. Am Samstag im Wrigley Field wurden zwei Songs von der Liste nicht gespielt.</li>
    </ol>
    <p>Danach kannst du die Seite für alle korrigieren. Melde dich mit einem kostenlosen Account bei setlist.fm an, öffne das Konzert, wähle „Edit setlist“ (Setlist bearbeiten) und trag die Songs ein, die du belegen kannst. Zu jeder Änderung gehört eine Quelle, zum Beispiel ein Link zu einem Video oder der Hinweis, dass du dort warst. Wenn du weißt, dass ein Song gespielt wurde, aber den Titel nicht kennst, gib in dieser Zeile <code>@Unknown</code> ein. Wenn das Konzert gar keine Seite hat, nutz „Add Setlist“ (Setlist hinzufügen) oben auf der Website.</p>
    <p>Bei einem kleinen Konzert ohne Videos schreibst du die Songs auf, bei denen du sicher bist, und vermerkst, dass die Liste unvollständig ist.</p>

    <h2>6. Die Setlist beim Konzert aufbewahren</h2>
    <p>Kopiere die Songs dorthin, wo du auch das Datum und deine Fotos aufbewahrst, und nimm den Link zur Seite mit. Die Seite kann später noch korrigiert werden, und über den Link kommst du zur aktuellen Version. Wenn du die Songs der Reihe nach hören willst, lies die Anleitung <a href={asset(localHref("de", "guides/setlist-to-playlist/"))}>So machst du aus einer Setlist eine Playlist in Apple Music oder Spotify</a>.</p>
    <p>In Shows kommt die Setlist mit, wenn du das Konzert hinzufügst. Gib Künstler:in, Jahr und Stadt ein und wähle deinen Abend aus der Liste. In den anderen Fällen läuft es so:</p>
    <ul>
      <li><strong>Noch keine Setlist.</strong> Das Konzert wird ohne Setlist gesichert. Solange es keine Songs hat, sucht Shows noch einmal, wenn du das Konzert öffnest, höchstens einmal am Tag. Dafür muss das genaue Datum eingetragen sein. Du kannst auch auf „Songs manuell hinzufügen“ tippen.</li>
      <li><strong>Eine unvollständige Setlist.</strong> Shows ersetzt Songs, die du schon gesichert hast, nicht von sich aus. Wenn die Seite auf setlist.fm ergänzt wurde, tippe unter den Songs auf „Andere Setlist finden“, dann auf „Diese Setlist importieren“, und bestätige. Wenn du selbst einen Song korrigieren willst, tippe auf den Stift und wähle „Setlist bearbeiten“.</li>
      <li><strong>Vorbands und Festivals.</strong> Auf der Konzertseite stehen die Vorbands, wenn Ticketmaster oder setlist.fm sie aufführt, aber ohne ihre Songs. Wenn du die Setlist einer Vorband oder ein zweites Festival-Set behalten willst, füge diesen Act als eigenes Konzert mit demselben Datum hinzu.</li>
    </ul>
  </TranslatedGuide>;
}
