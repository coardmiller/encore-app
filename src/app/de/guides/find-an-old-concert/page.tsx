import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "find-an-old-concert");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="find-an-old-concert" lead="Wenn du die Band, die Stadt und ungefähr das Jahr noch weißt, findest du meistens auch den genauen Abend. Das Beispiel in dieser Anleitung ist Arcade Fire in New York im Jahr 2010.">
    <h2>1. Auf setlist.fm nach drei einfachen Angaben suchen</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> ist eine kostenlose Website, auf der Fans festhalten, was auf Konzerten gespielt wurde. In das Suchfeld kannst du ganz normale Wörter eingeben. Gib Künstler:in, Jahr und Stadt ein:</p>
    <p><code>Arcade Fire 2010 New York</code></p>
    <p>Die Suche liefert vier Treffer:</p>
    <ul>
      <li>13. November 2010: Saturday Night Live</li>
      <li>12. August 2010: The Daily Show</li>
      <li>5. August 2010: Madison Square Garden</li>
      <li>4. August 2010: Madison Square Garden</li>
    </ul>
    <p>Fernsehauftritte stehen dort auch als Konzerte. Die ersten beiden Treffer kannst du also ignorieren. Die anderen beiden sind zwei Abende hintereinander am selben Veranstaltungsort. Damit kennst du die Woche, aber noch nicht den Abend.</p>

    <h3>Wenn die einfache Suche nichts findet</h3>
    <ul>
      <li><strong>Du bist dir beim Jahr nicht sicher.</strong> Öffne die Seite der Band, wähle „Show filter options“ (Filteroptionen anzeigen) und dann das Menü „Year“ (Jahr). Neben jedem Jahr steht, wie viele Konzerte es gab. Mit einem zweiten Menü kannst du nach Veranstaltungsort eingrenzen.</li>
      <li><strong>Du kennst den Veranstaltungsort, aber nicht das Jahr.</strong> Öffne die Seite des Veranstaltungsorts und wähle die Band im Menü „All Artists“ (alle Künstler:innen) aus. Durchscrollen dauert zu lange: Allein der Madison Square Garden hat etwa 7.000 Setlists.</li>
      <li><strong>Du möchtest einen Zeitraum durchsuchen.</strong> Die <Out href="https://www.setlist.fm/search/advanced">erweiterte Suche</Out> hat kein Feld für das Jahr. Setz „From“ (von) auf den 1. Januar und „To“ (bis) auf den 31. Dezember des gewünschten Jahres. Ein Feld für den Bundesstaat gibt es auch nicht, also such nach der Stadt.</li>
    </ul>

    <h2>2. Herausfinden, an welchem Abend du dort warst</h2>
    <p>Öffne beide Setlists nebeneinander. Für die zwei Abende im Madison Square Garden sieht das so aus:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-43d5bf87.html">Mittwoch, 4. August</Out></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-33d5b859.html">Donnerstag, 5. August</Out></th></tr></thead>
      <tbody>
        <tr><th>Erster Song</th><td>Ready to Start</td><td>Ready to Start</td></tr>
        <tr><th>Letzter Song</th><td>Wake Up</td><td>Wake Up</td></tr>
        <tr><th>Nur an diesem Abend</th><td>Half Light II (No Celebration)</td><td>Empty Room</td></tr>
        <tr><th>Beginn der Zugabe</th><td>Keep the Car Running</td><td>Neighborhood #1 (Tunnels)</td></tr>
        <tr><th>Hinweis auf der Seite</th><td></td><td>Livestream auf YouTube; die Band fing Sprawl II noch einmal von vorn an</td></tr>
      </tbody>
    </table></div>
    <p>Beide Abende begannen und endeten mit denselben Songs, und auch dazwischen ist das meiste gleich. Die Songs helfen dir nur weiter, wenn du dich genau an einen der Unterschiede erinnerst. Meistens brauchst du etwas, auf dem ein Datum steht. Am ehesten klappt es in dieser Reihenfolge:</p>
    <ol>
      <li><strong>Ein Foto von dem Abend.</strong> Tippe in „Fotos“ auf dem iPhone auf „Suchen“ und gib die Stadt, Monat und Jahr (zum Beispiel <code>August 2010</code>) oder <code>Konzert</code> ein. Öffne ein Foto und streiche nach oben. Dann siehst du Datum, Uhrzeit und eine Karte. Achtung: Ein Foto, das nach Mitternacht entstanden ist, trägt das Datum des nächsten Tages. Wenn die Suche nichts findet, probier die anderen Wege aus der Anleitung <a href={asset(localHref("de", "guides/find-concert-photos-on-iphone/"))}>So findest du deine Konzertfotos und -videos auf dem iPhone</a>.</li>
      <li><strong>Die Ticket-E-Mail.</strong> Such in Gmail nach <code>from:ticketmaster (subject:tickets OR subject:order OR subject:confirmation) before:2011/01/01</code> und passe Anbieter und Jahr an. An dem Tag, an dem die E-Mail kam, hast du das Ticket gekauft. Das Konzertdatum steht in der E-Mail.</li>
      <li><strong>Der Wochentag.</strong> In den Suchergebnissen steht nur das Datum. Sieh nach, welcher Wochentag das war. Wenn du noch weißt, dass du direkt von der Arbeit kamst und am nächsten Morgen nichts vorhattest, passt ein Donnerstag besser als ein Mittwoch.</li>
      <li><strong>Deine Begleitung.</strong> Bitte die Leute, mit denen du dort warst, ihre Fotos genauso zu durchsuchen. Vielleicht reichen ihre Fotos weiter zurück als deine.</li>
      <li><strong>Dein Konto beim Ticketanbieter.</strong> Melde dich bei Ticketmaster an und öffne „My Tickets“ (Meine Tickets). Ältere Bestellungen stehen manchmal dort und manchmal nicht, also versuch es zuerst mit der E-Mail.</li>
      <li><strong>Apple Wallet.</strong> Wenn das Ticket in Wallet war, tippe auf die Taste „Mehr“ und dann auf „Abgelaufen“. Wie du aufhebst, was du dort findest, steht in der Anleitung <a href={asset(localHref("de", "guides/keep-a-digital-concert-ticket/"))}>So bewahrst du ein digitales Konzertticket als Andenken auf</a>.</li>
    </ol>
    <p>Oft wird dafür die Zeitachse von Google Maps empfohlen. Sie hilft selten: Sie ist aus, solange du sie nicht eingeschaltet hast, und löscht alles, was älter als 3, 18 oder 36 Monate ist, wenn du das nicht abgestellt hast.</p>

    <h2>3. Wenn das Konzert nicht auf setlist.fm steht</h2>
    <p>Am häufigsten fehlen kleine Clubs, Auftritte als Vorband und ältere Konzerte. Dann kannst du hier weitersuchen:</p>
    <ul>
      <li><strong>Songkick.</strong> Wähle auf der Seite der Band „Show all past events“ (alle vergangenen Veranstaltungen anzeigen). Dort stehen Daten und Veranstaltungsorte ohne Songs, die neuesten zuerst. Ein Menü für das Jahr gibt es nicht, du blätterst also zurück bis zum gesuchten Jahr.</li>
      <li><strong>Eine Konzertkritik.</strong> Such nach Band, Veranstaltungsort und Jahr zusammen. Lokalzeitungen und Musikseiten haben über die größeren Konzerte geschrieben, mit dem Datum in der ersten Zeile. Oft nennen sie auch die Vorband, die auf der Setlist-Seite des Headliners meistens fehlt.</li>
      <li><strong>Die Seite der Vorband.</strong> Wenn du noch weißt, wer vorher gespielt hat, such stattdessen nach dieser Band. Bei einer kleinen Band musst du viel weniger Konzerte durchsehen.</li>
    </ul>
    <p>Wenn du das Datum woanders findest, kannst du das Konzert mit einem kostenlosen Account über „Add setlist“ (Setlist hinzufügen) selbst bei setlist.fm eintragen. Dort sollen nur Songs stehen, die wirklich gespielt wurden, also keine Vermutungen.</p>
    <p>Wenn du nichts findest, sichere das Konzert trotzdem mit dem Monat und dem Jahr, die du für richtig hältst, und schreib in deine Notizen, dass das Datum geschätzt ist. Falls du das Datum später findest, kannst du es korrigieren.</p>

    <h2>4. Sichern, was du gefunden hast</h2>
    <p>Heb das Datum, den Veranstaltungsort und die Songs auf und schreib dazu, woran du den Abend erkannt hast. Wo du das am besten aufbewahrst, steht in der Anleitung <a href={asset(localHref("de", "guides/keep-track-of-concerts/"))}>So behältst du den Überblick über deine Konzerte</a>.</p>
    <p>Schritt 1 geht auch direkt in Shows. Gib Künstler:in und dann Jahr und Stadt ein, und die App listet die passenden Konzerte mit Datum und Veranstaltungsort auf. Wähle deins aus. Die Setlist kommt mit, wenn es auf setlist.fm eine gibt. Du kannst auch mit einem Foto von dem Abend anfangen: Shows liest aus, wann und wo es aufgenommen wurde, und sucht ein passendes Konzert. Damit ist auch geklärt, welcher der beiden Abende es war.</p>
  </TranslatedGuide>;
}
