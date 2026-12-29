import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "concert-wrapped");

export default function Page() {
  return <TranslatedGuide lang="de" slug="concert-wrapped" lead="Ein Konzert-Wrapped ist eine Reihe von Bildern mit den Konzerten, auf denen du in einem Jahr warst. Dafür brauchst du zuerst eine vollständige Liste und dann ein paar Zahlen daraus. Im Beispiel war ein Fan aus Chicago auf neun Konzerten. Der Fan ist erfunden, die Konzerte haben alle 2026 stattgefunden.">
    <h2>1. Die Konzerte des Jahres sammeln</h2>
    <p>Leg eine Notiz an, mit einer Zeile pro Konzert: Datum, Künstler:in, Veranstaltungsort, Stadt. Geh dann der Reihe nach diese Quellen durch und trag ein, was du findest.</p>
    <ol>
      <li><strong>Ticket-E-Mails.</strong> Such in Gmail nach <code>from:ticketmaster after:2025/01/01 before:2027/01/01</code> und wiederhole die Suche mit <code>from:axs</code> und den anderen Anbietern, bei denen du kaufst. Fang ein Jahr früher an, denn die E-Mail trägt das Datum, an dem du das Ticket gekauft hast. Rush haben ihre Tour für 2026 im Oktober 2025 angekündigt. Wenn du nur im Jahr 2026 suchst, fehlt dir diese Bestellung vielleicht.</li>
      <li><strong>Konten bei Ticketanbietern.</strong> Melde dich bei Ticketmaster an und öffne „My Tickets“ (Meine Tickets). Sieh danach deine Bestellungen bei AXS durch. Ältere Bestellungen sind nicht immer aufgeführt. Nutz die Konten deshalb als Kontrolle und such trotzdem in den E-Mails.</li>
      <li><strong>Fotos.</strong> Such in „Fotos“ auf dem iPhone nach <code>Konzert 2026</code> und scrolle dann Monat für Monat durch das Jahr. So findest du auch Konzerte, für die jemand anders die Tickets gekauft hat. Die Bestellung liegt dann im Postfach dieser Person und nicht in deinem. Ein Foto, das nach Mitternacht entstanden ist, trägt das Datum des nächsten Tages.</li>
      <li><strong>setlist.fm.</strong> Wenn du auf Konzertseiten auf „I was there“ (Ich war dabei) klickst, melde dich bei <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> an und öffne die Liste deiner besuchten Konzerte. Dort stehen nur die, die du markiert hast.</li>
    </ol>
    <p>Eine Bestellung beweist nur, dass du ein Ticket gekauft hast. Streich alles, was du verkauft, verpasst oder erstattet bekommen hast. Im Beispiel sieht die fertige Liste so aus:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Datum</th><th>Künstler:in</th><th>Veranstaltungsort</th><th>Stadt</th></tr></thead>
      <tbody>
        <tr><th>14. Mai</th><td>Twin Peaks</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>5. Juni</th><td>Bleachers</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>26. Juni</th><td>Djo</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>16. Juli</th><td>Rush</td><td>United Center</td><td>Chicago</td></tr>
        <tr><th>12. September</th><td>Brandi Carlile</td><td>Red Rocks Amphitheatre</td><td>Morrison, Colorado</td></tr>
        <tr><th>31. Oktober</th><td>Geese</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>4. Dezember</th><td>Wilco</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>7. Dezember</th><td>Wilco</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>9. Dezember</th><td>Interpol und Modest Mouse</td><td>Aragon Ballroom</td><td>Chicago</td></tr>
      </tbody>
    </table></div>
    <p>Prüf den Abend immer dann, wenn eine Band mehrere gespielt hat. Rush waren am 16., 18., 20. und 22. Juli im United Center, und Brandi Carlile spielte am 11., 12. und 13. September in Red Rocks. Das Konzertdatum in der Ticket-E-Mail klärt das. Wenn du keine E-Mail hast, hilft die Anleitung <a href={asset(localHref("de", "guides/find-an-old-concert/"))}>So findest du Datum und Setlist eines Konzerts von vor Jahren</a>.</p>

    <h2>2. Die Zahlen ausrechnen</h2>
    <p>Das sind die Zahlen aus dieser Liste und wie sie zustande kommen:</p>
    <div className="table-wrap"><table>
      <thead><tr><th>Zahl</th><th>Beispiel</th><th>So wurde gezählt</th></tr></thead>
      <tbody>
        <tr><th>Konzerte</th><td>9</td><td>Eins pro Abend. Das Doppelkonzert am 9. Dezember zählt als ein Konzert.</td></tr>
        <tr><th>Künstler:innen</th><td>12</td><td>Neun Headliner, wobei Wilco einmal zählt und am 9. Dezember beide Headliner zählen. Dazu drei Vorbands, die der Fan gesehen hat: Ne-Hi, Stephen Wilson Jr. und Brigitte Calls Me Baby.</td></tr>
        <tr><th>Veranstaltungsorte</th><td>6</td><td>Thalia Hall, Salt Shed und Chicago Theatre kommen je zweimal vor.</td></tr>
        <tr><th>Städte</th><td>2</td><td>Red Rocks liegt in Morrison, nicht in Denver.</td></tr>
        <tr><th>Am häufigsten gesehen</th><td>Wilco, 2</td><td>Lass das weg, wenn du alle nur einmal gesehen hast.</td></tr>
        <tr><th>Monat mit den meisten Konzerten</th><td>Dezember, 3</td><td>Lass das weg, wenn zwei Monate gleichauf sind.</td></tr>
        <tr><th>Weiteste Anreise</th><td>Etwa 930 Meilen</td><td>Von Chicago nach Red Rocks, einfache Strecke, Luftlinie.</td></tr>
        <tr><th>Erstes und letztes Konzert</th><td>Twin Peaks, Interpol und Modest Mouse</td><td>14. Mai und 9. Dezember.</td></tr>
      </tbody>
    </table></div>
    <p>Bei der Zahl der Künstler:innen kommt es am meisten darauf an, wie du zählst. Ohne die Vorbands sind es in diesem Jahr neun, mit ihnen zwölf. Beides ist in Ordnung, wenn du es dazuschreibst, zum Beispiel „12 Künstler:innen, mit Vorbands“.</p>
    <p>Für die Meilen klickst du in Google Maps am Computer mit der rechten Maustaste auf dein Zuhause, wählst „Entfernung messen“ und klickst dann auf den Veranstaltungsort. Das ergibt die Luftlinie. Die Strecke mit dem Auto ist länger. Rechne deshalb bei jedem Konzert gleich und schreib dazu, ob die Summe für die einfache Strecke oder für Hin- und Rückweg gilt.</p>
    <p>Wenn du für ein Konzert, das noch bis zum 31. Dezember stattfindet, ein Ticket hast, warte, bis es vorbei ist. Ein weiterer Abend ändert mehrere dieser Zahlen.</p>

    <h2>3. Die Bilder selbst gestalten</h2>
    <p>Das geht mit jedem Designprogramm. Stell die Arbeitsfläche für Instagram Stories oder TikTok auf 1080 mal 1920 Pixel ein.</p>
    <ol>
      <li><strong>Plan fünf Bilder.</strong> Im Beispiel: „9 Konzerte im Jahr 2026“, „12 Künstler:innen, 6 Veranstaltungsorte, 2 Städte“, „Am häufigsten gesehen: Wilco, 2 Konzerte“, „Am weitesten: Red Rocks, 930 Meilen von zu Hause“ und die ganze Liste mit allen neun.</li>
      <li><strong>Gestalte das erste und dupliziere es.</strong> Leg eins deiner Fotos hinter den Text und dunkle es ab, bis sich der Text gut lesen lässt. Wenn du die Seite kopierst, bleiben Schrift und Ränder auf allen fünf gleich.</li>
      <li><strong>Nimm zu jeder Angabe das passende Foto.</strong> Auf das Bild zu Wilco gehört ein Foto von einem der Wilco-Abende.</li>
      <li><strong>Halte oben und unten Platz frei.</strong> Instagram legt dort deinen Namen und das Antwortfeld über das Bild. Mit etwa 270 Pixeln oben und 380 unten bleibt der Text frei.</li>
      <li><strong>Sieh dir das Bild mit der Liste auf dem Handy an.</strong> Neun Zeilen passen. Bei dreißig Konzerten teilst du die Liste auf zwei Bilder auf oder zeigst nur die Namen der Künstler:innen.</li>
    </ol>
    <p>Exportiere die Bilder als PNG und vergleiche jedes Datum noch einmal mit deiner Liste, bevor du sie postest.</p>

    <h2>4. Die Bilder in Shows erstellen</h2>
    <p>Shows erstellt die Seiten aus den Konzerten, die du in der App gesichert hast. Dafür brauchst du mindestens drei aus dem Jahr 2026. Den Jahresrückblick gibt es vom 1. Dezember bis zum 31. Januar. Für die Nutzung der App brauchst du Shows Pro.</p>
    <ol>
      <li>Übernimm deine Liste. Öffne „Einstellungen“, dann „Konzerte importieren“, und füge sie ein. Das Format steht in der Anleitung <a href={asset(localHref("de", "guides/import-a-concert-list/"))}>So überträgst du eine Konzertliste aus Notizen oder einer Tabelle in eine Konzert-App</a>.</li>
      <li>Wenn du Meilen sehen willst, gib in den Einstellungen deine Heimat-Postleitzahl ein. Shows misst von dort die einfache Strecke als Luftlinie.</li>
      <li>Wenn du Songs sehen willst, öffne jedes importierte Konzert, damit Shows nach der Setlist suchen kann. Für die Seite mit den Songs braucht die App Setlists von mindestens zwei Konzerten.</li>
      <li>Öffne „Statistiken“ und tippe oben auf die Karte „2026 in Konzerten“. Dein Jahr läuft dann Seite für Seite ab: die Gesamtzahl, deine Monate, wen du am häufigsten gesehen hast, alle Künstler:innen, eine Karte der Orte, Meilen, Songs und dein erstes und neuestes Konzert. Eine Seite fällt weg, wenn es dafür nicht genug Daten gibt.</li>
      <li>Tippe auf einer Seite, die du posten willst, auf die Taste zum Teilen und wähle „Video“ oder „Bild“. Beides hat 1080 mal 1920 Pixel. Auf Bildern steht klein „Erstellt mit Shows“.</li>
    </ol>
    <p>Die Zahl der Künstler:innen kann niedriger sein als deine. Bei eingetippten und eingefügten Konzerten zählt Shows nur den Namen, unter dem das Konzert gesichert ist. Im Beispiel kommt die App deshalb auf 8: Modest Mouse und die drei Vorbands werden nicht gezählt. Wenn du eine Vorband als eigenes Konzert sicherst, zählt sie mit, aber auch die Zahl der Konzerte steigt um eins.</p>
  </TranslatedGuide>;
}
