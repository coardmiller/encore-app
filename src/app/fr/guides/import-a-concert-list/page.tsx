import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "import-a-concert-list");

export default function Page() {
  return <TranslatedGuide lang="fr" slug="import-a-concert-list" lead="Mettez un concert par ligne, dans l’ordre artiste, date, lieu, ville, en commençant la date par l’année. L’essentiel du travail porte sur les lignes que vous avez écrites pour vous-même il y a des années. L’exemple est une note inventée qui contient huit vrais concerts.">
    <h2>1. Partez d’une copie</h2>
    <p>Dupliquez la note ou la feuille de calcul et travaillez sur la copie. L’original contient des détails qui vous serviront plus tard, comme les personnes qui étaient avec vous. Voici la note :</p>
    <ul>
      <li><code>radiohead lolla 08</code></li>
      <li><code>arcade fire msg, 2nd night, 2010</code></li>
      <li><code>Wilco riviera 2014? w/ Dana</code></li>
      <li><code>PJ wrigley 8/29/24</code></li>
      <li><code>chappell roan lolla thurs 2024</code></li>
      <li><code>Rush UC 7/16/26</code></li>
      <li><code>wilco thalia hall dec 7</code></li>
      <li><code>Interpol + Modest Mouse, Aragon 12/9/26</code></li>
    </ul>
    <p>La personne qui a écrit cette note comprend chaque ligne. Une app ne peut pas savoir que PJ est Pearl Jam, que UC est le United Center, ni de quelle année date « dec 7 » (7 décembre).</p>

    <h2>2. Réécrivez chaque ligne de la même façon</h2>
    <p>Écrivez l’artiste, la date, le lieu et la ville, séparés par des virgules :</p>
    <ul>
      <li><code>Radiohead, 2008-08-01, Grant Park, Chicago</code></li>
      <li><code>Arcade Fire, 2010-08-05, Madison Square Garden, New York</code></li>
      <li><code>Wilco, décembre 2014, Riviera Theatre, Chicago</code></li>
      <li><code>Pearl Jam, 2024-08-29, Wrigley Field, Chicago</code></li>
      <li><code>Chappell Roan, 2024-08-01, Grant Park, Chicago</code></li>
      <li><code>Rush, 2026-07-16, United Center, Chicago</code></li>
      <li><code>Wilco, 2026-12-07, Thalia Hall, Chicago</code></li>
      <li><code>Interpol, 2026-12-09, Aragon Ballroom, Chicago</code></li>
    </ul>
    <p>Ce qui a changé, et pourquoi :</p>
    <ul>
      <li><strong>Les surnoms sont devenus des noms complets.</strong> La recherche se fait sur le nom de l’artiste, donc « PJ » peut donner le mauvais artiste ou rien du tout.</li>
      <li><strong>Chaque date a une année.</strong> « dec 7 » était évident la semaine où la ligne a été écrite.</li>
      <li><strong>Les dates commencent par l’année.</strong> 7/8/24 est le 8 juillet aux États-Unis et le 7 août dans la plupart des pays d’Europe. 2024-07-08 est le même jour pour tout le monde et se trie correctement.</li>
      <li><strong>Pour un festival, on indique l’artiste et le parc.</strong> Les deux lignes Lollapalooza sont enregistrées au nom de l’artiste, à Grant Park. Si vous avez vu cinq artistes, cela fait cinq lignes.</li>
      <li><strong>Un plateau partagé est enregistré sous un seul artiste.</strong> Gardez Modest Mouse dans vos notes, ou ajoutez une deuxième ligne pour ce groupe si vous voulez les deux setlists.</li>
      <li><strong>Les remarques ont été retirées.</strong> « w/ Dana » (avec Dana) est toujours dans l’original, et vous pourrez l’ajouter une fois le concert dans l’app.</li>
    </ul>

    <h2>3. Traitez les dates manquantes</h2>
    <p>Deux dates peuvent se déduire de l’indice donné dans la note. Arcade Fire a joué au Madison Square Garden les 4 et 5 août 2010, donc le deuxième soir (« 2nd night ») est le 5 août. Lollapalooza 2024 a commencé le jeudi 1er août, donc « thurs » (jeudi) donne cette date.</p>
    <p>Ce n’est pas possible pour la ligne Wilco. Le groupe a joué six soirs au Riviera en décembre 2014 : les 5, 6, 8, 9, 11 et 12. Cherchez une photo ou l’e-mail d’un billet, en suivant le guide « <a href={asset(localHref("fr", "guides/find-an-old-concert/"))}>Comment retrouver la date et la setlist d’un concert d’il y a plusieurs années</a> ».</p>
    <p>Si vous ne trouvez rien, écrivez seulement ce que vous savez : <code>décembre 2014</code>, ou juste <code>2014</code>. Ne mettez pas le 1er décembre ou le 1er janvier pour combler le vide. Dans un an, cela ressemblera à une vraie date, et toute recherche de setlist portera sur un soir où le groupe n’a pas joué.</p>

    <h2>4. Si la liste est dans une feuille de calcul</h2>
    <p>Mettez les noms de colonnes sur la première ligne, tels quels en anglais, avec un concert par ligne en dessous : <code>artist, date, venue, city, country, notes</code>. Si une colonne contient « Wrigley Field, Chicago », séparez-la en deux. Si vous avez une feuille par année, réunissez-les, car un fichier CSV ne contient qu’une seule feuille.</p>
    <p>Exportez ensuite un fichier CSV :</p>
    <ul>
      <li><strong>Numbers :</strong> Fichier, Exporter vers, CSV.</li>
      <li><strong>Excel :</strong> Fichier, Enregistrer sous, puis CSV UTF-8. L’option CSV simple peut abîmer les noms avec des accents, comme Sigur Rós. Avec des réglages français, Excel sépare les colonnes par des points-virgules, que Shows ne lit pas. Ouvrez le fichier dans un éditeur de texte et remplacez les <code>;</code> par des virgules.</li>
      <li><strong>Google Sheets :</strong> Fichier, Télécharger, Valeurs séparées par des virgules.</li>
    </ul>
    <p>Ce sont généralement les dates qui posent problème. Une feuille de calcul exporte souvent une date sous la forme 8/29/2024, quoi que vous ayez tapé. Dans Excel ou Google Sheets, ajoutez une colonne avec <code>=TEXT(B2,&quot;yyyy-mm-dd&quot;)</code>, où B2 est la première date, et recopiez la formule vers le bas. Avec des réglages français, Google Sheets demande un point-virgule (<code>=TEXT(B2;&quot;yyyy-mm-dd&quot;)</code>). Dans Excel en français, la formule s’écrit <code>=TEXTE(B2;&quot;aaaa-mm-jj&quot;)</code>. Copiez cette colonne et collez-la sur les anciennes dates, en valeurs uniquement. La formule est faite pour les dates complètes. Tapez ensuite à la main les dates partielles comme 2014-12, dans des cellules au format texte brut.</p>
    <p>Ouvrez le fichier CSV obtenu dans un éditeur de texte et lisez quelques lignes. Si les dates y commencent par l’année, elles sont correctes.</p>

    <h2>5. Importez-la dans Shows</h2>
    <p>Dans Shows, allez dans Réglages, puis Importer des concerts, et choisissez où se trouve la liste :</p>
    <ul>
      <li><strong>Notes :</strong> collez les lignes et touchez « Trouver les concerts ». Les virgules ne sont pas obligatoires, et l’app lit aussi des formes comme « 5/3/94 Nirvana @ Roseland Ballroom ».</li>
      <li><strong>Feuille de calcul :</strong> choisissez le fichier CSV. Les colonnes artist et date doivent être présentes, mais une date peut être vide. Les dates doivent avoir la forme 2024-08-29, 2024-08 ou 2024. Si votre feuille est courte et que ses dates sont écrites autrement, copiez plutôt les cellules et collez-les sous Notes.</li>
      <li><strong>setlist.fm :</strong> tapez votre nom d’utilisateur pour importer tous les concerts que vous avez marqués « I was there » (j’y étais).</li>
    </ul>
    <p>Rien n’est encore enregistré. Pour l’exemple, Shows affiche sept concerts prêts et un sous À vérifier :</p>
    <ol>
      <li><strong>Relisez ceux qui sont prêts.</strong> Vérifiez l’artiste, la date et le lieu de chacun, et désélectionnez ce qui est faux. Si une ligne collée a une date complète mais pas de lieu, Shows cherche le lieu sur setlist.fm.</li>
      <li><strong>Ouvrez À vérifier.</strong> Vous y trouvez les lignes sans jour exact et celles que l’app n’a pas pu lire. Pour Wilco, elle cherche les concerts du groupe au Riviera en 2014. Choisissez votre soir, ou touchez « Ajouter quand même » pour garder décembre 2014 comme date. L’app ne choisit pas à votre place.</li>
      <li><strong>Regardez les mentions.</strong> « Peut-être déjà dans Shows » signifie qu’il existe un concert de cet artiste qui pourrait être le même. Ces concerts sont désélectionnés au départ.</li>
      <li><strong>Touchez Ajouter.</strong> Tous les concerts sélectionnés sont ajoutés en même temps. Vous avez besoin de Shows Pro pour utiliser l’app.</li>
    </ol>
    <p>L’import reprend les détails des concerts, sans les photos ni les setlists. Ouvrez un concert qui a une date exacte, et Shows cherche sa setlist.</p>

    <h2>6. Vérifiez le résultat</h2>
    <p>Comparez le nombre de concerts dans l’app avec le nombre de lignes de votre liste nettoyée. S’ils diffèrent, regardez d’abord les lignes que vous avez ignorées et les doublons. Ouvrez ensuite le concert le plus ancien, le plus récent et un autre au milieu, et comparez-les avec la note d’origine.</p>
    <p>Gardez l’original. Dana y figure toujours. Ajoutez les personnes et les remarques à chaque concert quand vous avez le temps, en commençant par ceux dont vous vous souvenez le mieux. Pour savoir ce qui vaut la peine d’être noté, voyez le guide « <a href={asset(localHref("fr", "guides/keep-track-of-concerts/"))}>Comment garder une trace des concerts que vous avez vus</a> ».</p>
  </TranslatedGuide>;
}
