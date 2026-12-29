import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "see-past-ticketmaster-orders");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="see-past-ticketmaster-orders" lead="Connectez-vous avec l’adresse e-mail utilisée pour acheter le billet, puis ouvrez « My Tickets » (mes billets) sur Ticketmaster, « Orders » (commandes) sur AXS, l’onglet « Past » (passées) sous « Orders » sur StubHub, ou l’onglet « History » (historique) sur SeatGeek. L’exemple est Olivia Rodrigo au United Center de Chicago, le mardi 19 mars 2024.">
    <p>Imaginons que vous sachiez que vous y étiez, sans vous rappeler qui vous a vendu le billet. Les billets de la tournée ont d’abord été mis en vente <Out href="https://www.nbcchicago.com/news/local/olivia-rodrigo-chicago-united-center-2024-guts-world-tour-dates/3227288/">sur Ticketmaster</Out> en septembre 2023, donc commencez par là. Si vous avez acheté à quelqu’un qui revendait son billet, la commande est sur le site où vous avez payé.</p>
    <p>Les étapes ci-dessous viennent des pages d’aide américaines de chaque entreprise, consultées en décembre 2026.</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Vendeur</th><th>Où regarder</th><th>Jusqu’où cela remonte, selon ses pages d’aide</th></tr></thead>
      <tbody>
        <tr><th>Ticketmaster</th><td>My Tickets</td><td>Non précisé. Les reçus ne sont plus disponibles 90 jours après l’événement.</td></tr>
        <tr><th>AXS</th><td>Orders, sur AXS.com</td><td>Aucune limite indiquée</td></tr>
        <tr><th>StubHub</th><td>Orders, puis Past</td><td>12 mois</td></tr>
        <tr><th>SeatGeek</th><td>History</td><td>Non précisé</td></tr>
      </tbody>
    </table></div>

    <h2>1. Ticketmaster</h2>
    <ol>
      <li>Connectez-vous sur ticketmaster.com ou dans l’app.</li>
      <li>Sélectionnez <Out href="https://help.ticketmaster.com/hc/en-us/articles/9787464969873-Where-can-I-view-my-ticket-purchases">My Tickets</Out>. La page d’aide décrit la partie « Upcoming Events » (événements à venir) et ne dit pas où se trouvent les événements passés.</li>
      <li>Trouvez le 19 mars 2024 et ouvrez la commande. Olivia Rodrigo a aussi joué au United Center le 20 mars, donc vérifiez la date avant de la noter.</li>
      <li>Faites une capture d’écran de la commande. Elle contient les détails dont vous avez besoin, et le <Out href="https://help.ticketmaster.com/hc/en-us/articles/9757577622417-How-do-I-find-my-receipt-or-order-confirmation-number">reçu</Out> d’un concert aussi ancien n’est plus disponible.</li>
    </ol>
    <p>Pour un concert récent, vous pouvez encore obtenir le reçu. Sur le site web, ouvrez la commande et cliquez sur « View Order Receipt » (voir le reçu) sous « Your Order » (votre commande). L’app n’affiche pas les reçus.</p>
    <p>Si le total de la commande est de 0 $, le billet vous a été transféré. Ticketmaster n’affiche pas de prix parce que vous ne l’avez pas acheté chez lui. Si vous avez payé sur un site de revente, il y a une deuxième commande sur ce site. Comptez les deux comme un seul concert.</p>

    <h2>2. AXS</h2>
    <p>Ce concert n’a pas été vendu par AXS, donc un compte AXS vide ne vous apprend rien sur le 19 mars. Pour un lieu qui vend par AXS :</p>
    <ol>
      <li>Connectez-vous sur AXS.com et cliquez sur <Out href="https://support.axs.com/hc/en-us/articles/10199625597596-Where-can-I-find-my-order-details">Orders</Out>. Vous y verrez le détail de vos transactions de billets.</li>
      <li>Dans l’app, touchez l’icône de billet en bas pour ouvrir « My Events » (mes événements). AXS présente cette page comme celle des événements à venir, donc utilisez le site web pour les anciens.</li>
      <li>S’il n’y a rien, ouvrez un ancien e-mail de confirmation d’AXS. Certains lieux et certaines équipes ont <Out href="https://support.axs.com/hc/en-us/articles/200747645-What-is-an-AXS-account">leurs propres comptes AXS</Out>, et l’adresse pour s’y connecter se trouve dans cet e-mail.</li>
    </ol>

    <h2>3. StubHub</h2>
    <ol>
      <li>Connectez-vous et allez dans Orders.</li>
      <li>Sélectionnez l’onglet <Out href="https://support.stubhub.com/articles/61000276797-finding-past-stubhub-orders">Past</Out>. Dans l’app, touchez le deuxième menu déroulant pour le trouver.</li>
    </ol>
    <p>StubHub indique que cela couvre les 12 derniers mois. Une commande de mars 2024 est trop ancienne. Pour l’exemple, allez donc dans vos e-mails et cherchez <code>StubHub Olivia Rodrigo</code>.</p>
    <p>Une commande StubHub peut aussi être invisible pour deux autres raisons :</p>
    <ul>
      <li><strong>Vous avez acheté sans compte.</strong> Les commandes passées en tant qu’invité n’apparaissent pas dans un compte enregistré, même s’il utilise la même adresse e-mail. Dans son aide en anglais, StubHub précise que l’affichage des commandes passées n’est « pas disponible pour les utilisateurs invités ». Pour retrouver une telle commande, déconnectez-vous, choisissez « Sign In » (se connecter), ou « Profile » (profil) dans l’app, puis « <Out href="https://support.stubhub.com/articles/61000276840-log-in-as-a-guest-with-your-access-code">Guest purchase? Find your order</Out> » (achat en tant qu’invité, retrouver la commande). Il vous faut votre adresse e-mail, votre numéro de téléphone et le code d’accès à 6 chiffres de l’e-mail de confirmation. StubHub ne dit pas combien de temps une commande d’invité y reste.</li>
      <li><strong>Vous avez utilisé Se connecter avec Apple.</strong> Le site web et l’app créaient auparavant des comptes distincts pour la même personne. Se connecter avec Apple ouvre désormais le compte de l’app. Pour accéder à celui du site web, retrouvez un ancien e-mail de commande, copiez l’adresse à laquelle il a été envoyé, qui se termine par <code>@privaterelay.appleid.com</code>, et <Out href="https://support.stubhub.com/articles/61000310244-can-t-find-your-tickets-using-sign-in-with-apple">connectez-vous avec cette adresse</Out>.</li>
    </ul>

    <h2>4. SeatGeek</h2>
    <ol>
      <li>Connectez-vous à votre compte SeatGeek.</li>
      <li>Ouvrez l’onglet <Out href="https://support.seatgeek.com/hc/en-us/articles/360020367634-How-do-I-get-a-copy-of-my-receipt">History</Out>, qui contient vos transactions passées.</li>
      <li>Si la commande n’y est pas, cherchez <code>transactions@seatgeek.com</code> dans vos e-mails. Pour SeatGeek, l’e-mail de confirmation sert de reçu.</li>
    </ol>
    <p>La commande et le billet peuvent se trouver à des endroits différents. Quand un vendeur livre par <Out href="https://support.seatgeek.com/hc/en-us/articles/360018039394-What-is-mobile-transfer-ticket-delivery">transfert mobile</Out>, SeatGeek garde la commande et le billet va chez Ticketmaster, AXS ou l’entreprise utilisée par le lieu.</p>

    <h2>5. Quand la commande est introuvable</h2>
    <p>Suivez ces étapes dans l’ordre :</p>
    <ol>
      <li><strong>Essayez vos autres adresses e-mail.</strong> Cherchez le nom de l’artiste dans chaque boîte de réception. Quand vous trouvez une confirmation, regardez à quelle adresse elle a été envoyée et connectez-vous avec celle-ci. Les e-mails de Ticketmaster ont un bouton « View Your Tickets » (voir vos billets) qui <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">mène au bon compte</Out>. Déconnectez-vous d’abord.</li>
      <li><strong>Vérifiez si l’adresse a été mal saisie.</strong> Sur SeatGeek, changer l’adresse e-mail du compte <Out href="https://support.seatgeek.com/hc/en-us/articles/4410337073555-How-do-I-update-my-SeatGeek-account-email">ne déplace pas les anciennes commandes</Out>. Si vous avez mal saisi votre adresse sur Ticketmaster, sa <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">page d’aide</Out> indique de la corriger sous « Profile Details » (détails du profil) sur la version pour ordinateur du site.</li>
      <li><strong>Cherchez un transfert.</strong> Si un ami vous a envoyé le billet, la commande est dans son compte. Le vôtre contient le billet si vous l’avez accepté. Cherchez <code>transfer</code> avec le nom de l’artiste dans vos e-mails.</li>
      <li><strong>Demandez à la personne qui a acheté les billets.</strong> Si votre ami a gardé tous les billets sur son téléphone, vous n’avez de commande nulle part. Demandez-lui d’ouvrir la sienne et de vous envoyer une capture d’écran.</li>
      <li><strong>Vérifiez votre relevé bancaire ou de carte.</strong> Pour l’exemple, regardez de septembre 2023 à mars 2024. Le débit vous donne le nom du vendeur et le jour du paiement. Un débit en attente qui a ensuite disparu peut être un achat qui n’a jamais abouti.</li>
      <li><strong>Pensez au pays du concert.</strong> Pour un concert en dehors des États-Unis et du Canada, Ticketmaster vous renvoie vers <Out href="https://help.ticketmaster.com/hc/en-us/articles/9750859910673-How-do-I-find-help-with-international-events-and-orders">le site du pays concerné</Out>.</li>
      <li><strong>Contactez le vendeur.</strong> Donnez-lui la date, le lieu, l’adresse e-mail que vous pensez avoir utilisée et le débit qui figure sur votre relevé.</li>
    </ol>
    <p>Si tous les comptes sont vides, vos photos et votre calendrier ont peut-être gardé une trace de la soirée. Cette recherche est expliquée dans le guide « <a href={asset(localHref("fr", "guides/find-your-past-concerts/"))}>Comment savoir à quels concerts vous êtes allé</a> ».</p>

    <h2>6. Notez ce que vous avez trouvé</h2>
    <p>Copiez le concert pendant que le compte est ouvert :</p>
    <p><code>Olivia Rodrigo, 2024-03-19, United Center, Chicago</code></p>
    <p>Ajoutez la section, le rang et la place si vous voulez les garder. Une commande montre qu’un billet a été acheté, donc laissez de côté les concerts dont vous avez revendu le billet ou que vous avez manqués.</p>
    <p>Dans Shows, vous pouvez coller une liste de lignes comme celle-ci dans Réglages, Importer des concerts, Notes, ou créer un concert à partir de la capture d’écran d’un billet. Le format est expliqué dans le guide « <a href={asset(localHref("fr", "guides/import-a-concert-list/"))}>Comment transférer une liste de concerts de Notes ou d’une feuille de calcul vers une app de concerts</a> ».</p>
  </TranslatedGuide>;
}
