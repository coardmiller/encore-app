import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "import-a-concert-list");

export default function Page() {
  return <TranslatedGuide lang="de" slug="import-a-concert-list" lead="Schreib jedes Konzert in eine eigene Zeile: Künstler:in, Datum, Veranstaltungsort, Stadt. Beim Datum steht das Jahr zuerst. Die meiste Arbeit machen die Zeilen, die du vor Jahren nur für dich geschrieben hast. Das Beispiel ist eine erfundene Notiz mit acht echten Konzerten.">
    <h2>1. Mit einer Kopie anfangen</h2>
    <p>Dupliziere die Notiz oder die Tabelle und arbeite mit der Kopie. Im Original stehen Dinge, die du später noch brauchst, zum Beispiel mit wem du dort warst. Das ist die Notiz:</p>
    <ul>
      <li><code>radiohead lolla 08</code></li>
      <li><code>arcade fire msg, 2nd night, 2010</code></li>
      <li><code>Wilco riviera 2014? w/ Dana</code></li>
      <li><code>PJ wrigley 8/29/24</code></li>
      <li><code>chappell roan lolla thurs 2024</code></li>
      <li><code>Rush UC 7/16/26</code></li>
      <li><code>wilco thalia hall dec 7</code></li>
      <li><code>Interpol + Modest Mouse, Aragon 12/9/26</code></li>
    </ul>
    <p>Wer das geschrieben hat, versteht jede Zeile. Eine App kann nicht wissen, dass PJ Pearl Jam ist, dass UC das United Center ist oder in welchem Jahr „dec 7“ (7. Dezember) war.</p>

    <h2>2. Alle Zeilen gleich aufbauen</h2>
    <p>Schreib Künstler:in, Datum, Veranstaltungsort und Stadt, durch Kommas getrennt:</p>
    <ul>
      <li><code>Radiohead, 2008-08-01, Grant Park, Chicago</code></li>
      <li><code>Arcade Fire, 2010-08-05, Madison Square Garden, New York</code></li>
      <li><code>Wilco, Dezember 2014, Riviera Theatre, Chicago</code></li>
      <li><code>Pearl Jam, 2024-08-29, Wrigley Field, Chicago</code></li>
      <li><code>Chappell Roan, 2024-08-01, Grant Park, Chicago</code></li>
      <li><code>Rush, 2026-07-16, United Center, Chicago</code></li>
      <li><code>Wilco, 2026-12-07, Thalia Hall, Chicago</code></li>
      <li><code>Interpol, 2026-12-09, Aragon Ballroom, Chicago</code></li>
    </ul>
    <p>Das wurde geändert, und zwar aus diesen Gründen:</p>
    <ul>
      <li><strong>Aus Abkürzungen wurden volle Namen.</strong> Gesucht wird nach dem Namen. Mit „PJ“ findest du womöglich die falsche Band oder gar nichts.</li>
      <li><strong>Jedes Datum hat ein Jahr.</strong> In der Woche, in der du „dec 7“ geschrieben hast, war klar, welches Jahr gemeint war.</li>
      <li><strong>Das Jahr steht zuerst.</strong> 7/8/24 ist in den USA der 8. Juli und in den meisten Ländern Europas der 7. August. 2024-07-08 ist für alle derselbe Tag und lässt sich richtig sortieren.</li>
      <li><strong>Bei Festivals stehen Act und Park.</strong> Beide Lollapalooza-Zeilen stehen unter dem Namen des Acts, mit Grant Park als Ort. Wenn du fünf Acts gesehen hast, sind das fünf Zeilen.</li>
      <li><strong>Ein Doppelkonzert steht unter einem Namen.</strong> Schreib Modest Mouse in deine Notizen, oder füge eine zweite Zeile für die Band hinzu, wenn du beide Setlists haben willst.</li>
      <li><strong>Bemerkungen sind raus.</strong> „w/ Dana“ (mit Dana) steht noch im Original. Das kannst du ergänzen, sobald das Konzert in der App ist.</li>
    </ul>

    <h2>3. Mit fehlenden Daten umgehen</h2>
    <p>Zwei Daten lassen sich aus den Hinweisen in der Notiz ableiten. Arcade Fire spielten am 4. und 5. August 2010 im Madison Square Garden, also ist „2nd night“ (zweiter Abend) der 5. August. Lollapalooza 2024 begann am Donnerstag, dem 1. August, und damit ist auch „thurs“ (Donnerstag) klar.</p>
    <p>Bei der Zeile zu Wilco geht das nicht. Die Band spielte im Dezember 2014 an sechs Abenden im Riviera: am 5., 6., 8., 9., 11. und 12. Such nach einem Foto oder einer Ticket-E-Mail. Wie das geht, steht in der Anleitung <a href={asset(localHref("de", "guides/find-an-old-concert/"))}>So findest du Datum und Setlist eines Konzerts von vor Jahren</a>.</p>
    <p>Wenn du nichts findest, schreib nur auf, was du weißt: <code>Dezember 2014</code> oder einfach <code>2014</code>. Trag nicht den 1. Dezember oder den 1. Januar ein, um die Lücke zu füllen. In einem Jahr hältst du das für ein echtes Datum, und bei der Setlist wird dann ein Abend gesucht, an dem die Band gar nicht gespielt hat.</p>

    <h2>4. Wenn die Liste in einer Tabelle steht</h2>
    <p>In die erste Zeile kommen die Spaltennamen auf Englisch, darunter steht in jeder Zeile ein Konzert: <code>artist, date, venue, city, country, notes</code>. Wenn in einer Spalte „Wrigley Field, Chicago“ steht, teile sie in zwei auf. Wenn du für jedes Jahr ein eigenes Blatt hast, führ die Blätter zusammen, denn eine CSV-Datei enthält nur ein Blatt.</p>
    <p>Exportiere dann eine CSV-Datei:</p>
    <ul>
      <li><strong>Numbers:</strong> „Ablage“, „Exportieren“ (Export To), „CSV“.</li>
      <li><strong>Excel:</strong> „Datei“, „Speichern unter“, dann „CSV UTF-8“. Bei der einfachen CSV-Option können Namen mit Akzenten wie Sigur Rós beschädigt werden.</li>
      <li><strong>Google Sheets:</strong> „Datei“, „Herunterladen“, „Kommagetrennte Werte“.</li>
    </ul>
    <p>Shows braucht Kommas als Trennzeichen. Trennt deine Datei die Spalten mit Semikolons, kopiere die Zellen und füge sie in Shows unter „Notizen“ ein.</p>
    <p>Am häufigsten geht dabei das Datum schief. Eine Tabelle exportiert es oft als 8/29/2024, egal was du eingetippt hast. Füge in Excel oder Google Sheets eine Spalte mit <code>=TEXT(B2,&quot;yyyy-mm-dd&quot;)</code> hinzu, wobei B2 das erste Datum ist, und füll sie nach unten aus. In einem deutschen Excel lautet die Formel <code>=TEXT(B2;&quot;JJJJ-MM-TT&quot;)</code>. Kopiere diese Spalte und füge sie nur als Werte über den alten Daten ein. Die Formel ist für vollständige Daten gedacht. Unvollständige wie 2014-12 tippst du danach von Hand ein, in Zellen, die als reiner Text formatiert sind.</p>
    <p>Öffne die fertige CSV-Datei in einem Texteditor und lies ein paar Zeilen. Wenn die Daten dort mit dem Jahr anfangen, stimmen sie.</p>

    <h2>5. In Shows importieren</h2>
    <p>Öffne in Shows „Einstellungen“, dann „Konzerte importieren“, und wähle aus, wo die Liste ist:</p>
    <ul>
      <li><strong>„Notizen“:</strong> Füge die Zeilen ein und tippe auf „Konzerte finden“. Kommas müssen nicht sein. Auch Zeilen wie „5/3/94 Nirvana @ Roseland Ballroom“ werden gelesen.</li>
      <li><strong>„Tabelle“:</strong> Wähle die CSV-Datei. Die Spalten „artist“ und „date“ müssen da sein, ein Datum darf aber leer bleiben. Daten müssen so aussehen: 2024-08-29, 2024-08 oder 2024. Bei einer kurzen Tabelle mit anderen Datumsformaten kopierst du die Zellen und fügst sie stattdessen unter „Notizen“ ein.</li>
      <li><strong>„setlist.fm“:</strong> Gib deinen Benutzernamen ein, um jedes Konzert zu übernehmen, das du mit „I was there“ (Ich war dabei) markiert hast.</li>
    </ul>
    <p>Noch ist nichts gesichert. Im Beispiel zeigt Shows sieben Konzerte als bereit an und eins unter „Überprüfung erforderlich“:</p>
    <ol>
      <li><strong>Lies die Konzerte durch, die bereit sind.</strong> Prüf bei jedem Künstler:in, Datum und Veranstaltungsort und wähle ab, was nicht stimmt. Wenn eine eingefügte Zeile ein vollständiges Datum, aber keinen Veranstaltungsort hat, sucht Shows ihn auf setlist.fm.</li>
      <li><strong>Öffne „Überprüfung erforderlich“.</strong> Hier stehen Zeilen ohne genauen Tag und Zeilen, die Shows nicht lesen konnte. Bei Wilco sucht die App nach den Konzerten im Riviera im Jahr 2014. Wähle deinen Abend, oder tippe auf „Trotzdem hinzufügen“, um Dezember 2014 als Datum zu behalten. Shows trifft die Wahl nicht für dich.</li>
      <li><strong>Achte auf die Hinweise.</strong> „Vielleicht schon in Shows“ bedeutet, dass es schon ein Konzert von diesem Act gibt, das dasselbe sein könnte. Diese Konzerte sind zuerst nicht ausgewählt.</li>
      <li><strong>Tippe auf „Hinzufügen“.</strong> Alle ausgewählten Konzerte werden zusammen übernommen. Für die Nutzung der App brauchst du Shows Pro.</li>
    </ol>
    <p>Importiert werden nur die Konzertdetails, ohne Fotos und Setlists. Wenn du ein Konzert mit genauem Datum öffnest, sucht Shows nach der Setlist.</p>

    <h2>6. Das Ergebnis prüfen</h2>
    <p>Vergleiche die Zahl der Konzerte in der App mit der Zahl der Zeilen in deiner aufgeräumten Liste. Wenn sie nicht übereinstimmt, sieh zuerst nach übersprungenen Zeilen und nach Duplikaten. Öffne dann das älteste Konzert, das neueste und eins aus der Mitte und vergleiche sie mit der ursprünglichen Notiz.</p>
    <p>Heb das Original auf. Dana steht nur dort. Trag die Leute und die Bemerkungen bei den Konzerten nach, wenn du Zeit hast, und fang mit denen an, an die du dich am besten erinnerst. Was sich aufzuschreiben lohnt, steht in der Anleitung <a href={asset(localHref("de", "guides/keep-track-of-concerts/"))}>So behältst du den Überblick über deine Konzerte</a>.</p>
  </TranslatedGuide>;
}
