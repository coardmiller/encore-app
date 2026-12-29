import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "find-your-past-concerts");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="find-your-past-concerts" lead="Durchsuch zuerst deine E-Mails nach Ticketbestellungen und sieh dann deine Fotos nach Konzerten durch, für die jemand anders bezahlt hat. Das Beispiel ist ein Konzert von Billie Eilish am 17. Oktober 2024 im Madison Square Garden. Wir suchen es überall, wo es auftauchen könnte. Der Fan ist erfunden, das Konzert und die Daten sind echt.">
    <p>Leg eine Notiz an und schreib für jeden Fund eine Zeile hinein: Künstler:in, Veranstaltungsort, Datum und wo du es gefunden hast. Lücken kannst du erst einmal stehen lassen.</p>

    <h2>1. E-Mails durchsuchen</h2>
    <p>Fang in Gmail mit einem Anbieter und einem Jahr an:</p>
    <p><code>from:ticketmaster after:2024/01/01 before:2025/01/01 <span style={{ whiteSpace: "nowrap" }}>-category:promotions</span></code></p>
    <p>Der letzte Teil lässt weg, was Gmail unter „Werbung“ (Promotions) einsortiert hat. Dort landen Werbemails normalerweise. Im Beispiel suchst du eine Bestellung von etwa Mai 2024. Der allgemeine Vorverkauf für die Konzerte im Madison Square Garden begann am 3. Mai, mehr als fünf Monate vor dem Konzert. Öffne die E-Mail und übernimm das Konzertdatum, das darin steht.</p>
    <p>Ändere das Jahr und such noch einmal. Danach sind diese Suchen dran:</p>
    <ul>
      <li><code>from:axs</code>: Bestellungen bei AXS. AXS nennt <code>guestservices@boxoffice.axs.com</code> als Absender seiner E-Tickets.</li>
      <li><code>from:ticketmaster transfer</code>: Tickets, die dir jemand geschickt hat. Die Bestellmail ging an die andere Person. Eine Übertragung kann auch per SMS oder WhatsApp kommen, also sieh auch in deinen Nachrichten nach.</li>
      <li><code>&quot;Madison Square Garden&quot;</code>: ein Veranstaltungsort, an dem du oft bist. So findest du Anbieter, die du vergessen hast, und E-Mails, in denen du dich mit Freunden verabredet hast.</li>
      <li><code>in:anywhere from:ticketmaster</code>: alle E-Mails von Ticketmaster, auch die in Spam und Papierkorb. Beides lässt Gmail sonst weg.</li>
    </ul>
    <p>Wenn ein Jahr, an das du dich gut erinnerst, keine Treffer hat, nimm <code>-category:promotions</code> weg und such noch einmal. Vielleicht hat Gmail die Bestellung dort einsortiert. Probier <code>from:</code> dann mit den anderen Anbietern, bei denen du gekauft hast, zum Beispiel SeatGeek, StubHub oder der Kasse des Veranstaltungsorts.</p>
    <p>In Apple Mail auf dem iPhone tippst du auf das Suchfeld und gibst <code>Ticketmaster order</code> ein. Wähle über den Ergebnissen alle Postfächer aus und geh dann mit den Optionen „Vor“ und „Nach“ ein Jahr nach dem anderen durch. Apple schreibt nirgends, dass die Gmail-Befehle von oben in Mail funktionieren. Gib hier also normale Wörter ein.</p>
    <p>Mach das mit jeder E-Mail-Adresse, mit der du Tickets gekauft hast, auch mit einer alten aus der Schule oder von der Arbeit, wenn du noch Zugriff hast.</p>

    <h2>2. Konten bei Ticketanbietern prüfen</h2>
    <p>Auch wenn du die E-Mail gelöscht hast, kann die Bestellung noch in deinem Konto stehen. Auf den Hilfeseiten von Ticketmaster und AXS steht nicht, wie viele Jahre die Liste zurückreicht.</p>
    <ul>
      <li><strong>Ticketmaster.</strong> Melde dich an und wähle „My Tickets“ (Meine Tickets). Übernimm Künstler:in, Veranstaltungsort und Datum aus der Bestellung selbst, denn Belege gibt es nicht mehr, sobald die Veranstaltung über 90 Tage her ist.</li>
      <li><strong>AXS.</strong> Melde dich auf AXS.com an und klick auf „Your Tickets“ (Deine Tickets), oder tippe unten in der App auf das Ticketsymbol. Für frühere Bestellungen meldest du dich auf AXS.com an und klickst auf „Orders“ (Bestellungen). Dort stehen deine Ticketkäufe. Manche Veranstaltungsorte haben eine eigene Kontoseite bei AXS. Der Link dazu steht in der Bestätigungsmail.</li>
      <li><strong>Live Nation.</strong> Bei Tickets, die du schon gekauft hast, verweist die <Out href="https://help.livenation.com/hc/en-us/articles/36339509492369">Hilfeseite</Out> an die Firma, die sie verkauft hat. Sieh dort nach.</li>
    </ul>
    <p>Ein Konto zeigt nur Bestellungen, die mit der E-Mail-Adresse gemacht wurden, mit der du angemeldet bist. Ein Ticket, das dir jemand übertragen hat und das du angenommen hast, steht auch in deinem Konto. Als Preis zeigt Ticketmaster dann vielleicht 0 $ an. Wenn die andere Person beide Tickets auf ihrem Handy behalten hat, findest du in deinem Konto nichts von dem Abend. Um StubHub und SeatGeek, Gastbestellungen und verschwundene Bestellungen geht es in der Anleitung <a href={asset(localHref("de", "guides/see-past-ticketmaster-orders/"))}>So siehst du deine früheren Bestellungen bei Ticketmaster, AXS, StubHub und SeatGeek</a>.</p>

    <h2>3. Fotos durchsehen</h2>
    <p>Tippe in „Fotos“ auf dem iPhone auf die Taste „Suchen“ und gib <code>Konzert</code> ein. Tippe auf die Taste „Sortieren und Filtern“ und dann auf „Aufgenommen“, damit die Ergebnisse in der Reihenfolge erscheinen, in der sie entstanden sind. Scrolle durch und halte bei jeder neuen Bühne an. Wenn du einen bestimmten Monat prüfen willst, gib die Stadt dazu ein: <code>New York Oktober 2024</code>. Wenn das nichts findet, such nur nach dem Monat.</p>
    <p>Nimm danach die Karte. Damit geht es schneller, wenn du an einem Veranstaltungsort schon oft warst:</p>
    <ol>
      <li>Tippe auf „Mediathek“, auf die Taste „Sortieren und Filtern“ und dann auf „Karte einblenden“.</li>
      <li>Zoome mit zwei Fingern auf den Veranstaltungsort. Im Beispiel ist das der Madison Square Garden, über der Penn Station in Manhattan.</li>
      <li>Tippe auf das kleine Vorschaubild auf dem Gebäude. Dann siehst du alles, was du dort aufgenommen hast, egal in welchem Jahr.</li>
      <li>Öffne von jedem Abend ein Foto und streiche nach oben, um das Datum zu sehen.</li>
    </ol>
    <p>Bei einer Arena sind wahrscheinlich auch Basketball und Eishockey dabei. Fotos, die ohne Ort gesichert wurden, erscheinen gar nicht auf der Karte. Wie du sie findest, steht in der Anleitung <a href={asset(localHref("de", "guides/find-concert-photos-on-iphone/"))}>So findest du deine Konzertfotos und -videos auf dem iPhone</a>.</p>

    <h2>4. Kalender und Kontoauszüge prüfen</h2>
    <p>Tippe in der App „Kalender“ auf dem iPhone auf die Taste „Suchen“ und gib einen Veranstaltungsort oder das Wort <code>Tickets</code> ein. Durchsucht werden Titel, Orte, Notizen und eingeladene Personen.</p>
    <p>Wenn du Gmail nutzt, durchsuch auch Google Kalender. Er kann einen Termin anlegen, wenn eine Ticketbestätigung ankommt, mit einem Link zurück zur E-Mail. In Großbritannien, im Europäischen Wirtschaftsraum, in der Schweiz und in Japan ist das standardmäßig ausgeschaltet.</p>
    <p>Heb dir die Kontoauszüge für den Schluss auf. Such auf der Website deiner Bank nach <code>Ticketmaster</code> oder <code>AXS</code>. Der Text auf dem Auszug ist nicht immer gleich. Eine Abbuchung zeigt dir den Tag, an dem du bezahlt hast, aber nicht, für welches Konzert. Geh mit diesem Tag zurück in deine E-Mails. Bei einer Abbuchung vom 3. Mai 2024 suchst du in Gmail nach allem aus den Tagen davor und danach:</p>
    <p><code>after:2024/05/01 before:2024/05/06 tickets</code></p>

    <h2>5. Eine Liste mit Datumsangaben daraus machen</h2>
    <p>Jetzt hast du für denselben Abend mehrere Zeilen. Im Beispiel:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Gefunden in</th><th>Was dort steht</th><th>Was du übernimmst</th></tr></thead>
      <tbody>
        <tr><th>Bestellmail</th><td>Gesendet am 3. Mai 2024, für den 17. Oktober</td><td>Künstlerin, Veranstaltungsort und Konzertdatum</td></tr>
        <tr><th>Fotos</th><td>41 Fotos, 17. Oktober, 20:15 bis 22:40 Uhr</td><td>Du warst dort</td></tr>
        <tr><th>Kontoauszug</th><td>Eine Abbuchung im Mai</td><td>Nichts weiter, die E-Mail hast du ja schon</td></tr>
      </tbody>
    </table></div>
    <p>Daraus wird eine Zeile. Beim Datum steht das Jahr zuerst, damit sich die Liste richtig sortieren lässt:</p>
    <p><code>Billie Eilish, 2024-10-17, Madison Square Garden, New York</code></p>
    <p>Kümmere dich dann um die Zeilen, die nicht zusammenpassen:</p>
    <ul>
      <li><strong>Ein Ticket, aber keine Fotos.</strong> Vielleicht hast du es verkauft, warst krank oder hast das Geld zurückbekommen. Such in deinen E-Mails nach dem Namen und sieh nach, was nach der Bestellung kam.</li>
      <li><strong>Fotos, aber kein Ticket.</strong> Jemand anders hat es gekauft. Bitte die Person, in ihren E-Mails nach der Bestellung zu suchen.</li>
      <li><strong>Mehrere Abende hintereinander.</strong> Billie Eilish spielte am 16., 17. und 18. Oktober im Madison Square Garden. Vergleiche das Datum mit dem Ticket. Ein Foto, das nach Mitternacht entstanden ist, trägt das Datum des nächsten Tages und kann dich zum falschen Abend führen.</li>
      <li><strong>Ein Name, aber kein Datum.</strong> Dann hilft die Anleitung <a href={asset(localHref("de", "guides/find-an-old-concert/"))}>So findest du Datum und Setlist eines Konzerts von vor Jahren</a>.</li>
    </ul>
    <p>Zu Papiertickets, Konzerten, die du bar an der Abendkasse bezahlt hast, und Abenden aus der Zeit vor deinem ersten Kamerahandy gibt es vielleicht nichts, was du durchsuchen kannst. Schreib diese Konzerte aus dem Gedächtnis auf, nach Veranstaltungsorten. Wie das geht, steht in der Anleitung <a href={asset(localHref("de", "guides/keep-track-of-concerts/"))}>So behältst du den Überblick über deine Konzerte</a>.</p>

    <h2>So geht es in Shows</h2>
    <p>Füge die fertige Liste in Shows ein: Öffne „Einstellungen“, dann „Konzerte importieren“, dann „Notizen“. Du prüfst jedes Konzert, bevor es gesichert wird. Das Format und was du mit einer Zeile machst, in der nur ein Monat oder ein Jahr steht, findest du in der Anleitung <a href={asset(localHref("de", "guides/import-a-concert-list/"))}>So überträgst du eine Konzertliste aus Notizen oder einer Tabelle in eine Konzert-App</a>.</p>
    <p>Wenn du zu einem Konzert ein Foto oder ein Bildschirmfoto vom Ticket gefunden hast, kannst du damit anfangen und musst nichts eintippen. Für die Nutzung der App brauchst du Shows Pro.</p>
  </TranslatedGuide>;
}
