import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("de", "see-past-ticketmaster-orders");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="de" slug="see-past-ticketmaster-orders" lead="Melde dich mit der E-Mail-Adresse an, mit der du das Ticket gekauft hast. Öffne dann bei Ticketmaster „My Tickets“ (Meine Tickets), bei AXS „Orders“ (Bestellungen), bei StubHub unter „Orders“ den Tab „Past“ (Vergangene) oder bei SeatGeek den Tab „History“ (Verlauf). Das Beispiel ist Olivia Rodrigo am Dienstag, dem 19. März 2024, im United Center in Chicago.">
    <p>Angenommen, du weißt, dass du dort warst, aber nicht mehr, wer dir das Ticket verkauft hat. Der Vorverkauf für die Tour begann im September 2023 <Out href="https://www.nbcchicago.com/news/local/olivia-rodrigo-chicago-united-center-2024-guts-world-tour-dates/3227288/">über Ticketmaster</Out>, also fang dort an. Wenn du ein Ticket aus dem Weiterverkauf gekauft hast, liegt die Bestellung auf der Website, auf der du bezahlt hast.</p>
    <p>Die Schritte unten stammen von den US-Hilfeseiten der Anbieter, geprüft im Dezember 2026.</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Anbieter</th><th>Wo du nachsiehst</th><th>Wie weit es laut Hilfeseiten zurückreicht</th></tr></thead>
      <tbody>
        <tr><th>Ticketmaster</th><td>My Tickets</td><td>Keine Angabe. Belege gibt es nur bis 90 Tage nach der Veranstaltung.</td></tr>
        <tr><th>AXS</th><td>Orders, auf AXS.com</td><td>Keine Grenze genannt</td></tr>
        <tr><th>StubHub</th><td>Orders, dann Past</td><td>12 Monate</td></tr>
        <tr><th>SeatGeek</th><td>History</td><td>Keine Angabe</td></tr>
      </tbody>
    </table></div>

    <h2>1. Ticketmaster</h2>
    <ol>
      <li>Melde dich auf ticketmaster.com oder in der App an.</li>
      <li>Wähle „<Out href="https://help.ticketmaster.com/hc/en-us/articles/9787464969873-Where-can-I-view-my-ticket-purchases">My Tickets</Out>“. Die Hilfeseite beschreibt von dort aus „Upcoming Events“ (Bevorstehende Veranstaltungen) und sagt nicht, wo vergangene stehen.</li>
      <li>Such den 19. März 2024 und öffne die Bestellung. Olivia Rodrigo spielte auch am 20. März im United Center, also prüf das Datum, bevor du es aufschreibst.</li>
      <li>Mach ein Bildschirmfoto von der Bestellung. Darauf steht alles, was du brauchst. Den <Out href="https://help.ticketmaster.com/hc/en-us/articles/9757577622417-How-do-I-find-my-receipt-or-order-confirmation-number">Beleg</Out> gibt es bei einem so alten Konzert nicht mehr.</li>
    </ol>
    <p>Bei einem Konzert, das noch nicht lange her ist, bekommst du den Beleg noch. Öffne auf der Website die Bestellung und klick unter „Your Order“ (Deine Bestellung) auf „View Order Receipt“ (Beleg ansehen). In der App werden keine Belege angezeigt.</p>
    <p>Wenn als Summe 0 $ angezeigt wird, wurde dir das Ticket übertragen. Ticketmaster zeigt keinen Preis an, weil du es nicht dort gekauft hast. Wenn du bei einem Wiederverkäufer bezahlt hast, gibt es dort eine zweite Bestellung. Zähl beide als ein Konzert.</p>

    <h2>2. AXS</h2>
    <p>Dieses Konzert wurde nicht über AXS verkauft. Ein leeres AXS-Konto sagt also nichts über den 19. März. Bei einem Veranstaltungsort, der über AXS verkauft, gehst du so vor:</p>
    <ol>
      <li>Melde dich auf AXS.com an und klick auf „<Out href="https://support.axs.com/hc/en-us/articles/10199625597596-Where-can-I-find-my-order-details">Orders</Out>“. Dort stehen die Details zu deinen Ticketkäufen.</li>
      <li>Tippe in der App unten auf das Ticketsymbol, um „My Events“ (Meine Veranstaltungen) zu öffnen. Laut AXS ist das der Ort für bevorstehende Veranstaltungen. Nimm für alte also die Website.</li>
      <li>Wenn dort nichts steht, öffne eine alte Bestätigungsmail von AXS. Manche Veranstaltungsorte und Teams haben <Out href="https://support.axs.com/hc/en-us/articles/200747645-What-is-an-AXS-account">eigene AXS-Konten</Out>. Die Adresse für die Anmeldung steht in dieser E-Mail.</li>
    </ol>

    <h2>3. StubHub</h2>
    <ol>
      <li>Melde dich an und öffne „Orders“.</li>
      <li>Wähle den Tab „<Out href="https://support.stubhub.com/articles/61000276797-finding-past-stubhub-orders">Past</Out>“. In der App findest du ihn über das zweite Ausklappmenü.</li>
    </ol>
    <p>Laut StubHub reicht das 12 Monate zurück. Eine Bestellung vom März 2024 ist dafür zu alt. Such im Beispiel deshalb in deinen E-Mails nach <code>StubHub Olivia Rodrigo</code>.</p>
    <p>Es gibt noch zwei Gründe, warum eine Bestellung bei StubHub nicht auftaucht:</p>
    <ul>
      <li><strong>Du hast als Gast bestellt.</strong> Gastbestellungen erscheinen nicht in einem registrierten Konto, auch wenn die E-Mail-Adresse dieselbe ist. Auf der englischen Hilfeseite schreibt StubHub, die Ansicht früherer Bestellungen sei „für Gäste nicht verfügbar“. Um eine Gastbestellung zu finden, melde dich ab, wähle „Sign In“ (Anmelden; in der App „Profile“, Profil) und dann „<Out href="https://support.stubhub.com/articles/61000276840-log-in-as-a-guest-with-your-access-code">Guest purchase? Find your order</Out>“ (Als Gast gekauft? Bestellung suchen). Du brauchst deine E-Mail-Adresse, deine Telefonnummer und den 6-stelligen Zugangscode aus der Bestätigungsmail. StubHub sagt nicht, wie lange eine Gastbestellung dort bleibt.</li>
      <li><strong>Du hast „Mit Apple anmelden“ benutzt.</strong> Website und App haben früher für dieselbe Person getrennte Konten angelegt. Wenn du dich jetzt mit Apple anmeldest, öffnet sich das Konto aus der App. Um an das Konto von der Website zu kommen, such eine alte Bestellmail und kopiere die Adresse, an die sie ging. Sie endet auf <code>@privaterelay.appleid.com</code>. <Out href="https://support.stubhub.com/articles/61000310244-can-t-find-your-tickets-using-sign-in-with-apple">Melde dich mit dieser Adresse an</Out>.</li>
    </ul>

    <h2>4. SeatGeek</h2>
    <ol>
      <li>Melde dich bei deinem SeatGeek-Konto an.</li>
      <li>Öffne den Tab „<Out href="https://support.seatgeek.com/hc/en-us/articles/360020367634-How-do-I-get-a-copy-of-my-receipt">History</Out>“. Dort stehen deine früheren Käufe.</li>
      <li>Wenn die Bestellung fehlt, such in deinen E-Mails nach <code>transactions@seatgeek.com</code>. Bei SeatGeek gilt die Bestätigungsmail als Beleg.</li>
    </ol>
    <p>Bestellung und Ticket können an verschiedenen Stellen liegen. Wenn das Ticket per <Out href="https://support.seatgeek.com/hc/en-us/articles/360018039394-What-is-mobile-transfer-ticket-delivery">„mobile transfer“</Out> (Übertragung aufs Handy) kommt, bleibt die Bestellung bei SeatGeek. Das Ticket geht an Ticketmaster, AXS oder den Anbieter, mit dem der Veranstaltungsort arbeitet.</p>

    <h2>5. Wenn die Bestellung fehlt</h2>
    <p>Geh diese Punkte der Reihe nach durch:</p>
    <ol>
      <li><strong>Probier deine anderen E-Mail-Adressen.</strong> Such in jedem Postfach nach dem Namen der Künstler:in. Wenn du eine Bestätigung findest, sieh nach, an welche Adresse sie ging, und melde dich damit an. In den E-Mails von Ticketmaster gibt es die Taste „View Your Tickets“ (Deine Tickets ansehen), die <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">zum richtigen Konto führt</Out>. Melde dich vorher ab.</li>
      <li><strong>Prüf, ob du dich bei der Adresse vertippt hast.</strong> Wenn du bei SeatGeek die E-Mail-Adresse deines Kontos änderst, <Out href="https://support.seatgeek.com/hc/en-us/articles/4410337073555-How-do-I-update-my-SeatGeek-account-email">ziehen frühere Bestellungen nicht mit um</Out>. Wenn du dich bei Ticketmaster vertippt hast, sollst du die Adresse laut <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">Hilfeseite</Out> auf der Desktop-Website unter „Profile Details“ (Profildetails) korrigieren.</li>
      <li><strong>Such nach einer Übertragung.</strong> Wenn dir jemand das Ticket geschickt hat, steht die Bestellung im Konto dieser Person. In deinem Konto ist das Ticket, wenn du es angenommen hast. Such in deinen E-Mails nach <code>transfer</code> und dem Namen der Künstler:in.</li>
      <li><strong>Frag, wer es gekauft hat.</strong> Wenn die andere Person alle Tickets auf ihrem Handy behalten hat, hast du nirgends eine Bestellung. Bitte sie, ihre zu öffnen und dir ein Bildschirmfoto zu schicken.</li>
      <li><strong>Sieh auf deinem Konto- oder Kreditkartenauszug nach.</strong> Im Beispiel suchst du von September 2023 bis März 2024. Die Abbuchung zeigt dir den Namen des Anbieters und den Tag, an dem du bezahlt hast. Eine vorgemerkte Abbuchung, die später verschwunden ist, kann ein Kauf sein, der nicht zustande kam.</li>
      <li><strong>Überleg, wo das Konzert war.</strong> Bei Konzerten außerhalb der USA und Kanadas verweist Ticketmaster auf <Out href="https://help.ticketmaster.com/hc/en-us/articles/9750859910673-How-do-I-find-help-with-international-events-and-orders">die Website des jeweiligen Landes</Out>.</li>
      <li><strong>Schreib dem Anbieter.</strong> Nenne das Datum, den Veranstaltungsort, die E-Mail-Adresse, die du wahrscheinlich benutzt hast, und die Abbuchung von deinem Auszug.</li>
    </ol>
    <p>Wenn alle Konten leer sind, findest du den Abend vielleicht noch in deinen Fotos und im Kalender. Wie du dort suchst, steht in der Anleitung <a href={asset(localHref("de", "guides/find-your-past-concerts/"))}>So findest du heraus, auf welchen Konzerten du warst</a>.</p>

    <h2>6. Aufschreiben, was du gefunden hast</h2>
    <p>Kopiere das Konzert aus dem Konto, solange du es offen hast:</p>
    <p><code>Olivia Rodrigo, 2024-03-19, United Center, Chicago</code></p>
    <p>Schreib Block, Reihe und Platz dazu, wenn du sie behalten willst. Eine Bestellung zeigt nur, dass ein Ticket gekauft wurde. Lass also weg, was du verkauft oder verpasst hast.</p>
    <p>In Shows kannst du eine Liste mit solchen Zeilen unter „Einstellungen“, „Konzerte importieren“, „Notizen“ einfügen oder ein einzelnes Konzert mit dem Bildschirmfoto eines Tickets anfangen. Das Format steht in der Anleitung <a href={asset(localHref("de", "guides/import-a-concert-list/"))}>So überträgst du eine Konzertliste aus Notizen oder einer Tabelle in eine Konzert-App</a>.</p>
  </TranslatedGuide>;
}
