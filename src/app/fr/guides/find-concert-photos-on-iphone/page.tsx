import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "find-concert-photos-on-iphone");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="find-concert-photos-on-iphone" lead="Dans Photos, touchez le bouton Rechercher et tapez la ville où se trouve la salle ou le stade. Trouvez une photo de la soirée, puis servez-vous de sa date pour retrouver les autres. L’exemple est Coldplay au Rose Bowl à Pasadena, en Californie, où le groupe a joué le samedi 30 septembre et le dimanche 1er octobre 2023.">
    <p>Les noms des boutons correspondent au guide d’Apple pour iOS 27. Les versions plus anciennes de Photos sont organisées autrement.</p>

    <h2>1. Cherchez une photo de la soirée</h2>
    <p>Touchez le bouton Rechercher en bas à droite de Photos et tapez :</p>
    <p><code>Pasadena</code></p>
    <p>Touchez une suggestion, ou touchez à nouveau le bouton Rechercher. Vous obtenez tout ce que vous avez pris à Pasadena, à n’importe quelle date. Utilisez la ville où se trouve réellement le lieu. Vous vous souvenez peut-être d’un concert à Los Angeles, mais le Rose Bowl est à Pasadena. Pour classer les résultats par date, touchez le bouton Trier et filtrer, puis Capture.</p>
    <p>S’il y a trop de résultats, ou aucun, essayez ceci :</p>
    <ul>
      <li><code>Rose Bowl</code> : le nom du lieu. Apple indique que l’on peut chercher des noms d’établissements, mais tous les lieux ne sont pas reconnus. Revenez à la ville si la recherche ne donne rien.</li>
      <li><code>septembre 2023</code> : le mois de la prise de vue. Le deuxième concert a eu lieu le 1er octobre, il faut donc chercher <code>octobre 2023</code>. C’est aussi le cas pour tout ce qui a été pris après minuit le samedi.</li>
      <li><code>concert</code> : les images que Photos reconnaît comme un concert, toutes années confondues. Les photos d’amis, du parking ou d’une scène dans le noir n’en font pas toujours partie.</li>
      <li><code>Pasadena vidéo</code> : uniquement les vidéos. Remplacez le mot par le type voulu, comme portrait.</li>
    </ul>
    <p>Essayez de combiner les termes, comme <code>concert Pasadena 2023</code>. Le guide d’Apple ne précise pas quelles combinaisons fonctionnent, donc les résultats varient. Chaque mot ajouté peut aussi écarter des photos que vous cherchez : une photo sans lieu disparaît dès que vous tapez une ville. Si une longue recherche donne peu de résultats, retirez des mots.</p>
    <p>Sur un iPhone 15 Pro ou plus récent avec Apple Intelligence activé, vous pouvez décrire l’image, par exemple <code>foule dans un stade avec des bracelets lumineux</code>.</p>

    <h2>2. Ou cherchez le lieu sur le plan</h2>
    <p>Cette méthode convient quand vous vous souvenez de l’endroit et que vous n’avez aucune idée de la date.</p>
    <ol>
      <li>Touchez Photothèque, touchez le bouton Trier et filtrer, puis Afficher sur le plan.</li>
      <li>Faites glisser le plan et zoomez avec deux doigts jusqu’à voir le lieu. Le Rose Bowl est au nord-ouest du centre de Pasadena.</li>
      <li>Touchez la vignette qui s’y trouve pour ouvrir tout ce que vous avez pris à cet endroit, y compris les autres jours où vous y êtes allé.</li>
    </ol>
    <p>Les photos sans lieu n’apparaissent pas sur le plan. Un plan vide ne prouve donc pas que vous n’en avez pris aucune.</p>

    <h2>3. Relevez la date, puis retrouvez le reste de la soirée</h2>
    <p>Ouvrez la photo que vous avez trouvée et balayez vers le haut, ou touchez le bouton Infos. Vous verrez la date, l’heure et l’endroit où elle a été prise. Pour certains concerts, Photos affiche aussi des informations sur l’événement.</p>
    <p>Imaginons qu’elle indique samedi 30 septembre 2023, 20 h 52. C’est le premier soir. Si elle indique dimanche 1er octobre, 0 h 20, c’est encore le premier soir, sur le chemin du retour.</p>
    <p>Si la date semble fausse, servez-vous d’une vidéo. Les deux concerts étaient presque identiques, mais au milieu du concert, le groupe a joué <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20230930">Everglow le samedi</Out> et <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20231001">Let Somebody Go le dimanche</Out>, avec Selena Gomez. Pour un autre concert, comparez les setlists comme dans le guide « <a href={asset(localHref("fr", "guides/find-a-concert-setlist/"))}>Comment trouver la setlist d’un concert que vous avez vu</a> ».</p>
    <p>Rassemblez maintenant tout ce qui entoure cette photo :</p>
    <ol>
      <li>Revenez à Photothèque et balayez la grille vers le bas. Touchez Années, puis Mois, pour arriver à septembre 2023.</li>
      <li>Touchez Toutes. Années et Mois masquent les photos similaires, c’est-à-dire parfois l’essentiel de ce que vous avez pris à un concert.</li>
      <li>Faites défiler de l’après-midi jusqu’aux premières heures du lendemain. Vous retrouverez la file d’attente, le repas et les photos qu’aucune recherche n’a reconnues.</li>
    </ol>

    <h2>4. Corrigez les photos sans lieu</h2>
    <p>Si le panneau Infos affiche « Ajouter un lieu », la photo a été enregistrée sans lieu. Vous pouvez l’ajouter à toutes les photos à la fois :</p>
    <ol>
      <li>Touchez Sélectionner, puis chaque photo de la soirée.</li>
      <li>Touchez le bouton Plus, puis Ajuster les infos, puis Ajuster le lieu.</li>
      <li>Tapez <code>Rose Bowl, Pasadena</code> et touchez le bon résultat sous Lieux sur le plan.</li>
    </ol>
    <p>Si aucune de vos photos récentes n’a de lieu, allez dans Réglages, Confidentialité et sécurité, Service de localisation, Caméra, et vérifiez que l’option n’est pas réglée sur Jamais. Ce changement ne s’applique qu’aux nouvelles photos.</p>

    <h2>5. Retrouvez celles qu’on vous a envoyées</h2>
    <p>Touchez Collections, puis Enregistrées récemment. Vous y trouverez les photos reçues par AirDrop et celles que vous avez enregistrées depuis Messages, Mail et d’autres apps. Vous pouvez aussi aller dans Photothèque, toucher le bouton Trier et filtrer et choisir Ajout. Les photos sont alors classées selon le jour où vous les avez reçues, donc regardez dans les jours qui suivent le concert.</p>
    <p>Une recherche les trouvera ou non selon la façon dont elles ont été envoyées :</p>
    <ul>
      <li><strong>AirDrop, Messages ou Mail depuis Photos.</strong> Apple indique que la date, l’heure et le lieu sont partagés avec l’image. La personne qui l’envoie peut désactiver Lieu sous Options avant l’envoi, et l’image arrive alors sans lieu.</li>
      <li><strong>Toute autre app.</strong> Le guide d’Apple n’en parle pas. La date peut être celle du jour où vous avez enregistré l’image, donc vérifiez le panneau Infos.</li>
      <li><strong>Une capture d’écran.</strong> Elle porte la date de la capture.</li>
    </ul>
    <p>Le mieux est de demander qu’on vous les renvoie. Votre ami sélectionne les photos, touche le bouton Partager, touche Options, laisse Lieu activé, active Toutes les données Photos et les envoie par AirDrop. Cette option envoie le fichier d’origine.</p>
    <p>Si ce n’est pas possible, corrigez votre copie. Touchez le bouton Plus, puis Ajuster les infos, puis Ajuster la date et l’heure. Indiquez le soir du concert, et l’image se placera avec les vôtres.</p>

    <h2>6. Réunissez la soirée dans un album</h2>
    <ol>
      <li>Dans Photothèque, touchez Sélectionner, puis tout ce qui vient de la soirée.</li>
      <li>Touchez le bouton Plus, puis Ajouter à, et créez un nouvel album.</li>
      <li>Donnez-lui un nom qui commence par la date : <code>2023-09-30 Coldplay, Rose Bowl</code>.</li>
      <li>Ouvrez la meilleure photo, balayez vers le haut et tapez <code>Coldplay</code> comme légende. Photos cherche aussi dans les légendes, donc la prochaine fois, le nom de l’artiste suffira pour la trouver.</li>
    </ol>
    <p>Les photos restent aussi dans votre photothèque. Si vous supprimez l’album plus tard, elles ne sont pas supprimées.</p>

    <h2>Les garder avec le concert dans Shows</h2>
    <p>Shows peut partir de l’une de ces photos. L’app lit quand et où la photo a été prise et cherche un concert qui correspond, donc choisissez-en une avec la bonne date et un lieu. Si la photo n’a ni l’un ni l’autre, tapez plutôt l’artiste, la ville et l’année.</p>
    <p>Ajoutez ensuite les photos et vidéos que vous voulez garder. Elles sont enregistrées avec la date, le lieu, vos notes et la setlist lorsque setlist.fm en a une. Si vous tombez sur la photo d’un concert que vous aviez complètement oublié, voyez le guide « <a href={asset(localHref("fr", "guides/find-your-past-concerts/"))}>Comment savoir à quels concerts vous êtes allé</a> ».</p>
  </TranslatedGuide>;
}
