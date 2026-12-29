import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "find-a-concert-setlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="find-a-concert-setlist" lead="Cherchez l’artiste, l’année et la ville sur setlist.fm, puis vérifiez la date et le lieu avant de vous fier aux morceaux. L’exemple est Pearl Jam à Wrigley Field, à Chicago, en 2024. Le groupe y a joué deux soirs avec des setlists très différentes.">
    <h2>1. Trouvez la page de votre concert</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> est un site gratuit où des fans notent ce qui a été joué à chaque concert. Tapez l’artiste, l’année et la ville dans son champ de recherche :</p>
    <p><code>Pearl Jam 2024 Chicago</code></p>
    <p>Vous cherchez Wrigley Field, et il y a deux dates : le jeudi 29 août et le samedi 31 août. Chaque soir a sa propre page. Si vous ne connaissez pas l’année ou si la recherche ne trouve pas le concert, commencez par le guide « <a href={asset(localHref("fr", "guides/find-an-old-concert/"))}>Comment retrouver la date et la setlist d’un concert d’il y a plusieurs années</a> ».</p>

    <h2>2. Vérifiez que c’est le bon soir</h2>
    <p>Pearl Jam change de setlist tous les soirs. Le groupe a joué 26 morceaux le jeudi et 25 le samedi, dont seulement sept en commun : Given to Fly, Wreckage, Even Flow, Dark Matter, Porch, Setting Sun et Alive. Si vous vous souvenez d’Even Flow et d’Alive, cela ne vous aide pas à choisir. Ces détails le permettent :</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th>Jeudi 29 août</th><th><Out href="https://www.setlist.fm/setlist/pearl-jam/2024/wrigley-field-chicago-il-53aa4335.html">Samedi 31 août</Out></th></tr></thead>
      <tbody>
        <tr><th>Premier morceau</th><td>Release</td><td>Garden</td></tr>
        <tr><th>Dernier morceau</th><td>Rockin’ in the Free World</td><td>Little Wing</td></tr>
        <tr><th>Joués uniquement ce soir-là</th><td>Black, Corduroy, Daughter</td><td>Jeremy, Rearviewmirror, Yellow Ledbetter</td></tr>
        <tr><th>Invité sur scène</th><td>Une personne du public a chanté Won’t Tell avec Eddie Vedder</td><td>Glen Hansard a chanté Falling Slowly</td></tr>
      </tbody>
    </table></div>
    <p>Deux détails de ces pages peuvent vous induire en erreur :</p>
    <ul>
      <li><strong>Les morceaux diffusés sur bande.</strong> La page du samedi commence par Dark Entree et se termine par un morceau de Tom Waits. Dans les deux cas, il s’agit d’enregistrements passés sur les haut-parleurs. Le premier morceau joué par le groupe était Garden.</li>
      <li><strong>Les extraits de morceaux.</strong> Le jeudi, Vedder a commencé Better Man, puis est passé à Corduroy. Vous vous souvenez peut-être d’un morceau qui n’est pas indiqué comme joué en entier.</li>
    </ul>
    <p>Une playlist de la tournée ou une « average setlist » (setlist moyenne) ne sert à rien ici. Elle montre ce que le groupe jouait d’habitude pendant la tournée, et votre soir a pu être différent. C’est plus simple avec les artistes dont le spectacle est fixe, car les soirs se ressemblent, mais vérifiez quand même le rappel.</p>

    <h2>3. Trouvez les morceaux de la première partie</h2>
    <p>La page de la tête d’affiche ne contient que ses propres morceaux. Celle du samedi cite tout de même l’autre artiste, Glen Hansard, avec une heure de début à 19 h. Son concert a sa propre page à son nom, avec le même lieu et la même date. Il a joué huit morceaux et a terminé par Revelate.</p>
    <p>Quand la page ne cite pas de première partie, regardez l’e-mail du billet ou l’affiche, ou cherchez un compte rendu avec l’artiste, le lieu et la date. Cherchez ensuite la première partie par son nom.</p>

    <h2>4. Trouvez un passage en festival</h2>
    <p>Cherchez l’artiste et non le festival, car chaque artiste a sa propre setlist. Pour Chappell Roan à Lollapalooza, à Chicago, cherchez <code>Chappell Roan 2024 Chicago</code> et repérez le 1er août 2024. Le lieu est Grant Park, où se tient le festival. Son concert s’est terminé par Pink Pony Club.</p>
    <p>Pour une journée entière de festival, notez d’abord les artistes que vous avez vus, puis cherchez-les un par un.</p>

    <h2>5. Quand la setlist est vide ou incomplète</h2>
    <p>Une page peut avoir une date et un lieu mais aucun morceau, ou s’arrêter après les premiers. Si le concert a eu lieu hier soir, revenez voir dans un jour ou deux. S’il est plus ancien, reconstituez la liste à partir de ce que vous trouvez :</p>
    <ol>
      <li><strong>Vos propres vidéos.</strong> Triez-les par heure. Chaque vidéo vous donne un morceau et sa place dans l’ordre.</li>
      <li><strong>Les vidéos des autres.</strong> Cherchez l’artiste, le lieu et la date sur YouTube. Vérifiez la date dans la description, car des vidéos de la veille apparaissent souvent aussi.</li>
      <li><strong>Un enregistrement officiel.</strong> Certains groupes vendent des enregistrements de leurs concerts, et la liste des titres est publique. Les deux soirs à Wrigley sont <Out href="https://www.nugs.net/live-download-of-pearl-jam-wrigley-field-chicago-il-08-29-2024-mp3-flac-or-online-music-streaming/37007.html">répertoriés sur nugs.net</Out> avec tous les morceaux dans l’ordre.</li>
      <li><strong>Une photo de la setlist imprimée.</strong> Elle montre ce que le groupe avait prévu. Le samedi à Wrigley, deux morceaux de la liste écrite n’ont pas été joués.</li>
    </ol>
    <p>Vous pouvez ensuite corriger la page pour tout le monde. Connectez-vous à setlist.fm avec un compte gratuit, ouvrez le concert, choisissez « Edit setlist » (modifier la setlist) et ajoutez les morceaux que vous pouvez justifier. Chaque modification demande une source, comme le lien d’une vidéo ou le fait que vous y étiez. Si vous savez qu’un morceau a été joué sans pouvoir le nommer, saisissez <code>@Unknown</code> sur cette ligne. Si le concert n’a pas de page, utilisez « Add Setlist » (ajouter une setlist) en haut du site.</p>
    <p>Pour un petit concert sans vidéos, notez les morceaux dont vous êtes sûr et précisez que la liste est incomplète.</p>

    <h2>6. Gardez-la avec le concert</h2>
    <p>Copiez les morceaux là où vous gardez la date et vos photos, avec le lien vers la page. La page peut être corrigée par la suite, et le lien mène à la version actuelle. Pour écouter les morceaux dans l’ordre, voyez le guide « <a href={asset(localHref("fr", "guides/setlist-to-playlist/"))}>Comment transformer la setlist d’un concert en playlist Apple Music ou Spotify</a> ».</p>
    <p>Dans Shows, la setlist est importée quand vous ajoutez le concert. Tapez l’artiste, l’année et la ville, puis choisissez votre soir dans la liste. Voici ce qui se passe dans les autres cas :</p>
    <ul>
      <li><strong>Pas encore de setlist.</strong> Le concert est enregistré sans setlist. Tant qu’il n’a aucun morceau, Shows cherche à nouveau quand vous ouvrez le concert, au plus une fois par jour. Il lui faut la date exacte. Vous pouvez aussi toucher « Ajouter des morceaux manuellement ».</li>
      <li><strong>Une setlist incomplète.</strong> Shows ne remplace pas de lui-même les morceaux que vous avez déjà enregistrés. Une fois la page setlist.fm complétée, touchez « Trouver une autre setlist » sous les morceaux, puis « Importer cette setlist », et confirmez. Pour corriger un morceau vous-même, touchez le crayon et choisissez « Modifier la setlist ».</li>
      <li><strong>Les premières parties et les festivals.</strong> La page du concert cite les premières parties lorsque Ticketmaster ou setlist.fm les indique, sans leurs morceaux. Pour garder la setlist d’une première partie ou d’un deuxième artiste vu en festival, ajoutez cet artiste comme un concert à part, à la même date.</li>
    </ul>
  </TranslatedGuide>;
}
