import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "keep-track-of-concerts");

export default function Page() {
  return <TranslatedGuide lang="de" slug="keep-track-of-concerts" lead="Bei einem großen Konzert stehen Datum, Veranstaltungsort und Setlist auf setlist.fm, und du kannst sie noch Jahre später nachschlagen. Mit wem du dort warst, deine Fotos und was an dem Abend passiert ist, hält niemand für dich fest. Schreib das am Morgen danach auf.">
    <h2>Was sonst niemand für dich festhält</h2>
    <ul>
      <li><strong>Mit wem du dort warst.</strong> Schreib den vollen Namen auf. Bei „mit Sam dort“ weißt du in zehn Jahren nicht mehr, welcher Sam das war.</li>
      <li><strong>Drei Fotos, noch in derselben Woche ausgesucht.</strong> Dann weißt du noch, welche gut sind. Später sind es vierzig fast gleiche Bilder von einer Bühne, zwischen allem anderen, was du in dem Monat fotografiert hast.</li>
      <li><strong>Ein Satz dazu, was passiert ist.</strong> Schreib auf, was in keiner Setlist steht: der Gast, der auf die Bühne kam, der Regen, der Song, den sie abgebrochen und noch einmal angefangen haben, wo du gestanden hast. „Tolles Konzert“ kannst du weglassen, denn das erinnert dich später an nichts.</li>
      <li><strong>Die Vorband.</strong> Auf der Setlist-Seite des Headliners steht sie meistens nicht, und sie lässt sich später am schwersten herausfinden.</li>
      <li><strong>Welcher Abend es war.</strong> Wenn eine Band zwei oder drei Abende hintereinander am selben Ort spielt, sehen die Seiten fast gleich aus. Der Wochentag reicht, um sie zu unterscheiden.</li>
    </ul>

    <h2>Was du später nachschlagen kannst</h2>
    <p>Bei einer großen Tour tragen andere Fans Datum, Veranstaltungsort, Tourname und die ganze Setlist auf <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> ein, oft schon bis zum nächsten Morgen. Du musst also keine zwanzig Songtitel abtippen.</p>
    <p>Ein Clubkonzert, eine Band aus deiner Stadt oder ein Auftritt als Vorband taucht vielleicht nie irgendwo auf. Schreib dort auch das Datum und die Songs auf, die du erkannt hast.</p>

    <h2>Wann du es machst</h2>
    <p>Am nächsten Morgen. Dann dauert es etwa zwei Minuten, die Setlist steht meistens schon online, und du weißt noch, welche Fotos du behalten willst. Einen Monat später wissen die meisten noch die Band und den Veranstaltungsort, aber nicht viel mehr.</p>

    <h2>Wo du es aufbewahrst</h2>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th></th><th>Notizen oder Tabelle</th><th>setlist.fm</th><th>Online-Konzertarchiv</th><th>Shows</th></tr></thead>
      <tbody>
        <tr><th>Kosten</th><td>Kostenlos</td><td>Kostenlos</td><td>Kostenlos, dazu kostenpflichtige Stufen</td><td>Download kostenlos, Nutzung mit Pro</td></tr>
        <tr><th>Setlists</th><td>Tippst du selbst</td><td>Ja, das ist die Quelle</td><td>Ja</td><td>Von setlist.fm übernommen</td></tr>
        <tr><th>Deine Fotos</th><td>Liegen woanders</td><td>Nein</td><td>Ja</td><td>Ja, auch Videos</td></tr>
        <tr><th>Statistiken</th><td>Nur, was du selbst baust</td><td>Ja</td><td>Ja</td><td>Ja, mit Karte und Jahresrückblick</td></tr>
        <tr><th>Account</th><td>Nein</td><td>Ja</td><td>Ja</td><td>Nein</td></tr>
        <tr><th>Speicherort</th><td>Deine eigene Datei</td><td>Die Website des Anbieters</td><td>Website und Apps des Anbieters</td><td>Dein iPhone und deine iCloud</td></tr>
      </tbody>
    </table></div>
    <ul>
      <li><strong>Eine Notiz oder Tabelle</strong> passt, wenn dir eine einfache Liste reicht. Die Datei bleibt lesbar, egal was aus einer App wird. Nimm für jedes Konzert eine Zeile und schreib das Datum mit dem Jahr zuerst (2010-08-05), dann lässt sich die Liste richtig sortieren.</li>
      <li><strong>setlist.fm</strong> passt, wenn es dir um die Songs geht. Melde dich an und klick auf der Seite eines Konzerts auf „I was there“ (Ich war dabei). Du kannst aber nur Konzerte markieren, die eine Seite haben. Fehlt eins, musst du es erst selbst anlegen.</li>
      <li><strong>Ein Online-Konzertarchiv</strong> passt, wenn du schon irgendwo eine lange Liste hast. Die Seite aus der Tabelle importiert aus setlist.fm, Songkick und Tabellen.</li>
      <li><strong>Shows</strong> passt, wenn du Fotos und Setlist zusammen auf dem Handy haben willst, ohne Account und ohne öffentliches Profil. Die App gibt es nur für iPhone.</li>
    </ul>
    <p>Bandsintown und Songkick sind für etwas anderes da: Sie sagen dir, wann Künstler:innen, die du magst, in deine Stadt kommen.</p>

    <h2>Alte Konzerte nachtragen</h2>
    <p>Fang mit einer Liste der Konzerte an und ergänze die Daten danach. Wenn du nach Datum vorgehst, bleibst du beim ersten Konzert hängen, das du nicht einordnen kannst.</p>
    <ol>
      <li><strong>Schreib aus dem Gedächtnis auf, nach Orten.</strong> Geh die Städte durch, in denen du gewohnt hast, und in jeder die Veranstaltungsorte. An ein Konzert erinnerst du dich leichter über den Ort als über das Jahr. Schreib nur Künstler:in und Veranstaltungsort auf.</li>
      <li><strong>Frag deine Leute.</strong> Frag alle, mit denen du früher auf Konzerten warst, was ihr zusammen gesehen habt. Meistens kommen so Konzerte dazu, die du vergessen hattest.</li>
      <li><strong>Such auf deinem Handy weiter.</strong> Such in „Fotos“ auf dem iPhone nach <code>Konzert</code> und dann nach der Stadt jedes Veranstaltungsorts. Such in deinen E-Mails nach den Namen der Ticketanbieter, bei denen du gekauft hast. Die genauen Suchbegriffe stehen in der Anleitung <a href={asset(localHref("de", "guides/find-your-past-concerts/"))}>So findest du heraus, auf welchen Konzerten du warst</a>.</li>
      <li><strong>Such jetzt die Daten,</strong> immer zehn Konzerte auf einmal. Wie das geht, steht in der Anleitung <a href={asset(localHref("de", "guides/find-an-old-concert/"))}>So findest du Datum und Setlist eines Konzerts von vor Jahren</a>.</li>
      <li><strong>Lass Lücken stehen.</strong> Ein Konzert mit dem Datum „Frühling 2009?“ gehört trotzdem auf die Liste. Markiere die Schätzung, damit du sie später korrigieren kannst.</li>
    </ol>

    <h2>So geht es in Shows</h2>
    <ol>
      <li>Tippe auf die Plustaste und gib ein, wen du gesehen hast, und dann wo oder wann, zum Beispiel ein Jahr und eine Stadt.</li>
      <li>Wähle das Konzert aus der Liste. Datum und Veranstaltungsort werden übernommen, und auch die Setlist, wenn es auf setlist.fm eine gibt. Wenn das Konzert nicht in der Liste steht, gib es selbst ein.</li>
      <li>Füge deine drei Fotos oder Videos hinzu, die Leute, mit denen du dort warst, und deinen Satz.</li>
    </ol>
    <p>Du kannst auch mit einem Foto von dem Abend anfangen. Shows liest aus, wann und wo es aufgenommen wurde, und sucht ein passendes Konzert.</p>
  </TranslatedGuide>;
}
