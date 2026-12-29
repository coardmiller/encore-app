import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "keep-track-of-concerts");

export default function Page() {
  return <TranslatedGuide lang="fr" slug="keep-track-of-concerts" lead="Pour un grand concert, la date, le lieu et la setlist sont sur setlist.fm, et vous pourrez les retrouver des années plus tard. Les personnes qui étaient avec vous, vos photos et ce qui s’est passé ce soir-là ne sont enregistrés nulle part, alors notez-les le lendemain matin.">
    <h2>Ce que personne d’autre ne notera pour vous</h2>
    <ul>
      <li><strong>Avec qui vous étiez.</strong> Notez les noms complets. Dans dix ans, « avec Sam » ne vous dira pas de quel Sam il s’agit.</li>
      <li><strong>Trois photos, choisies dans la semaine.</strong> Vous savez encore lesquelles sont bonnes. Plus tard, ce seront quarante photos de scène presque identiques, mélangées à tout ce que vous avez photographié ce mois-là.</li>
      <li><strong>Une ligne sur ce qui s’est passé.</strong> Écrivez ce qu’une setlist ne peut pas montrer : l’invité monté sur scène, la pluie, le morceau interrompu puis repris, l’endroit où vous étiez. Évitez « super concert », qui ne vous rappellera rien.</li>
      <li><strong>La première partie.</strong> La page de setlist de la tête d’affiche ne la cite généralement pas, et c’est ce qu’il y a de plus difficile à retrouver.</li>
      <li><strong>Quel soir.</strong> Quand un groupe joue deux ou trois soirs de suite au même endroit, les pages se ressemblent presque toutes. Le jour de la semaine suffit à les distinguer.</li>
    </ul>

    <h2>Ce que vous pourrez retrouver plus tard</h2>
    <p>Pour une grande tournée, d’autres fans notent la date, le lieu, le nom de la tournée et la setlist complète sur <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a>, souvent dès le lendemain matin. Vous n’avez pas besoin de recopier vingt titres.</p>
    <p>Un concert en club, un groupe local ou une première partie n’y figureront peut-être jamais. Dans ce cas, notez aussi la date et les morceaux que vous avez reconnus.</p>

    <h2>Quand le faire</h2>
    <p>Le lendemain matin. Cela prend alors environ deux minutes, la setlist est généralement en ligne et vous savez encore quelles photos méritent d’être gardées. Un mois plus tard, la plupart des gens se souviennent de l’artiste et du lieu, et de pas grand-chose d’autre.</p>

    <h2>Où tout garder</h2>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th></th><th>Notes ou une feuille de calcul</th><th>setlist.fm</th><th>Un autre site de suivi</th><th>Shows</th></tr></thead>
      <tbody>
        <tr><th>Prix</th><td>Gratuit</td><td>Gratuit</td><td>Gratuit, avec des formules payantes</td><td>Téléchargement gratuit ; Pro nécessaire pour l’utiliser</td></tr>
        <tr><th>Setlists</th><td>Saisies par vous</td><td>Oui, c’est la source</td><td>Oui</td><td>Importées de setlist.fm</td></tr>
        <tr><th>Vos photos</th><td>Gardées ailleurs</td><td>Non</td><td>Oui</td><td>Oui, avec les vidéos</td></tr>
        <tr><th>Statistiques</th><td>Seulement celles que vous créez</td><td>Oui</td><td>Oui</td><td>Oui, avec une carte et un bilan de l’année</td></tr>
        <tr><th>Compte</th><td>Non</td><td>Oui</td><td>Oui</td><td>Non</td></tr>
        <tr><th>Où c’est enregistré</th><td>Dans votre propre fichier</td><td>Sur leur site web</td><td>Sur leur site web et dans leurs apps</td><td>Sur votre iPhone et dans votre iCloud</td></tr>
      </tbody>
    </table></div>
    <ul>
      <li><strong>Une note ou une feuille de calcul</strong> vous convient si une simple liste vous suffit. Le fichier reste lisible quoi qu’il arrive à une app. Mettez un concert par ligne et écrivez la date en commençant par l’année (2010-08-05) pour que la liste se trie toute seule.</li>
      <li><strong>setlist.fm</strong> vous convient si ce sont les morceaux qui vous intéressent. Connectez-vous et cliquez sur « I was there » (j’y étais) sur la page d’un concert. Vous ne pouvez marquer qu’un concert qui a déjà une page. S’il n’en a pas, vous devez d’abord l’ajouter vous-même.</li>
      <li><strong>Un autre site de suivi</strong> vous convient si vous avez déjà une longue liste quelque part. L’autre site comparé dans le tableau importe depuis setlist.fm, Songkick et des feuilles de calcul.</li>
      <li><strong>Shows</strong> vous convient si vous voulez réunir les photos et la setlist sur votre téléphone, sans compte ni profil public. L’app n’existe que sur iPhone.</li>
    </ul>
    <p>Bandsintown et Songkick servent à autre chose : ils vous préviennent quand des artistes que vous aimez passent dans votre ville.</p>

    <h2>Rattraper les concerts que vous n’avez jamais notés</h2>
    <p>Commencez par une liste de concerts et ajoutez les dates ensuite. Si vous procédez par ordre chronologique, vous resterez bloqué au premier concert que vous ne savez pas dater.</p>
    <ol>
      <li><strong>Faites une liste de mémoire, lieu par lieu.</strong> Passez en revue les villes où vous avez vécu et les salles de chacune. On se souvient plus facilement d’un concert par la salle que par l’année. Notez seulement l’artiste et le lieu.</li>
      <li><strong>Ajoutez les personnes.</strong> Demandez à chaque ami avec qui vous sortiez ce que vous avez vu ensemble. Cela ajoute généralement des concerts que vous aviez oubliés.</li>
      <li><strong>Complétez avec votre téléphone.</strong> Dans Photos sur l’iPhone, cherchez <code>concert</code>, puis la ville de chaque lieu. Dans vos e-mails, cherchez le nom des billetteries que vous avez utilisées. Les recherches exactes sont dans le guide « <a href={asset(localHref("fr", "guides/find-your-past-concerts/"))}>Comment savoir à quels concerts vous êtes allé</a> ».</li>
      <li><strong>Cherchez maintenant les dates,</strong> dix concerts à la fois. La méthode est dans le guide « <a href={asset(localHref("fr", "guides/find-an-old-concert/"))}>Comment retrouver la date et la setlist d’un concert d’il y a plusieurs années</a> ».</li>
      <li><strong>Laissez les blancs.</strong> Un concert daté « printemps 2009 ? » a quand même sa place dans la liste. Signalez que c’est une supposition pour pouvoir la corriger plus tard.</li>
    </ol>

    <h2>Dans Shows</h2>
    <ol>
      <li>Touchez le bouton plus et tapez qui vous avez vu, puis où ou quand, par exemple une année et une ville.</li>
      <li>Choisissez le concert dans la liste. La date et le lieu sont remplis, et la setlist aussi lorsque setlist.fm en a une. Si le concert n’apparaît pas, saisissez-le vous-même.</li>
      <li>Ajoutez vos trois photos ou vidéos, les personnes qui étaient avec vous et votre ligne de texte.</li>
    </ol>
    <p>Vous pouvez aussi partir d’une photo prise ce soir-là. Shows lit quand et où elle a été prise et cherche un concert qui correspond.</p>
  </TranslatedGuide>;
}
