import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("fr", "setlist-to-playlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="fr" slug="setlist-to-playlist" lead="Trouvez le concert sur setlist.fm, puis ajoutez ses morceaux à une nouvelle playlist dans Apple Music ou Spotify, dans l’ordre où ils ont été joués. L’exemple est Paul McCartney au PPG Paints Arena de Pittsburgh, le 11 novembre 2025, un concert de 35 morceaux.">
    <h2>1. Ouvrez la bonne setlist</h2>
    <p>Sur setlist.fm, cherchez <code>Paul McCartney 2025 Pittsburgh</code>. Il y a deux pages pour le 11 novembre. L’une porte le nom de tournée « VIP soundchecks with ticketed audience » (balances VIP devant un public muni de billets) et répertorie ce qu’il a joué pendant les balances. La page du concert est celle qui porte la mention <Out href="https://www.setlist.fm/setlist/paul-mccartney/2025/ppg-paints-arena-pittsburgh-pa-63456a53.html">Got Back</Out>, où le premier morceau est Help! et le dernier The End.</p>
    <p>Si vous ne savez pas quel soir ou quelle page est la bonne, commencez par le guide « <a href={asset(localHref("fr", "guides/find-a-concert-setlist/"))}>Comment trouver la setlist d’un concert que vous avez vu</a> ».</p>
    <p>setlist.fm ne crée pas la playlist pour vous. Sa page d’aide et sa FAQ n’en parlent pas, et en juillet 2024, l’un de ses administrateurs a écrit qu’il n’y avait <Out href="https://www.setlist.fm/forum/setlistfm/feature-ideas/enable-setlists-to-become-playlists-73d70ac5">toujours pas de fonction officielle</Out> pour cela. D’autres personnes ont créé des outils qui le font à partir d’un lien setlist.fm. Si vous en utilisez un, comparez le résultat avec la page, car l’outil doit deviner quel enregistrement vous voulez.</p>

    <h2>2. Regardez si l’artiste en a déjà publié une</h2>
    <p>Les artistes peuvent publier leurs propres <Out href="https://artists.apple.com/support/5466-promote-shows-set-lists">playlists « Set List »</Out> sur Apple Music. Elles apparaissent sur la page de l’artiste. McCartney en a <Out href="https://music.apple.com/us/playlist/paul-mccartneys-got-back-2025-tour-set-list/pl.0d52c48e9b364c68b7e86d26fcaecf10">une pour la tournée 2025</Out>, avec 33 morceaux.</p>
    <p>Elle couvre la tournée dans son ensemble, donc comparez-la avec votre soirée. En décembre 2026, elle différait du concert de Pittsburgh en trois endroits :</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Pittsburgh, sur setlist.fm</th><th>Playlist Apple Music</th><th>Ce qu’il faut changer</th></tr></thead>
      <tbody>
        <tr><th>Drive My Car, puis Letting Go</th><td>Letting Go, puis Drive My Car</td><td>Inversez-les</td></tr>
        <tr><th>Sgt. Pepper’s (Reprise)</th><td>Le morceau-titre qui ouvre l’album</td><td>Remplacez-le par la version Reprise</td></tr>
        <tr><th>Golden Slumbers, Carry That Weight, The End</th><td>S’arrête après Golden Slumbers</td><td>Ajoutez les deux derniers</td></tr>
      </tbody>
    </table></div>
    <p>Faites votre propre copie avant de changer quoi que ce soit. Créez une playlist comme à l’étape 3, puis maintenez le doigt sur la playlist de l’artiste, touchez Ajouter à une playlist et choisissez la vôtre. Il est aussi plus sûr de garder une copie : si un artiste supprime une Set List, Apple la retire de la bibliothèque des auditeurs.</p>

    <h2>3. Créez-la dans Apple Music</h2>
    <p>Voici les <Out href="https://support.apple.com/guide/iphone/create-edit-and-delete-playlists-iph21addc265/ios">étapes d’Apple</Out> pour l’iPhone avec iOS 27. Pour ajouter des morceaux du catalogue Apple Music, il <Out href="https://support.apple.com/en-us/118288">faut un abonnement</Out>.</p>
    <ol>
      <li>Dans l’app Musique, touchez Playlists, touchez le bouton Nouvelle playlist, puis Créer une playlist.</li>
      <li>Tapez un titre qui contient la date : <code>Paul McCartney, Pittsburgh, 2025-11-11</code>.</li>
      <li>Touchez le bouton OK, puis Ajouter de la musique (Add Music).</li>
      <li>Cherchez le premier morceau, Help!, et touchez le bouton Ajouter. Descendez la setlist dans l’ordre.</li>
      <li>Pour corriger l’ordre plus tard, touchez la playlist, touchez le bouton Plus, puis Modifier. Faites glisser le bouton Réorganiser à côté d’un morceau.</li>
    </ol>
    <p>Avec autant de morceaux, c’est plus facile sur un Mac. Dans l’app Musique, choisissez Fichier, Nouveau, Playlist, puis faites glisser les morceaux dessus.</p>

    <h2>4. Créez-la dans Spotify</h2>
    <p>Sur votre téléphone, en suivant les <Out href="https://support.spotify.com/us/article/create-playlists/">étapes de Spotify</Out> :</p>
    <ol>
      <li>Touchez « Create » (créer), sélectionnez « Playlist », donnez-lui un nom et touchez « Create ».</li>
      <li>Touchez « Add to this playlist » (ajouter à cette playlist) et cherchez chaque morceau.</li>
    </ol>
    <p>Ajoutez les morceaux dans l’ordre où ils ont été joués. Sur un téléphone, seuls les abonnés Premium peuvent faire glisser les morceaux pour changer l’ordre. Sur un ordinateur, Spotify indique qu’on peut les faire glisser, sans mentionner cette limite.</p>
    <p>Quand un titre est courant, affinez la recherche avec les <Out href="https://support.spotify.com/us/article/search/">filtres de recherche de Spotify</Out> :</p>
    <p><code>track:help artist:beatles</code></p>
    <p>Avec un compte gratuit, la playlist terminée ne sera pas lue dans l’ordre sur votre téléphone. Spotify indique que <Out href="https://support.spotify.com/us/article/shuffle-play/">Smart Shuffle y est toujours activé</Out>. Cette fonction mélange l’ordre et ajoute des morceaux recommandés. Avec Premium, touchez l’icône de lecture aléatoire jusqu’à ce que la lecture aléatoire soit désactivée.</p>

    <h2>5. Les morceaux qui posent problème</h2>
    <ul>
      <li><strong>Les morceaux sous un autre nom.</strong> setlist.fm indique l’artiste d’origine entre parenthèses. L’essentiel de ce concert porte la mention « The Beatles song » (morceau des Beatles) ou « Wings song » (morceau des Wings), donc une recherche sous Paul McCartney peut passer à côté. In Spite of All the Danger est répertorié sous The Quarrymen.</li>
      <li><strong>Les reprises.</strong> La même mention vous dit de qui est le morceau. Cherchez d’abord un enregistrement de votre artiste. S’il n’y en a pas, ajoutez l’original.</li>
      <li><strong>Les medleys.</strong> Golden Slumbers, Carry That Weight et The End s’enchaînent sur Abbey Road et sont trois pistes distinctes. Ajoutez les trois, dans l’ordre. Pour Apple Music, allez dans Réglages, Apps, Musique, et désactivez <Out href="https://support.apple.com/en-us/105067">Transition entre les morceaux</Out> pour que l’app ne les enchaîne pas à sa façon. Dans Spotify, regardez sous « Settings and privacy » (paramètres et confidentialité), « Playback » (lecture), et activez « Gapless playback » (lecture sans blanc entre les morceaux).</li>
      <li><strong>Les extraits de morceaux.</strong> Let Me Roll It s’est terminé par un passage de Foxy Lady de The Jimi Hendrix Experience. La page l’indique dans une note, donc il n’a pas besoin de sa propre piste. Laissez aussi de côté l’Intro en haut de la page, ce qui explique que 36 lignes deviennent 35 morceaux.</li>
      <li><strong>Plusieurs versions d’un même morceau.</strong> Apple Music propose par exemple Carry That Weight en version remasterisée et dans un mix de 2019. Les deux conviennent. Vérifiez que le titre ne contient pas de mots comme « Take 3 » (prise 3) ou « Live » avant de l’ajouter.</li>
      <li><strong>Les inédits.</strong> Il n’y en avait pas à Pittsburgh. S’il y en avait un à votre concert, il n’existe encore rien d’officiel à ajouter. Notez son nom et sa place dans la setlist, et cherchez à nouveau à la sortie du prochain album de l’artiste.</li>
    </ul>

    <h2>6. Versions live ou studio</h2>
    <p>Les versions studio sont plus faciles à trouver et couvrent presque tout. Pour vous rapprocher du concert, cherchez le titre avec le mot « live ». Sur Apple Music, <em>Good Evening New York City</em> de McCartney, enregistré à Citi Field en 2009, contient des versions live de beaucoup de ces morceaux, dont Drive My Car, Got to Get You Into My Life, Let Me Roll It, Blackbird, Jet, Band on the Run, Let It Be, Live and Let Die et Hey Jude.</p>
    <p>Elles viennent d’un autre soir, avec un autre public. Pour votre propre concert, il faudrait que l’artiste en ait publié un enregistrement. Si vous mélangez des versions live et studio, les applaudissements vont et viennent, donc vous préférerez peut-être faire deux playlists.</p>

    <h2>7. Vérifiez-la et gardez-la</h2>
    <p>Comparez le nombre de morceaux avec la setlist. Pour Pittsburgh, il doit y en avoir 35. Relisez ensuite les deux listes une fois, en regardant surtout le rappel, car deux des trois différences de l’étape 2 s’y trouvaient.</p>
    <p>Dans Shows, la setlist est enregistrée avec le concert lorsque setlist.fm en a une. Vous pouvez écouter les morceaux avec Apple Music, qui nécessite son propre abonnement, ou les chercher sur Spotify.</p>
  </TranslatedGuide>;
}
