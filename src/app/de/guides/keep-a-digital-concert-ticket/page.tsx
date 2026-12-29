import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "keep-a-digital-concert-ticket");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="keep-a-digital-concert-ticket" lead="Mach ein Bildschirmfoto vom Ticket, bevor du zum Konzert gehst, sichere die Bestätigungsmail als PDF und sieh nach, ob der Veranstaltungsort ein gedrucktes Souvenirticket verkauft. Das Beispiel sind The Strokes am Mittwoch, dem 22. Juli 2026, im Red Rocks Amphitheatre in Morrison, Colorado. Die Tickets wurden über AXS verkauft.">
    <p>Mach den ersten Schritt vor dem Konzert, wenn du kannst. Auf den Hilfeseiten von Ticketmaster, AXS und SeatGeek steht nicht, wie lange ein Ticket nach der Veranstaltung noch angezeigt wird.</p>

    <h2>1. Ein Bild vom Ticket machen</h2>
    <p>Öffne am Tag des Konzerts das Ticket, sodass Künstler:in, Datum und Platz zu sehen sind. Drück auf dem iPhone gleichzeitig die Seitentaste und die Lauter-Taste und lass sie wieder los. Zum Zuschneiden tippst du auf die Miniatur und ziehst an den Griffen. Wenn das Bildschirmfoto den ganzen Bildschirm füllt, streiche nach oben oder tippe auf die Taste „Ausgewählt“ (Selected) und wähle eine Option, um es in „Fotos“ zu sichern.</p>
    <p>Was sich aufnehmen lässt, hängt davon ab, wer das Ticket verkauft hat:</p>
    <ul>
      <li><strong>AXS.</strong> Das Ticket für The Strokes ist eine AXS Mobile ID, ein QR-Code in der AXS-App, der sich ständig ändert. Laut AXS sind davon <Out href="https://support.axs.com/hc/en-us/articles/201086794-Do-I-need-the-AXS-App-to-use-my-AXS-Mobile-ID">keine Bildschirmfotos möglich</Out>. Fotografiere dein Handy mit dem Handy von jemand anderem oder mach auf AXS.com unter „Orders“ (Bestellungen) ein Bildschirmfoto von den Bestelldetails.</li>
      <li><strong>Ticketmaster.</strong> Der Barcode erscheint manchmal erst <Out href="https://help.ticketmaster.com/hc/en-us/articles/9612898725905-How-do-I-find-my-ticket-barcode">drei bis sieben Tage vor</Out> der Veranstaltung. Ein Barcode mit einer Linie, die sich bewegt, <Out href="https://help.ticketmaster.com/hc/en-us/articles/26584309038353-Why-do-my-tickets-have-a-moving-barcode">wird alle 15 Sekunden erneuert</Out>. Mit einem Bildschirmfoto kommst du deshalb nicht hinein. Ein Bild von deinem Ticket ist es trotzdem, und es ist egal, in welchem Moment du es machst.</li>
      <li><strong>SeatGeek und StubHub.</strong> Wenn das Ticket per „mobile transfer“ (Übertragung aufs Handy) kam, öffne es in der App, an die es geschickt wurde, zum Beispiel Ticketmaster oder AXS. Laut SeatGeek geben Veranstaltungsorte diese Tickets oft erst 24 bis 48 Stunden vorher frei.</li>
      <li><strong>Ein PDF-Ticket.</strong> Heb die Datei auf. Öffne bei StubHub „Orders“ und wähle „<Out href="https://support.stubhub.com/articles/61000276809-access-and-download-etickets">Get tickets</Out>“ (Tickets abrufen). Auf der Website von Ticketmaster gibt es bei Bestellungen zum Selbstausdrucken die Taste „Print“ (Drucken).</li>
    </ul>
    <p>Poste das Bild nicht vor dem Konzert. Mit einem PDF-Ticket kommt hinein, wer zuerst gescannt wird. Schneide Barcode und Bestellnummer weg, wenn du das Bild teilst.</p>

    <h2>2. Das Ticket nach dem Konzert in Apple Wallet finden</h2>
    <p>Red Rocks schreibt, dass die Tickets in der App von Red Rocks oder AXS ankommen. Das Ticket für The Strokes war also vielleicht nie in Wallet. Wenn du ein anderes hinzugefügt hast, zum Beispiel von Ticketmaster, sieh in der Liste der abgelaufenen Karten nach. Wallet verschiebt manche Eintrittskarten dorthin, <Out href="https://support.apple.com/en-us/102544">nachdem sie abgelaufen sind</Out>. In der Hauptansicht siehst du sie dann nicht mehr.</p>
    <ol>
      <li>Öffne Wallet, tippe auf die Taste „Mehr“ und dann auf „Abgelaufen“.</li>
      <li>Tippe auf das Ticket, um es anzusehen, und mach ein Bildschirmfoto.</li>
      <li>Tippe auf die Taste „Einblenden“, um es wieder in der Hauptansicht zu zeigen.</li>
    </ol>
    <p>Auf demselben Bildschirm ist auch die Taste „Löschen“. Sie entfernt die Karte endgültig, auch aus Wallet auf deinen anderen Geräten.</p>
    <p>Wenn Tickets künftig nicht mehr ausgeblendet werden sollen, öffne „Einstellungen“, dann „Wallet &amp; Apple Pay“, und schalte „Abgelaufene Karten ausblenden“ aus.</p>
    <p>Zwei Dinge können dabei schiefgehen:</p>
    <ul>
      <li><strong>Das Ticket ist nur in Wallet.</strong> SeatGeek weist darauf hin, dass ein Ticket, das du zu Wallet hinzugefügt hast, in deinem Konto <Out href="https://support.seatgeek.com/hc/en-us/articles/39583745885075-How-do-I-add-and-use-tickets-in-Google-Wallet-or-Apple-Wallet">vielleicht nicht mehr erscheint</Out>. Mach das Bildschirmfoto, bevor du Karten löschst.</li>
      <li><strong>Das Ticket ist grau oder wird als ungültig angezeigt.</strong> Bei einem Ticket von Ticketmaster bedeutet das, dass es übertragen, verkauft oder storniert wurde. Wenn du es jemandem geschickt hast, hat diese Person das gültige Ticket.</li>
    </ul>

    <h2>3. Die Bestätigungsmail als PDF sichern</h2>
    <p>In der E-Mail steht, was auf dem Ticket fehlt. Laut AXS enthält die Bestätigung alle Details zum Kauf, auch die Bestellnummer, die Plätze und die Gesamtsumme. Such in deinem Posteingang nach <code>AXS Strokes</code> und mach dann Folgendes:</p>
    <ol>
      <li>Öffne in Mail auf dem iPhone die Nachricht, tippe auf die Taste „Antworten“ und dann <Out href="https://support.apple.com/guide/iphone/print-emails-iph847a4e5a2/ios">auf „Drucken“</Out>. In der Gmail-App tippst du oben rechts in der E-Mail auf „Mehr“ (More) und dann auf „Drucken“ (Print).</li>
      <li>Halte die kleine Vorschau der E-Mail gedrückt und tippe dann auf die größere, die sich öffnet. Einen Drucker brauchst du nicht.</li>
      <li>Tippe auf „Teilen“ und dann auf „Bücher“. Dort wird die E-Mail als PDF gesichert.</li>
    </ol>
    <p>Apples Seite endet bei „Drucken“. Die letzten beiden Schritte stammen aus <Out href="https://www.adobe.com/acrobat/hub/how-to-convert-email-to-pdf.html">der Anleitung von Adobe</Out> für Mail. In deiner iOS-Version kann es etwas anders aussehen.</p>
    <p>Am Mac öffnest du die E-Mail und wählst „Ablage“, dann „Drucken“ und im PDF-Menü „<Out href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac">Als PDF sichern</Out>“. Dabei kannst du der Datei auch einen Namen geben. Schreib das Datum an den Anfang:</p>
    <p><code>2026-07-22 The Strokes, Red Rocks.pdf</code></p>
    <p>Wenn du die E-Mail nicht mehr hast, melde dich beim Anbieter an und mach ein Bildschirmfoto von der Bestellung. Wo die Anbieter alte Bestellungen zeigen, steht in der Anleitung <a href={asset(localHref("de", "guides/see-past-ticketmaster-orders/"))}>So siehst du deine früheren Bestellungen bei Ticketmaster, AXS, StubHub und SeatGeek</a>.</p>

    <h2>4. Ein gedrucktes Souvenirticket kaufen, wenn es eins gibt</h2>
    <p>Red Rocks bietet für manche Konzerte ein offizielles an, das du mit den Tickets bestellst. Das <Out href="https://www.redrocksonline.com/collector-tickets/">Collector Ticket</Out> (Sammlerticket) ist auf Ticketkarton gedruckt, mit dem Namen des Headliners und mit Datum und Uhrzeit der Veranstaltung. 2026 kostete es 10 Dollar extra pro Ticket.</p>
    <ol>
      <li>Kauf dein Ticket über den Veranstaltungskalender von Red Rocks. Er leitet dich zu AXS weiter.</li>
      <li>Wähle als Versandart „AXS Mobile ID + Collector Ticket“.</li>
      <li>Hinein kommst du mit der AXS Mobile ID. Das gedruckte Ticket wird nach der Veranstaltung per Post verschickt. Das kann bis zu fünf Wochen dauern.</li>
    </ol>
    <p>Du wählst es beim Bezahlen aus, und für jede Veranstaltung gibt es nur eine begrenzte Zahl. Eine Möglichkeit, es später dazuzubestellen, nennt die Seite nicht. Auf der Seite von Red Rocks zu The Strokes steht nichts von einem Collector Ticket, also verlass dich bei diesem Konzert nicht darauf.</p>
    <p>Anderswo kommt es auf die Veranstaltung an:</p>
    <ul>
      <li><strong>Ticketmaster UK</strong> verkauft für manche Veranstaltungen ein <Out href="https://help.ticketmaster.co.uk/hc/en-us/articles/360006346373-What-is-a-Collector-Ticket">Collector Ticket</Out>. Das ist eine Karte an einem Umhängeband mit eigenem Design, und du kommst damit auch hinein. Alle in der Bestellung müssen eins nehmen, und ein verlorenes wird nicht ersetzt.</li>
      <li><strong>Ticketmaster US, StubHub und SeatGeek.</strong> Auf ihren Hilfeseiten haben wir im Dezember 2026 kein allgemeines Souvenirticket für Konzerte gefunden. Sieh dir beim Bezahlen die Versandarten an, und auch die Website des Veranstaltungsorts.</li>
    </ul>

    <h2>5. Alles von dem Abend zusammen aufbewahren</h2>
    <p>Bei The Strokes hast du am Ende ein Foto vom Ticket und ein PDF der E-Mail. Leg beides in einen Ordner oder druck das Bild aus. Wenn du ein Souvenirticket von einem anderen Konzert hast, bewahr es beim Bild von diesem Konzert auf. Schreib dazu, mit wem du dort warst, denn das steht auf nichts davon.</p>
    <p>In Shows kannst du ein Konzert mit dem Bildschirmfoto eines Tickets anfangen. Datum, Veranstaltungsort, deine Fotos und deine Notizen sind dann an einem Ort. Um die Bilder von dem Abend geht es in der Anleitung <a href={asset(localHref("de", "guides/find-concert-photos-on-iphone/"))}>So findest du deine Konzertfotos und -videos auf dem iPhone</a>.</p>
  </TranslatedGuide>;
}
