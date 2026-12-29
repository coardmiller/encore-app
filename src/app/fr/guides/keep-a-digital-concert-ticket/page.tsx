import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "keep-a-digital-concert-ticket");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="keep-a-digital-concert-ticket" lead="Faites une capture d’écran du billet avant de partir au concert, enregistrez l’e-mail de confirmation en PDF et vérifiez si le lieu vend un billet souvenir imprimé. L’exemple est The Strokes au Red Rocks Amphitheatre à Morrison, dans le Colorado, le mercredi 22 juillet 2026, un concert vendu par AXS.">
    <p>Faites la première étape avant le concert si vous le pouvez. Les pages d’aide de Ticketmaster, AXS et SeatGeek ne disent pas combien de temps un billet reste affiché une fois l’événement terminé.</p>

    <h2>1. Gardez une image du billet</h2>
    <p>Ouvrez le billet le jour même, avec l’artiste, la date et la place visibles. Sur un iPhone, appuyez en même temps sur le bouton latéral et sur le bouton d’augmentation du volume, puis relâchez. Pour recadrer, touchez la vignette et faites glisser les poignées. Si la capture remplit l’écran, balayez vers le haut, ou touchez le bouton Sélectionnée (Selected) et choisissez une option, pour l’enregistrer dans Photos.</p>
    <p>Ce que vous pouvez capturer dépend du vendeur :</p>
    <ul>
      <li><strong>AXS.</strong> Le billet pour The Strokes est un AXS Mobile ID, un code QR dans l’app AXS qui change sans cesse. AXS indique que <Out href="https://support.axs.com/hc/en-us/articles/201086794-Do-I-need-the-AXS-App-to-use-my-AXS-Mobile-ID">les captures d’écran ne sont pas possibles</Out> pour ces billets. Photographiez l’écran avec le téléphone d’un ami, ou faites une capture d’écran des détails de la commande sur AXS.com, sous « Orders » (commandes).</li>
      <li><strong>Ticketmaster.</strong> Le code-barres n’apparaît parfois que <Out href="https://help.ticketmaster.com/hc/en-us/articles/9612898725905-How-do-I-find-my-ticket-barcode">trois à sept jours avant</Out> l’événement. S’il est traversé par une ligne en mouvement, il <Out href="https://help.ticketmaster.com/hc/en-us/articles/26584309038353-Why-do-my-tickets-have-a-moving-barcode">change toutes les 15 secondes</Out>, et une capture d’écran ne vous permettra pas d’entrer. Elle reste une image de votre billet, et vous pouvez la prendre à n’importe quel moment.</li>
      <li><strong>SeatGeek et StubHub.</strong> Si le billet a été envoyé par transfert mobile, ouvrez-le dans l’app où il a été envoyé, comme Ticketmaster ou AXS. SeatGeek indique que les lieux débloquent souvent ces billets 24 à 48 heures avant l’événement.</li>
      <li><strong>Un billet PDF.</strong> Gardez le fichier. Sur StubHub, allez dans « Orders » et sélectionnez <Out href="https://support.stubhub.com/articles/61000276809-access-and-download-etickets">Get tickets</Out> (obtenir les billets). Sur le site web de Ticketmaster, un bouton « Print » (imprimer) apparaît pour les billets à imprimer chez soi.</li>
    </ul>
    <p>Ne publiez pas l’image avant le concert. Un billet PDF n’est accepté que pour la première personne qui le fait scanner. Si vous partagez l’image, recadrez-la pour retirer le code-barres et le numéro de commande.</p>

    <h2>2. Retrouvez-le ensuite dans l’app Cartes</h2>
    <p>Red Rocks indique que ses billets arrivent dans l’app Red Rocks ou AXS, donc le billet pour The Strokes n’a peut-être jamais été dans l’app Cartes d’Apple. Pour un billet que vous y avez ajouté, venant de Ticketmaster par exemple, regardez dans la liste des cartes expirées. Cartes y place certains billets d’événements <Out href="https://support.apple.com/en-us/102544">après leur expiration</Out>, et ils n’apparaissent alors plus dans la présentation principale.</p>
    <ol>
      <li>Ouvrez Cartes, touchez le bouton Plus, puis Expirées.</li>
      <li>Touchez le billet pour le voir et faites une capture d’écran.</li>
      <li>Touchez le bouton Afficher pour le remettre dans la présentation principale.</li>
    </ol>
    <p>Le bouton Supprimer se trouve sur le même écran. Il supprime le billet définitivement, y compris de l’app Cartes sur vos autres appareils.</p>
    <p>Pour que les billets ne soient plus masqués à l’avenir, ouvrez Réglages, allez dans Cartes et Apple Pay et désactivez Masquer les cartes expirées.</p>
    <p>Deux problèmes peuvent se présenter :</p>
    <ul>
      <li><strong>Le billet est dans Cartes et nulle part ailleurs.</strong> SeatGeek prévient qu’un billet ajouté à Cartes <Out href="https://support.seatgeek.com/hc/en-us/articles/39583745885075-How-do-I-add-and-use-tickets-in-Google-Wallet-or-Apple-Wallet">peut ne plus apparaître</Out> dans votre compte. Faites la capture d’écran avant de supprimer quoi que ce soit.</li>
      <li><strong>Le billet est gris ou indiqué comme non valide.</strong> Pour un billet Ticketmaster, cela signifie qu’il a été transféré, revendu ou annulé. Si vous l’avez envoyé à un ami, c’est lui qui a le billet valide.</li>
    </ul>

    <h2>3. Enregistrez l’e-mail de confirmation en PDF</h2>
    <p>L’e-mail contient ce que l’écran du billet ne montre pas. AXS indique que sa confirmation comporte tous les détails de l’achat, dont le numéro de commande, les places et le total. Cherchez <code>AXS Strokes</code> dans votre boîte de réception, puis :</p>
    <ol>
      <li>Dans Mail sur l’iPhone, ouvrez le message, touchez le bouton Répondre, puis <Out href="https://support.apple.com/guide/iphone/print-emails-iph847a4e5a2/ios">touchez Imprimer</Out>. Dans l’app Gmail, touchez Plus en haut à droite de l’e-mail, puis Imprimer.</li>
      <li>Maintenez le doigt sur le petit aperçu de l’e-mail, puis touchez l’aperçu plus grand qui s’ouvre. Vous n’avez pas besoin d’imprimante.</li>
      <li>Touchez Partager, puis Livres. L’e-mail y est enregistré en PDF.</li>
    </ol>
    <p>La page d’Apple s’arrête à Imprimer. Les deux dernières étapes viennent des <Out href="https://www.adobe.com/acrobat/hub/how-to-convert-email-to-pdf.html">instructions d’Adobe</Out> pour Mail, et les écrans peuvent être un peu différents sur votre version d’iOS.</p>
    <p>Sur un Mac, ouvrez l’e-mail, choisissez Fichier, puis Imprimer, puis <Out href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac">Enregistrer au format PDF</Out> dans le menu PDF. Vous pouvez aussi nommer le fichier à ce moment-là. Commencez par la date :</p>
    <p><code>2026-07-22 The Strokes, Red Rocks.pdf</code></p>
    <p>Si vous n’avez plus l’e-mail, connectez-vous chez le vendeur et faites une capture d’écran de la commande. Pour savoir où chacun garde les anciennes commandes, voyez le guide « <a href={asset(localHref("fr", "guides/see-past-ticketmaster-orders/"))}>Comment voir vos anciennes commandes sur Ticketmaster, AXS, StubHub et SeatGeek</a> ».</p>

    <h2>4. Achetez un billet souvenir imprimé, s’il y en a un</h2>
    <p>Red Rocks en propose un officiel pour certains concerts, à commander avec les billets. Le <Out href="https://www.redrocksonline.com/collector-tickets/">Collector Ticket</Out> (billet de collection) est imprimé sur du papier de billetterie, avec le nom de la tête d’affiche ainsi que la date et l’heure de l’événement. En 2026, il coûtait 10 $ de plus par billet.</p>
    <ol>
      <li>Achetez votre billet depuis le calendrier des événements de Red Rocks, qui vous renvoie vers AXS.</li>
      <li>Comme mode de livraison, sélectionnez « AXS Mobile ID + Collector Ticket ».</li>
      <li>Utilisez l’AXS Mobile ID pour entrer. Le billet imprimé est envoyé par la poste après l’événement et peut mettre jusqu’à cinq semaines à arriver.</li>
    </ol>
    <p>Ce choix se fait au moment du paiement, et le nombre de billets est limité pour chaque événement. La page ne propose aucun moyen d’en ajouter un plus tard. La page de Red Rocks pour The Strokes ne mentionne pas de Collector Ticket, donc n’y comptez pas pour ce concert.</p>
    <p>Ailleurs, cela dépend de l’événement :</p>
    <ul>
      <li><strong>Ticketmaster UK</strong> (Royaume-Uni) vend un <Out href="https://help.ticketmaster.co.uk/hc/en-us/articles/360006346373-What-is-a-Collector-Ticket">Collector Ticket</Out> pour certains événements. C’est une carte sur un tour de cou, avec un visuel qui lui est propre, et c’est aussi le billet qui permet d’entrer. Toutes les personnes de la commande doivent en avoir un, et un billet perdu n’est pas remplacé.</li>
      <li><strong>Ticketmaster US, StubHub et SeatGeek.</strong> Nous n’avons trouvé aucun billet souvenir proposé pour les concerts en général dans leurs pages d’aide en décembre 2026. Regardez les options de livraison au moment de payer, ainsi que le site du lieu.</li>
    </ul>

    <h2>5. Gardez-le avec le reste de la soirée</h2>
    <p>Pour The Strokes, vous auriez à la fin une photo du billet et un PDF de l’e-mail. Mettez-les dans un même dossier, ou imprimez l’image. Si vous avez le billet souvenir d’un autre concert, gardez-le avec l’image de ce concert-là. Notez aussi avec qui vous étiez, car rien de tout cela ne vous le dira.</p>
    <p>Shows peut créer un concert à partir de la capture d’écran d’un billet. La date, le lieu, vos photos et vos notes sont ensuite gardés ensemble. Pour les photos que vous avez prises ce soir-là, voyez le guide « <a href={asset(localHref("fr", "guides/find-concert-photos-on-iphone/"))}>Comment retrouver vos photos et vidéos de concert sur iPhone</a> ».</p>
  </TranslatedGuide>;
}
