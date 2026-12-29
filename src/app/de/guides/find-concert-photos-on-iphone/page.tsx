import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "find-concert-photos-on-iphone");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="find-concert-photos-on-iphone" lead="Tippe in „Fotos“ auf die Taste „Suchen“ und gib die Stadt ein, in der der Veranstaltungsort liegt. Such ein Foto von dem Abend und finde über dessen Datum die übrigen. Das Beispiel ist Coldplay im Rose Bowl in Pasadena, Kalifornien. Die Band spielte dort am Samstag, dem 30. September, und am Sonntag, dem 1. Oktober 2023.">
    <p>Die Namen der Tasten stammen aus Apples Handbuch für iOS 27. In älteren Versionen ist „Fotos“ anders aufgebaut.</p>

    <h2>1. Ein Foto von dem Abend suchen</h2>
    <p>Tippe in „Fotos“ unten rechts auf die Taste „Suchen“ und gib ein:</p>
    <p><code>Pasadena</code></p>
    <p>Tippe auf einen Vorschlag oder noch einmal auf die Taste „Suchen“. Du siehst dann alles, was du je in Pasadena aufgenommen hast. Nimm die Stadt, in der der Veranstaltungsort wirklich liegt. Vielleicht hast du das Konzert als eins in Los Angeles in Erinnerung, aber der Rose Bowl ist in Pasadena. Um die Ergebnisse nach Datum zu ordnen, tippe auf die Taste „Sortieren und Filtern“ und dann auf „Aufgenommen“.</p>
    <p>Wenn es zu viele Treffer sind oder keine, probier diese Suchen:</p>
    <ul>
      <li><code>Rose Bowl</code>: der Name des Orts. Laut Apple kannst du nach Namen von Unternehmen suchen, aber nicht jeder Veranstaltungsort wird erkannt. Wenn du nichts findest, such wieder nach der Stadt.</li>
      <li><code>September 2023</code>: der Monat der Aufnahme. Der zweite Abend war der 1. Oktober, dafür brauchst du <code>Oktober 2023</code>. Das gilt auch für alles, was in der Nacht von Samstag auf Sonntag nach Mitternacht entstanden ist.</li>
      <li><code>Konzert</code>: Bilder, auf denen „Fotos“ ein Konzert erkennt, aus allen Jahren. Bilder von Freunden, vom Parkplatz oder von einer dunklen Bühne zählen vielleicht nicht dazu.</li>
      <li><code>Pasadena Video</code>: nur die Videos. Setz statt „Video“ die Art ein, die du suchst, zum Beispiel „Porträt“.</li>
    </ul>
    <p>Kombinier die Begriffe auch, zum Beispiel <code>Konzert Pasadena 2023</code>. In Apples Handbuch steht nicht, welche Kombinationen funktionieren, deshalb sind die Ergebnisse unterschiedlich. Jedes weitere Wort kann auch Fotos ausschließen, die du suchst: Eins ohne Ort fällt weg, sobald du eine Stadt eingibst. Wenn eine lange Suche wenig findet, nimm Wörter weg.</p>
    <p>Auf einem iPhone 15 Pro oder neuer mit aktivierter Apple Intelligence kannst du das Bild auch beschreiben, zum Beispiel <code>Publikum im Stadion mit leuchtenden Armbändern</code>.</p>

    <h2>2. Oder den Veranstaltungsort auf der Karte suchen</h2>
    <p>Das hilft, wenn du noch weißt, wo es war, aber keine Ahnung hast, wann.</p>
    <ol>
      <li>Tippe auf „Mediathek“, auf die Taste „Sortieren und Filtern“ und dann auf „Karte einblenden“.</li>
      <li>Verschieb und zoome die Karte, bis du den Veranstaltungsort siehst. Der Rose Bowl liegt nordwestlich der Innenstadt von Pasadena.</li>
      <li>Tippe dort auf das kleine Vorschaubild, um alles zu öffnen, was an dieser Stelle aufgenommen wurde, auch von anderen Tagen.</li>
    </ol>
    <p>Fotos ohne Ort fehlen auf der Karte. Eine leere Karte beweist also nicht, dass du keine gemacht hast.</p>

    <h2>3. Erst das Datum, dann der Rest des Abends</h2>
    <p>Öffne das gefundene Foto und streiche nach oben, oder tippe auf die Taste „Info“. Du siehst Datum, Uhrzeit und Aufnahmeort. Bei manchen Konzerten zeigt „Fotos“ auch Informationen zur Veranstaltung.</p>
    <p>Angenommen, dort steht Samstag, 30. September 2023, 20:52 Uhr. Das ist der erste Abend. Steht dort Sonntag, 1. Oktober, 0:20 Uhr, ist es immer noch der erste Abend, auf dem Heimweg.</p>
    <p>Wenn das Datum falsch aussieht, nimm ein Video. Die beiden Konzerte waren fast gleich, aber in der Mitte des Sets spielte die Band <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20230930">am Samstag Everglow</Out> und <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20231001">am Sonntag Let Somebody Go</Out> mit Selena Gomez. Bei einem anderen Konzert vergleichst du die Setlists wie in der Anleitung <a href={asset(localHref("de", "guides/find-a-concert-setlist/"))}>So findest du die Setlist eines Konzerts, auf dem du warst</a>.</p>
    <p>Such jetzt alles zusammen, was um dieses Foto herum entstanden ist:</p>
    <ol>
      <li>Geh zurück zu „Mediathek“ und streiche auf den Fotos nach unten. Tippe auf „Jahre“ und dann auf „Monate“, bis du bei September 2023 bist.</li>
      <li>Tippe auf „Alle“. Unter „Jahre“ und „Monate“ fehlen ähnliche Fotos, und bei einem Konzert können das die meisten sein.</li>
      <li>Scrolle vom Nachmittag bis in die frühen Morgenstunden des nächsten Tages. So findest du auch die Schlange, das Essen und die Bilder, die keine Suche erkannt hat.</li>
    </ol>

    <h2>4. Fotos ohne Ort korrigieren</h2>
    <p>Wenn bei den Infos zum Foto „Ort hinzufügen“ steht, wurde es ohne Ort gesichert. Du kannst ihn für alle auf einmal ergänzen:</p>
    <ol>
      <li>Tippe auf „Auswählen“ und dann auf jedes Foto von dem Abend.</li>
      <li>Tippe auf die Taste „Mehr“, dann auf „Informationen anpassen“ und auf „Ort anpassen“.</li>
      <li>Gib <code>Rose Bowl, Pasadena</code> ein und tippe unter „Kartenorte“ auf den richtigen Ort.</li>
    </ol>
    <p>Wenn bei all deinen neueren Fotos der Ort fehlt, öffne „Einstellungen“, „Datenschutz &amp; Sicherheit“, „Ortungsdienste“, „Kamera“ und prüf, dass dort nicht „Nie“ ausgewählt ist. Eine Änderung wirkt sich nur auf neue Fotos aus.</p>

    <h2>5. Fotos finden, die dir andere geschickt haben</h2>
    <p>Tippe auf „Sammlungen“ und dann auf „Zuletzt gesichert“. Dort sind Bilder, die du per AirDrop bekommen oder aus Nachrichten, Mail und anderen Apps gesichert hast. Du kannst auch „Mediathek“ öffnen, auf die Taste „Sortieren und Filtern“ tippen und „Hinzugefügt“ wählen. Dann sind sie nach dem Tag geordnet, an dem du sie bekommen hast. Sieh also bei den Tagen nach dem Konzert nach.</p>
    <p>Ob eine Suche sie findet, hängt davon ab, wie sie geschickt wurden:</p>
    <ul>
      <li><strong>AirDrop, Nachrichten oder Mail, direkt aus „Fotos“.</strong> Laut Apple werden Datum, Uhrzeit und Ort mit dem Bild geteilt. Vor dem Senden lässt sich aber unter „Optionen“ der „Standort“ ausschalten. Dann kommt das Bild ohne Ort an.</li>
      <li><strong>Jede andere App.</strong> Dazu steht in Apples Handbuch nichts. Als Datum ist vielleicht der Tag eingetragen, an dem du das Bild gesichert hast, also sieh in den Infos nach.</li>
      <li><strong>Ein Bildschirmfoto.</strong> Es trägt das Datum, an dem es gemacht wurde.</li>
    </ul>
    <p>Am besten lässt du dir die Fotos noch einmal schicken. Die andere Person wählt sie aus, tippt auf die Taste „Teilen“ und auf „Optionen“, lässt „Standort“ eingeschaltet, schaltet „Alle Fotodaten“ ein und schickt sie per AirDrop. Mit dieser Option wird die Originaldatei gesendet.</p>
    <p>Wenn das nicht geht, korrigiere deine Kopie. Tippe auf die Taste „Mehr“, dann auf „Informationen anpassen“ und auf „Datum/Uhrzeit anpassen“. Stell den Abend des Konzerts ein, dann erscheint das Bild bei deinen eigenen.</p>

    <h2>6. Den Abend in ein Album legen</h2>
    <ol>
      <li>Tippe in „Mediathek“ auf „Auswählen“ und dann auf alles von dem Abend.</li>
      <li>Tippe auf die Taste „Mehr“, dann auf „Hinzufügen“, und erstell ein neues Album.</li>
      <li>Schreib im Namen das Datum an den Anfang: <code>2023-09-30 Coldplay, Rose Bowl</code>.</li>
      <li>Öffne das beste Foto, streiche nach oben und gib als Untertitel <code>Coldplay</code> ein. „Fotos“ durchsucht auch Untertitel. Beim nächsten Mal findest du es also über den Namen der Band.</li>
    </ol>
    <p>Die Fotos bleiben auch in deiner Mediathek. Wenn du das Album später löschst, werden sie nicht gelöscht.</p>

    <h2>In Shows beim Konzert aufbewahren</h2>
    <p>In Shows kannst du mit einem dieser Fotos anfangen. Die App liest aus, wann und wo es aufgenommen wurde, und sucht ein passendes Konzert. Nimm also eins mit dem richtigen Datum und einem Ort. Wenn dem Foto beides fehlt, gib stattdessen Künstler:in, Stadt und Jahr ein.</p>
    <p>Füge dann die Fotos und Videos hinzu, die du behalten willst. Sie werden zusammen mit Datum, Veranstaltungsort, deinen Notizen und der Setlist gesichert, wenn es auf setlist.fm eine gibt. Wenn du ein Foto von einem Konzert findest, das du ganz vergessen hattest, hilft die Anleitung <a href={asset(localHref("de", "guides/find-your-past-concerts/"))}>So findest du heraus, auf welchen Konzerten du warst</a>.</p>
  </TranslatedGuide>;
}
