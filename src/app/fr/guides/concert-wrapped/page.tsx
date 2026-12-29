import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "concert-wrapped");

export default function Page() {
  return <TranslatedGuide lang="fr" slug="concert-wrapped" lead="Un wrapped de concerts est une série d’images qui montre les concerts auxquels vous êtes allé dans l’année. Il vous faut d’abord une liste complète, puis quelques chiffres tirés de cette liste. Notre exemple : une personne de Chicago qui a vu neuf concerts. Ce personnage est inventé ; les concerts ont tous eu lieu en 2026.">
    <h2>1. Rassemblez les concerts de l’année</h2>
    <p>Commencez une note avec une ligne par concert : date, artiste, lieu, ville. Passez ensuite en revue les sources suivantes, dans l’ordre, et ajoutez ce que vous trouvez dans chacune.</p>
    <ol>
      <li><strong>Les e-mails de billetterie.</strong> Dans Gmail, cherchez <code>from:ticketmaster after:2025/01/01 before:2027/01/01</code>, puis recommencez avec <code>from:axs</code> et les autres vendeurs que vous utilisez. Faites commencer la recherche un an plus tôt, car l’e-mail porte la date d’achat du billet. Rush a annoncé sa tournée 2026 en octobre 2025, donc une recherche limitée à 2026 peut manquer cette commande.</li>
      <li><strong>Les comptes de billetterie.</strong> Connectez-vous à Ticketmaster et ouvrez « My Tickets » (mes billets), puis parcourez vos commandes sur AXS. Les anciennes commandes n’y sont pas toujours. Servez-vous-en pour vérifier les e-mails, sans vous y fier entièrement.</li>
      <li><strong>Les photos.</strong> Dans Photos sur l’iPhone, cherchez <code>concert 2026</code>, puis parcourez l’année mois par mois. Vous retrouverez ainsi les concerts dont un ami a acheté les billets, puisque l’e-mail est dans sa boîte et pas dans la vôtre. Une photo prise après minuit porte la date du lendemain.</li>
      <li><strong>setlist.fm.</strong> Si vous cliquez sur « I was there » (j’y étais) sur les pages de concerts, connectez-vous à <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> et ouvrez la liste des concerts auxquels vous avez assisté. Elle ne contient que ceux que vous avez marqués.</li>
    </ol>
    <p>Une commande prouve que vous avez acheté un billet. Retirez les concerts dont vous avez revendu le billet, que vous avez manqués ou qui vous ont été remboursés. Voici la liste finale de l’exemple :</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Date</th><th>Artiste</th><th>Lieu</th><th>Ville</th></tr></thead>
      <tbody>
        <tr><th>14 mai</th><td>Twin Peaks</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>5 juin</th><td>Bleachers</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>26 juin</th><td>Djo</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>16 juillet</th><td>Rush</td><td>United Center</td><td>Chicago</td></tr>
        <tr><th>12 septembre</th><td>Brandi Carlile</td><td>Red Rocks Amphitheatre</td><td>Morrison, Colorado</td></tr>
        <tr><th>31 octobre</th><td>Geese</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>4 décembre</th><td>Wilco</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>7 décembre</th><td>Wilco</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>9 décembre</th><td>Interpol et Modest Mouse</td><td>Aragon Ballroom</td><td>Chicago</td></tr>
      </tbody>
    </table></div>
    <p>Vérifiez le soir chaque fois qu’un artiste en a joué plusieurs. Rush était au United Center les 16, 18, 20 et 22 juillet, et Brandi Carlile a joué à Red Rocks les 11, 12 et 13 septembre. La date du concert indiquée dans l’e-mail du billet permet de trancher. Si vous n’avez pas d’e-mail, suivez la méthode décrite dans le guide « <a href={asset(localHref("fr", "guides/find-an-old-concert/"))}>Comment retrouver la date et la setlist d’un concert d’il y a plusieurs années</a> ».</p>

    <h2>2. Faites les comptes</h2>
    <p>Voici les chiffres tirés de cette liste, avec le choix fait pour chacun :</p>
    <div className="table-wrap"><table>
      <thead><tr><th>Chiffre</th><th>Exemple</th><th>Comment il a été compté</th></tr></thead>
      <tbody>
        <tr><th>Concerts</th><td>9</td><td>Un par soirée. La double affiche du 9 décembre compte pour un concert.</td></tr>
        <tr><th>Artistes</th><td>12</td><td>Neuf têtes d’affiche, Wilco compté une seule fois et les deux groupes du 9 décembre inclus, plus trois premières parties que cette personne a vues : Ne-Hi, Stephen Wilson Jr. et Brigitte Calls Me Baby.</td></tr>
        <tr><th>Lieux</th><td>6</td><td>Le Thalia Hall, le Salt Shed et le Chicago Theatre apparaissent deux fois chacun.</td></tr>
        <tr><th>Villes</th><td>2</td><td>Red Rocks se trouve à Morrison et non à Denver.</td></tr>
        <tr><th>Le plus vu</th><td>Wilco, 2</td><td>À laisser de côté si chaque artiste n’apparaît qu’une fois.</td></tr>
        <tr><th>Mois le plus chargé</th><td>Décembre, 3</td><td>À laisser de côté si deux mois sont à égalité.</td></tr>
        <tr><th>Le plus loin</th><td>Environ 930 miles (1 500 km)</td><td>De Chicago à Red Rocks, aller simple, à vol d’oiseau.</td></tr>
        <tr><th>Premier et dernier</th><td>Twin Peaks, Interpol et Modest Mouse</td><td>Le 14 mai et le 9 décembre.</td></tr>
      </tbody>
    </table></div>
    <p>Le nombre d’artistes est celui qui dépend le plus de la façon de compter. Sans les premières parties, cette année compte neuf artistes, et avec elles, douze. Les deux conviennent si vous le précisez, par exemple « 12 artistes, premières parties comprises ».</p>
    <p>Pour les miles, faites un clic droit sur votre domicile dans Google Maps sur un ordinateur, choisissez « Mesurer une distance », puis cliquez sur le lieu du concert. Vous obtenez la distance à vol d’oiseau. La distance en voiture est plus longue. Utilisez donc la même méthode pour tous les concerts et précisez si le total correspond à l’aller simple ou à l’aller-retour.</p>
    <p>Si vous avez un billet pour un concert d’ici au 31 décembre, attendez qu’il ait eu lieu. Une soirée de plus change plusieurs de ces chiffres.</p>

    <h2>3. Créez les images à la main</h2>
    <p>N’importe quel outil de création graphique convient. Pour les stories Instagram ou TikTok, réglez le format sur 1080 × 1920 pixels.</p>
    <ol>
      <li><strong>Prévoyez cinq images.</strong> Pour l’exemple : « 9 concerts en 2026 » ; « 12 artistes, 6 lieux, 2 villes » ; « Le plus vu : Wilco, 2 concerts » ; « Le plus loin : Red Rocks, à 930 miles de chez moi » ; et la liste complète des neuf concerts.</li>
      <li><strong>Créez la première et dupliquez-la.</strong> Placez l’une de vos photos derrière le texte et assombrissez-la jusqu’à ce que les mots soient faciles à lire. En copiant la page, vous gardez la même police et les mêmes marges sur les cinq images.</li>
      <li><strong>Associez chaque photo à son information.</strong> L’image sur Wilco doit utiliser une photo prise à l’un des deux concerts de Wilco.</li>
      <li><strong>Ne mettez pas de texte tout en haut ni tout en bas.</strong> Instagram couvre ces zones avec votre nom et le champ de réponse. En laissant environ 270 pixels libres en haut et 380 en bas, vous évitez les deux.</li>
      <li><strong>Vérifiez l’image de la liste sur votre téléphone.</strong> Neuf lignes tiennent. Avec trente concerts, répartissez la liste sur deux images ou n’affichez que le nom des artistes.</li>
    </ol>
    <p>Exportez en PNG et comparez encore une fois chaque date avec votre liste avant de publier.</p>

    <h2>4. Créez-les dans Shows</h2>
    <p>Shows crée les pages à partir des concerts qui y sont enregistrés. Il en faut au moins trois de 2026, et le bilan de l’année est proposé du 1er décembre au 31 janvier. Vous avez besoin de Shows Pro pour utiliser l’app.</p>
    <ol>
      <li>Ajoutez la liste. Allez dans Réglages, puis Importer des concerts, et collez-la. Le format est expliqué dans le guide « <a href={asset(localHref("fr", "guides/import-a-concert-list/"))}>Comment transférer une liste de concerts de Notes ou d’une feuille de calcul vers une app de concerts</a> ».</li>
      <li>Pour inclure les miles, ajoutez le code postal de votre domicile dans Réglages. Shows mesure l’aller simple à vol d’oiseau à partir de là.</li>
      <li>Pour inclure les morceaux, ouvrez chaque concert importé pour que Shows cherche sa setlist. La page des morceaux a besoin des setlists d’au moins deux concerts.</li>
      <li>Ouvrez Statistiques et touchez la carte du haut, « 2026 en concerts ». Elle fait défiler votre année page par page : le total, vos mois, l’artiste le plus vu, les artistes, une carte des lieux, les miles, les morceaux, puis votre premier concert et le plus récent. Une page est laissée de côté quand il n’y a pas de quoi la remplir.</li>
      <li>Sur une page que vous voulez publier, touchez le bouton de partage et choisissez Vidéo ou Image. Les deux font 1080 × 1920. Les images portent une petite mention « Créé avec Shows ».</li>
    </ol>
    <p>Le nombre d’artistes peut être inférieur au vôtre. Shows compte l’artiste sous lequel chaque concert saisi ou collé est enregistré, et l’exemple donne donc 8 : Modest Mouse et les trois premières parties ne sont pas comptés. Enregistrer une première partie comme un concert à part ajoute l’artiste, mais augmente aussi le total des concerts d’une unité.</p>
  </TranslatedGuide>;
}
