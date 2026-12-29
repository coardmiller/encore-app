import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "setlist-to-playlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="setlist-to-playlist" lead="Encuentra el concierto en setlist.fm y agrega sus canciones a una playlist nueva en Apple Music o Spotify, en el orden en que se tocaron. El ejemplo es Paul McCartney en el PPG Paints Arena de Pittsburgh el 11 de noviembre de 2025, que tuvo 35 canciones.">
    <h2>1. Abre el setlist correcto</h2>
    <p>En setlist.fm, busca <code>Paul McCartney 2025 Pittsburgh</code>. Hay dos páginas del 11 de noviembre. Una tiene como nombre de gira “VIP soundchecks with ticketed audience” (pruebas de sonido VIP con público con boleto) y muestra lo que tocó en la prueba de sonido. La del concierto es la que dice <Out href="https://www.setlist.fm/setlist/paul-mccartney/2025/ppg-paints-arena-pittsburgh-pa-63456a53.html">Got Back</Out>, donde la primera canción es Help! y la última es The End.</p>
    <p>Si no sabes bien qué noche o qué página es la tuya, empieza por la guía “<a href={asset(localHref("es", "guides/find-a-concert-setlist/"))}>Cómo encontrar el setlist de un concierto al que fuiste</a>”.</p>
    <p>setlist.fm no te hace la playlist. Su página de ayuda y sus preguntas frecuentes no mencionan esa opción, y en julio de 2024 uno de sus administradores escribió que <Out href="https://www.setlist.fm/forum/setlistfm/feature-ideas/enable-setlists-to-become-playlists-73d70ac5">todavía no había una función oficial</Out> para eso. Otras personas han creado herramientas que la hacen a partir de un enlace de setlist.fm. Si usas una, compara el resultado con la página, porque tiene que adivinar qué grabación quieres.</p>

    <h2>2. Mira si el artista ya publicó una</h2>
    <p>Los artistas pueden publicar sus propias <Out href="https://artists.apple.com/support/5466-promote-shows-set-lists">playlists Set List</Out> en Apple Music. Aparecen en la página del artista. McCartney tiene <Out href="https://music.apple.com/us/playlist/paul-mccartneys-got-back-2025-tour-set-list/pl.0d52c48e9b364c68b7e86d26fcaecf10">una de la gira de 2025</Out> con 33 canciones.</p>
    <p>Abarca la gira en general, así que compárala con tu noche. En diciembre de 2026 se diferenciaba de Pittsburgh en tres lugares:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Pittsburgh, en setlist.fm</th><th>Playlist de Apple Music</th><th>Qué cambiar</th></tr></thead>
      <tbody>
        <tr><th>Drive My Car y luego Letting Go</th><td>Letting Go y luego Drive My Car</td><td>Intercámbialas</td></tr>
        <tr><th>Sgt. Pepper’s (Reprise)</th><td>La canción homónima que abre el álbum</td><td>Reemplázala por la Reprise</td></tr>
        <tr><th>Golden Slumbers, Carry That Weight, The End</th><td>Termina después de Golden Slumbers</td><td>Agrega las dos últimas</td></tr>
      </tbody>
    </table></div>
    <p>Haz tu propia copia antes de cambiar algo. Crea una playlist como en el paso 3, luego mantén presionada la playlist del artista, toca Agregar a una playlist y elige la tuya. También es más seguro quedarte con una copia: si un artista elimina una playlist Set List, Apple la quita de las bibliotecas de los oyentes.</p>

    <h2>3. Créala en Apple Music</h2>
    <p>Estos son <Out href="https://support.apple.com/guide/iphone/create-edit-and-delete-playlists-iph21addc265/ios">los pasos de Apple</Out> para el iPhone con iOS 27. Para agregar canciones del catálogo de Apple Music <Out href="https://support.apple.com/en-us/118288">necesitas una suscripción</Out>.</p>
    <ol>
      <li>En la app Música, toca Playlists, toca el botón Nueva playlist y luego toca Crear nueva playlist.</li>
      <li>Escribe un título que incluya la fecha: <code>Paul McCartney, Pittsburgh, 2025-11-11</code>.</li>
      <li>Toca el botón Listo y luego toca Agregar música (Add Music).</li>
      <li>Busca la primera canción, Help!, y toca el botón Agregar. Sigue el setlist en orden.</li>
      <li>Para corregir el orden después, toca la playlist, toca el botón Más y luego Editar. Arrastra el botón Reordenar que está junto a una canción.</li>
    </ol>
    <p>Con tantas canciones, es más fácil en una Mac. En la app Música, elige Archivo, Nuevo, Playlist, y arrastra las canciones a la playlist.</p>

    <h2>4. Créala en Spotify</h2>
    <p>En tu teléfono, según <Out href="https://support.spotify.com/us/article/create-playlists/">los pasos de Spotify</Out>:</p>
    <ol>
      <li>Toca Crear (Create), selecciona Playlist, ponle un nombre y toca Crear.</li>
      <li>Toca “Add to this playlist” (agregar a esta playlist) y busca cada canción.</li>
    </ol>
    <p>Agrega las canciones en el orden en que se tocaron. En un teléfono, solo los usuarios Premium pueden arrastrar las canciones para cambiar el orden. En una computadora, Spotify indica que se pueden arrastrar y no menciona ese límite.</p>
    <p>Cuando un título es común, limita la búsqueda con <Out href="https://support.spotify.com/us/article/search/">las etiquetas de búsqueda de Spotify</Out>:</p>
    <p><code>track:help artist:beatles</code></p>
    <p>Con una cuenta gratuita, la playlist terminada no se reproduce en orden en tu teléfono. Spotify dice que ahí <Out href="https://support.spotify.com/us/article/shuffle-play/">Smart Shuffle siempre está activo</Out>, y eso mezcla el orden y agrega canciones que Spotify recomienda. Con Premium, toca el ícono de reproducción aleatoria hasta desactivarla.</p>

    <h2>5. Las canciones que dan problemas</h2>
    <ul>
      <li><strong>Canciones con otro nombre de artista.</strong> setlist.fm pone al artista original entre paréntesis. La mayor parte de este concierto está marcada como “The Beatles song” (canción de The Beatles) o “Wings song” (canción de Wings), así que es posible que no las encuentres si buscas por Paul McCartney. In Spite of All the Danger aparece con The Quarrymen.</li>
      <li><strong>Covers.</strong> La misma nota te dice de quién es la canción. Busca primero la grabación de tu artista. Si no hay, agrega la original.</li>
      <li><strong>Medleys.</strong> Golden Slumbers, Carry That Weight y The End suenan seguidas en Abbey Road y son tres pistas separadas. Agrega las tres, en orden. En Apple Music, ve a Configuración, Apps, Música, y desactiva <Out href="https://support.apple.com/en-us/105067">Transición entre canciones</Out> para que no las mezcle a su manera. En Spotify, busca en Settings and privacy (configuración y privacidad), Playback (reproducción), y activa Gapless playback (reproducción sin pausas).</li>
      <li><strong>Partes de una canción.</strong> Let Me Roll It terminó con un fragmento de Foxy Lady, de The Jimi Hendrix Experience. En la página aparece como una nota, así que no necesita su propia pista. Omite también la Intro que está al principio de la página; por eso 36 líneas se convierten en 35 canciones.</li>
      <li><strong>Varias versiones de una canción.</strong> Apple Music tiene Carry That Weight en versión remasterizada y en una mezcla de 2019, por ejemplo. Sirve cualquiera de las dos. Antes de agregarla, revisa si el título tiene palabras como “Take 3” (toma 3) o “Live” (en vivo).</li>
      <li><strong>Canciones inéditas.</strong> En Pittsburgh no hubo ninguna. Si en tu concierto hubo una, todavía no hay nada oficial que agregar. Escribe su nombre y su posición en tus notas, y vuelve a buscar cuando salga el próximo álbum del artista.</li>
    </ul>

    <h2>6. Versiones en vivo o de estudio</h2>
    <p>Las versiones de estudio son más fáciles de encontrar y cubren casi todo. Si quieres algo más parecido al concierto, busca el título con la palabra “live”. En Apple Music, <em>Good Evening New York City</em>, de McCartney, grabado en Citi Field en 2009, tiene versiones en vivo de muchas de estas canciones, entre ellas Drive My Car, Got to Get You Into My Life, Let Me Roll It, Blackbird, Jet, Band on the Run, Let It Be, Live and Let Die y Hey Jude.</p>
    <p>Esas son de otra noche y con otro público. Para escuchar tu propio concierto, el artista tendría que haber publicado una grabación de esa noche. Además, si mezclas pistas en vivo y de estudio, los aplausos aparecen y desaparecen, así que tal vez prefieras hacer dos playlists.</p>

    <h2>7. Revísala y guárdala</h2>
    <p>Compara la cantidad de canciones con el setlist. En Pittsburgh deben ser 35. Después lee las dos listas una vez de arriba abajo y fíjate sobre todo en el encore, porque ahí estaban dos de las tres diferencias del paso 2.</p>
    <p>En Shows, el setlist se guarda con el concierto cuando setlist.fm lo tiene. Puedes reproducir las canciones con Apple Music, que requiere su propia suscripción, o buscarlas en Spotify.</p>
  </TranslatedGuide>;
}
