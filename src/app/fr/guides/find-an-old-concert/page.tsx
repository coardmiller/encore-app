import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "find-an-old-concert");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="find-an-old-concert" lead="Si vous vous souvenez du groupe, de la ville et à peu près de l’année, vous pouvez généralement retrouver le soir exact. L’exemple utilisé dans tout le guide est Arcade Fire à New York en 2010.">
    <h2>1. Cherchez sur setlist.fm avec trois éléments simples</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> est un site gratuit où des fans notent ce qui a été joué à chaque concert. Son champ de recherche accepte des mots ordinaires. Tapez l’artiste, l’année et la ville :</p>
    <p><code>Arcade Fire 2010 New York</code></p>
    <p>Cette recherche donne quatre résultats :</p>
    <ul>
      <li>13 novembre 2010 : Saturday Night Live</li>
      <li>12 août 2010 : The Daily Show</li>
      <li>5 août 2010 : Madison Square Garden</li>
      <li>4 août 2010 : Madison Square Garden</li>
    </ul>
    <p>Les passages à la télévision sont répertoriés comme des concerts, donc ignorez les deux premiers. Les deux autres ont eu lieu au même endroit, deux soirs de suite. La recherche a donc trouvé la semaine, mais pas encore le soir.</p>

    <h3>Si la recherche simple ne trouve rien</h3>
    <ul>
      <li><strong>Vous n’êtes pas sûr de l’année.</strong> Ouvrez la page de l’artiste, choisissez « Show filter options » (afficher les filtres) et utilisez le menu Year (année). Le nombre de concerts est indiqué pour chaque année, et un second menu permet de filtrer par lieu.</li>
      <li><strong>Vous vous souvenez du lieu mais pas de l’année.</strong> Ouvrez la page du lieu et choisissez l’artiste dans le menu « All Artists » (tous les artistes). Ne faites pas défiler la liste : à lui seul, le Madison Square Garden compte environ 7 000 setlists.</li>
      <li><strong>Vous voulez chercher sur une période.</strong> La <Out href="https://www.setlist.fm/search/advanced">recherche avancée</Out> n’a pas de champ pour l’année. Réglez From (du) sur le 1er janvier et To (au) sur le 31 décembre de l’année voulue. Il n’y a pas non plus de champ pour l’État, donc cherchez par ville.</li>
    </ul>

    <h2>2. Déterminez à quel soir vous étiez</h2>
    <p>Ouvrez les deux setlists côte à côte. Pour les deux soirs au Madison Square Garden :</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-43d5bf87.html">Mercredi 4 août</Out></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-33d5b859.html">Jeudi 5 août</Out></th></tr></thead>
      <tbody>
        <tr><th>Premier morceau</th><td>Ready to Start</td><td>Ready to Start</td></tr>
        <tr><th>Dernier morceau</th><td>Wake Up</td><td>Wake Up</td></tr>
        <tr><th>Joué uniquement ce soir-là</th><td>Half Light II (No Celebration)</td><td>Empty Room</td></tr>
        <tr><th>Début du rappel</th><td>Keep the Car Running</td><td>Neighborhood #1 (Tunnels)</td></tr>
        <tr><th>Noté sur la page</th><td></td><td>Diffusé en direct sur YouTube ; le groupe a recommencé Sprawl II</td></tr>
      </tbody>
    </table></div>
    <p>Les deux concerts ont commencé et fini par les mêmes morceaux, et presque tout le reste est identique aussi. Les morceaux ne suffisent que si vous vous souvenez clairement de l’une des différences. Le plus souvent, il vous faut quelque chose de daté. Voici où chercher, en commençant par ce qui a le plus de chances de marcher :</p>
    <ol>
      <li><strong>Une photo de la soirée.</strong> Dans Photos sur l’iPhone, touchez Rechercher et tapez la ville, un mois et une année comme <code>août 2010</code>, ou <code>concert</code>. Ouvrez une photo et balayez vers le haut pour voir la date, l’heure et un plan. Attention, une photo prise après minuit porte la date du lendemain. Si la recherche ne la trouve pas, essayez les autres méthodes dans le guide « <a href={asset(localHref("fr", "guides/find-concert-photos-on-iphone/"))}>Comment retrouver vos photos et vidéos de concert sur iPhone</a> ».</li>
      <li><strong>L’e-mail du billet.</strong> Dans Gmail, cherchez <code>from:ticketmaster (subject:tickets OR subject:order OR subject:confirmation) before:2011/01/01</code>, en changeant le vendeur et l’année. La date de réception de l’e-mail est celle de l’achat du billet. La date du concert se trouve dans l’e-mail.</li>
      <li><strong>Le jour de la semaine.</strong> Les résultats de recherche n’affichent que la date, donc retrouvez le jour correspondant. Si vous vous souvenez d’y être allé directement après le travail et de n’avoir rien eu de prévu le lendemain matin, un jeudi est plus probable qu’un mercredi.</li>
      <li><strong>Les personnes qui étaient avec vous.</strong> Demandez-leur de faire la même recherche dans leurs photos. Leur photothèque remonte peut-être plus loin que la vôtre.</li>
      <li><strong>Votre compte de billetterie.</strong> Sur Ticketmaster, connectez-vous et ouvrez « My Tickets » (mes billets). Les anciennes commandes y figurent parfois, mais pas toujours, donc commencez par l’e-mail.</li>
      <li><strong>L’app Cartes d’Apple.</strong> Si le billet était dans Cartes, touchez le bouton Plus, puis Expirées. Pour enregistrer ce que vous y trouvez, voyez le guide « <a href={asset(localHref("fr", "guides/keep-a-digital-concert-ticket/"))}>Comment garder un billet de concert numérique en souvenir</a> ».</li>
    </ol>
    <p>On conseille souvent les trajets de Google Maps (Timeline) pour ce genre de recherche. Ils aident rarement : la fonction est désactivée tant que vous ne l’avez pas activée, et elle supprime tout ce qui a plus de 3, 18 ou 36 mois, sauf si vous avez désactivé cette suppression.</p>

    <h2>3. Si le concert n’est pas sur setlist.fm</h2>
    <p>Il manque surtout les petites salles, les premières parties et les concerts anciens. Essayez alors ceci :</p>
    <ul>
      <li><strong>Songkick.</strong> Sur la page de l’artiste, choisissez « Show all past events » (afficher tous les événements passés). Vous y trouverez les dates et les lieux sans les morceaux, du plus récent au plus ancien. Il n’y a pas de menu par année, donc il faut remonter page par page jusqu’à celle que vous cherchez.</li>
      <li><strong>Un compte rendu.</strong> Cherchez l’artiste, le lieu et l’année ensemble. Les journaux locaux et les sites de musique ont chroniqué les plus grands concerts en donnant la date dès la première ligne. Ils citent souvent la première partie, ce que la page de setlist de la tête d’affiche ne fait généralement pas.</li>
      <li><strong>La page de la première partie.</strong> Si vous vous souvenez de qui jouait en première partie, cherchez plutôt cet artiste. Un petit groupe a donné beaucoup moins de concerts à parcourir.</li>
    </ul>
    <p>Si vous trouvez la date ailleurs, vous pouvez ajouter vous-même le concert à setlist.fm avec un compte gratuit, grâce à « Add setlist » (ajouter une setlist). Le site demande les morceaux réellement joués et non ceux que vous supposez.</p>
    <p>Si vous ne trouvez rien, enregistrez quand même le concert avec le mois et l’année qui vous semblent justes, et précisez dans vos notes que la date est une supposition. Vous pourrez la corriger si vous la retrouvez plus tard.</p>

    <h2>4. Enregistrez ce que vous avez trouvé</h2>
    <p>Gardez la date, le lieu, les morceaux et la façon dont vous avez identifié le bon soir. Pour choisir où les garder, voyez le guide « <a href={asset(localHref("fr", "guides/keep-track-of-concerts/"))}>Comment garder une trace des concerts que vous avez vus</a> ».</p>
    <p>Shows fait l’étape 1 dans l’app. Tapez l’artiste, puis une année et une ville, et l’app affiche les concerts correspondants avec leur date et leur lieu. Choisissez le vôtre, et la setlist est importée avec lui lorsque setlist.fm en a une. Vous pouvez aussi partir d’une photo prise ce soir-là : Shows lit quand et où elle a été prise et cherche un concert qui correspond, ce qui permet en même temps de savoir lequel des deux soirs était le vôtre.</p>
  </TranslatedGuide>;
}
