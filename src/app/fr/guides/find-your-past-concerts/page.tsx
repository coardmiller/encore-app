import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "find-your-past-concerts");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="find-your-past-concerts" lead="Cherchez d’abord les commandes de billets dans vos e-mails, puis parcourez vos photos pour retrouver les concerts payés par quelqu’un d’autre. L’exemple suit un seul concert, Billie Eilish au Madison Square Garden le 17 octobre 2024, dans chaque endroit où il pourrait apparaître. Le fan est inventé ; le concert et les dates sont réels.">
    <p>Ouvrez une note et ajoutez une ligne pour chaque chose que vous trouvez : l’artiste, le lieu, la date et l’endroit où vous l’avez trouvée. Laissez des blancs pour l’instant.</p>

    <h2>1. Cherchez dans vos e-mails</h2>
    <p>Dans Gmail, commencez par un vendeur et une année :</p>
    <p><code>from:ticketmaster after:2024/01/01 before:2025/01/01 <span style={{ whiteSpace: "nowrap" }}>-category:promotions</span></code></p>
    <p>La dernière partie exclut ce que Gmail a classé dans Promotions, où arrivent généralement les e-mails publicitaires. Pour l’exemple, cherchez une commande datant de mai 2024 environ. La vente générale des concerts au Madison Square Garden a ouvert le 3 mai, plus de cinq mois avant le concert. Ouvrez l’e-mail et copiez la date du concert qui s’y trouve.</p>
    <p>Changez l’année et recommencez. Lancez ensuite ces recherches :</p>
    <ul>
      <li><code>from:axs</code> : les commandes AXS. AXS indique que ses billets électroniques sont envoyés depuis l’adresse <code>guestservices@boxoffice.axs.com</code>.</li>
      <li><code>from:ticketmaster transfer</code> : les billets qu’un ami vous a envoyés. C’est lui qui a reçu l’e-mail de commande. Un transfert peut aussi arriver par SMS ou sur WhatsApp, donc regardez aussi vos messages.</li>
      <li><code>&quot;Madison Square Garden&quot;</code> : un lieu où vous allez souvent. Vous retrouverez ainsi des vendeurs que vous aviez oubliés et des e-mails d’amis qui organisaient la soirée.</li>
      <li><code>in:anywhere from:ticketmaster</code> : tous les e-mails de Ticketmaster, y compris dans Spam et Corbeille. Sinon, Gmail ne cherche dans aucun des deux.</li>
    </ul>
    <p>Si la recherche ne donne rien pour une année dont vous vous souvenez bien, retirez <code>-category:promotions</code> et réessayez, au cas où Gmail y aurait classé la commande. Essayez ensuite <code>from:</code> avec les autres vendeurs que vous avez utilisés, comme SeatGeek, StubHub ou la billetterie du lieu.</p>
    <p>Dans l’app Mail d’Apple sur iPhone, touchez le champ de recherche et tapez <code>Ticketmaster order</code>. Choisissez Toutes les boîtes au-dessus des résultats, puis utilisez les options Avant et Après pour avancer une année à la fois. Apple n’indique pas que les codes Gmail ci-dessus fonctionnent dans Mail, donc tapez ici des mots ordinaires.</p>
    <p>Recommencez avec chaque adresse que vous avez utilisée pour acheter des billets, y compris une ancienne adresse d’études ou de travail si vous y avez encore accès.</p>

    <h2>2. Vérifiez vos comptes de billetterie</h2>
    <p>Une commande dont vous avez supprimé l’e-mail peut encore figurer dans votre compte. Les pages d’aide de Ticketmaster et d’AXS n’indiquent pas jusqu’où remonte la liste.</p>
    <ul>
      <li><strong>Ticketmaster.</strong> Connectez-vous et sélectionnez « My Tickets » (mes billets). Relevez l’artiste, le lieu et la date dans la commande elle-même, car les reçus ne sont plus disponibles une fois que l’événement date de plus de 90 jours.</li>
      <li><strong>AXS.</strong> Connectez-vous sur AXS.com et cliquez sur « Your Tickets » (vos billets), ou touchez l’icône de billet en bas de l’app. Pour les anciennes commandes, connectez-vous sur AXS.com et cliquez sur « Orders » (commandes), où sont répertoriées vos transactions de billets. Certains lieux ont leur propre page de compte AXS, et le lien se trouve dans l’e-mail de confirmation.</li>
      <li><strong>Live Nation.</strong> Pour les billets déjà achetés, sa <Out href="https://help.livenation.com/hc/en-us/articles/36339509492369">page d’aide</Out> vous renvoie vers l’entreprise qui les a vendus. Cherchez là-bas.</li>
    </ul>
    <p>Un compte n’affiche que les commandes passées avec l’adresse e-mail utilisée pour s’y connecter. Un billet qu’un ami vous a transféré et que vous avez accepté est aussi dans votre compte, et Ticketmaster peut afficher un prix de 0 $. Si votre ami a gardé les deux billets sur son téléphone, votre compte n’a aucune trace de la soirée. Pour StubHub et SeatGeek, les achats sans compte et les commandes introuvables, voyez le guide « <a href={asset(localHref("fr", "guides/see-past-ticketmaster-orders/"))}>Comment voir vos anciennes commandes sur Ticketmaster, AXS, StubHub et SeatGeek</a> ».</p>

    <h2>3. Parcourez vos photos</h2>
    <p>Dans Photos sur l’iPhone, touchez le bouton Rechercher et tapez <code>concert</code>. Touchez le bouton Trier et filtrer, puis Capture, pour que les résultats suivent l’ordre des prises de vue. Faites défiler et arrêtez-vous à chaque nouvelle scène. Pour vérifier un mois précis, essayez avec la ville : <code>New York octobre 2024</code>. Si cela ne donne rien, cherchez le mois seul.</p>
    <p>Utilisez ensuite le plan, plus rapide pour un lieu où vous êtes allé de nombreuses fois :</p>
    <ol>
      <li>Touchez Photothèque, touchez le bouton Trier et filtrer, puis Afficher sur le plan.</li>
      <li>Écartez deux doigts pour zoomer sur le lieu. Pour l’exemple, c’est le Madison Square Garden, au-dessus de Penn Station à Manhattan.</li>
      <li>Touchez la vignette placée sur le bâtiment pour voir tout ce que vous y avez pris, quelle que soit l’année.</li>
      <li>Ouvrez une photo de chaque soirée et balayez vers le haut pour voir la date.</li>
    </ol>
    <p>Dans une grande salle, attendez-vous à trouver aussi du basket et du hockey dans les résultats. Les photos enregistrées sans lieu n’apparaissent pas du tout sur le plan. Pour les retrouver, voyez le guide « <a href={asset(localHref("fr", "guides/find-concert-photos-on-iphone/"))}>Comment retrouver vos photos et vidéos de concert sur iPhone</a> ».</p>

    <h2>4. Essayez votre calendrier et vos relevés bancaires</h2>
    <p>Dans l’app Calendrier de l’iPhone, touchez le bouton Rechercher et tapez un lieu ou le mot <code>billets</code>. La recherche porte sur les titres, les lieux, les notes et les personnes invitées.</p>
    <p>Si vous utilisez Gmail, cherchez aussi dans Google Agenda. Il peut ajouter un événement à l’arrivée d’une confirmation de billet, avec un lien vers l’e-mail. Cette fonction est désactivée par défaut au Royaume-Uni, dans l’Espace économique européen, en Suisse et au Japon.</p>
    <p>Gardez les relevés bancaires pour la fin. Cherchez <code>Ticketmaster</code> ou <code>AXS</code> sur le site de votre banque. Le libellé varie d’un relevé à l’autre, et un débit vous donne le jour du paiement sans nommer l’artiste. Servez-vous de ce jour pour retourner dans vos e-mails. Pour un débit du 3 mai 2024, cherchez dans Gmail tout ce qui l’entoure :</p>
    <p><code>after:2024/05/01 before:2024/05/06 tickets</code></p>

    <h2>5. Faites-en une liste datée</h2>
    <p>Vous avez maintenant plusieurs lignes pour la même soirée. Pour l’exemple :</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Trouvé dans</th><th>Ce que cela indique</th><th>Ce qu’il faut en retenir</th></tr></thead>
      <tbody>
        <tr><th>E-mail de commande</th><td>Envoyé le 3 mai 2024, pour le 17 octobre</td><td>L’artiste, le lieu et la date du concert</td></tr>
        <tr><th>Photos</th><td>41 photos, le 17 octobre, de 20 h 15 à 22 h 40</td><td>Vous y étiez</td></tr>
        <tr><th>Relevé bancaire</th><td>Un débit en mai</td><td>Rien de plus, puisque vous avez l’e-mail</td></tr>
      </tbody>
    </table></div>
    <p>Réunissez-les en une seule ligne, avec la date commençant par l’année pour que la liste se trie correctement :</p>
    <p><code>Billie Eilish, 2024-10-17, Madison Square Garden, New York</code></p>
    <p>Occupez-vous ensuite des lignes qui ne concordent pas :</p>
    <ul>
      <li><strong>Un billet, mais aucune photo.</strong> Vous l’avez peut-être revendu, vous étiez peut-être malade ou vous avez été remboursé. Cherchez le nom de l’artiste dans vos e-mails et regardez ce qui est arrivé après la commande.</li>
      <li><strong>Des photos et aucun billet.</strong> Quelqu’un d’autre l’a acheté. Demandez-lui de chercher la commande dans ses e-mails.</li>
      <li><strong>Plusieurs soirs de suite.</strong> Billie Eilish a joué au Madison Square Garden les 16, 17 et 18 octobre. Comparez la date avec le billet. Une photo prise après minuit porte la date du lendemain et peut vous orienter vers le mauvais soir.</li>
      <li><strong>Un artiste et aucune date.</strong> Suivez le guide « <a href={asset(localHref("fr", "guides/find-an-old-concert/"))}>Comment retrouver la date et la setlist d’un concert d’il y a plusieurs années</a> ».</li>
    </ul>
    <p>Les billets papier, les entrées payées en espèces sur place et les soirées d’avant votre premier téléphone avec appareil photo ne laissent parfois rien à chercher. Pour ces concerts, faites une liste de mémoire, lieu par lieu, comme expliqué dans le guide « <a href={asset(localHref("fr", "guides/keep-track-of-concerts/"))}>Comment garder une trace des concerts que vous avez vus</a> ».</p>

    <h2>Dans Shows</h2>
    <p>Collez la liste terminée dans Shows : allez dans Réglages, puis Importer des concerts, puis Notes. Vous vérifiez chaque concert avant qu’il soit enregistré. Le format, et ce qu’il faut faire d’une ligne qui n’a qu’un mois ou une année, sont expliqués dans le guide « <a href={asset(localHref("fr", "guides/import-a-concert-list/"))}>Comment transférer une liste de concerts de Notes ou d’une feuille de calcul vers une app de concerts</a> ».</p>
    <p>Pour un concert retrouvé grâce à une photo ou à la capture d’écran d’un billet, vous pouvez partir de cette image au lieu de taper. Vous avez besoin de Shows Pro pour utiliser l’app.</p>
  </TranslatedGuide>;
}
