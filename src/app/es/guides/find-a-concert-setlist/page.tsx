import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "find-a-concert-setlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="find-a-concert-setlist" lead="Busca en setlist.fm el artista, el año y la ciudad, y revisa la fecha y el recinto antes de confiar en las canciones. El ejemplo es Pearl Jam en Wrigley Field, en Chicago, en 2024, donde tocaron dos noches con setlists muy distintos.">
    <h2>1. Encuentra la página de tu concierto</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> es un sitio gratuito donde los fans registran lo que se tocó en cada concierto. Escribe el artista, el año y la ciudad en el cuadro de búsqueda:</p>
    <p><code>Pearl Jam 2024 Chicago</code></p>
    <p>Lo que buscas es Wrigley Field, y hay dos fechas: el jueves 29 de agosto y el sábado 31 de agosto. Cada noche tiene su propia página. Si no sabes el año, o si la búsqueda no encuentra el concierto, empieza por la guía “<a href={asset(localHref("es", "guides/find-an-old-concert/"))}>Cómo encontrar la fecha y el setlist de un concierto de hace años</a>”.</p>

    <h2>2. Comprueba que sea tu noche</h2>
    <p>Pearl Jam cambia el set todas las noches. Tocaron 26 canciones el jueves y 25 el sábado, y solo siete estuvieron en las dos: Given to Fly, Wreckage, Even Flow, Dark Matter, Porch, Setting Sun y Alive. Si recuerdas Even Flow y Alive, todavía no sabes cuál fue. Con estas sí lo sabrías:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th>Jueves 29 de agosto</th><th><Out href="https://www.setlist.fm/setlist/pearl-jam/2024/wrigley-field-chicago-il-53aa4335.html">Sábado 31 de agosto</Out></th></tr></thead>
      <tbody>
        <tr><th>Abrieron con</th><td>Release</td><td>Garden</td></tr>
        <tr><th>Cerraron con</th><td>Rockin’ in the Free World</td><td>Little Wing</td></tr>
        <tr><th>Solo tocaron esa noche</th><td>Black, Corduroy, Daughter</td><td>Jeremy, Rearviewmirror, Yellow Ledbetter</td></tr>
        <tr><th>Invitados</th><td>Una persona del público cantó Won’t Tell con Eddie Vedder</td><td>Glen Hansard cantó Falling Slowly</td></tr>
      </tbody>
    </table></div>
    <p>Hay dos detalles en estas páginas que pueden confundirte:</p>
    <ul>
      <li><strong>Canciones grabadas.</strong> La página del sábado empieza con Dark Entree y termina con una canción de Tom Waits. Las dos eran grabaciones que sonaron por los altavoces. La primera canción que tocó la banda fue Garden.</li>
      <li><strong>Partes de una canción.</strong> El jueves, Vedder empezó Better Man y luego pasó a Corduroy. Es posible que recuerdes haber oído una canción que no aparece como tocada completa.</li>
    </ul>
    <p>Una playlist de la gira o un “average setlist” (setlist promedio) no sirve para esto. Muestra lo que la banda solía tocar en la gira, que puede ser distinto de lo que tocó en tu noche. Con las bandas que tienen una producción fija es más fácil, porque una noche se parece mucho a la siguiente, pero revisa el encore de todos modos.</p>

    <h2>3. Encuentra las canciones del telonero</h2>
    <p>La página del artista principal solo tiene sus propias canciones. La del sábado sí menciona al otro artista, Glen Hansard, con las 7:00 p. m. como hora de inicio. Su set tiene su propia página con su nombre, el mismo recinto y la misma fecha. Tocó ocho canciones y terminó con Revelate.</p>
    <p>Si la página no menciona a ningún telonero, mira el correo del boleto o el póster, o busca una reseña con el artista, el recinto y la fecha. Después busca al telonero por su nombre.</p>

    <h2>4. Encuentra un set de festival</h2>
    <p>Busca al artista en lugar del festival, porque cada artista tiene su propio setlist. Para Chappell Roan en Lollapalooza, en Chicago, busca <code>Chappell Roan 2024 Chicago</code> y elige el resultado del 1 de agosto de 2024. El recinto es Grant Park, donde se hace el festival. Su set terminó con Pink Pony Club.</p>
    <p>Para un día completo de festival, primero anota los artistas que viste y luego busca cada uno.</p>

    <h2>5. Cuando el setlist está vacío o incompleto</h2>
    <p>Puede haber una página con fecha y recinto pero sin canciones, o que se corte después de las primeras. Si el concierto fue anoche, vuelve a mirar en uno o dos días. Si fue hace más tiempo, reconstruye la lista con pruebas:</p>
    <ol>
      <li><strong>Tus propios videos.</strong> Ordénalos por hora. Cada clip te da una canción y su lugar en el orden.</li>
      <li><strong>Los videos de otras personas.</strong> Busca en YouTube el artista, el recinto y la fecha. Revisa la fecha en la descripción, porque también suelen aparecer clips de la noche anterior.</li>
      <li><strong>Una grabación oficial.</strong> Algunas bandas venden grabaciones de sus conciertos, y la lista de canciones es pública. Las dos noches de Wrigley están <Out href="https://www.nugs.net/live-download-of-pearl-jam-wrigley-field-chicago-il-08-29-2024-mp3-flac-or-online-music-streaming/37007.html">en nugs.net</Out> con todas las canciones en orden.</li>
      <li><strong>Una foto del setlist impreso.</strong> Es lo que la banda tenía planeado. El sábado en Wrigley, dos canciones de la lista escrita no se tocaron.</li>
    </ol>
    <p>Después puedes corregir la página para todos. Inicia sesión en setlist.fm con una cuenta gratuita, abre el concierto, elige “Edit setlist” (editar setlist) y agrega las canciones que puedas respaldar. Cada cambio necesita una fuente, como un enlace a un video o el hecho de que estuviste ahí. Si sabes que se tocó una canción pero no sabes cuál es, escribe <code>@Unknown</code> en esa línea. Si el concierto no tiene página, usa “Add Setlist” (agregar setlist) en la parte de arriba del sitio.</p>
    <p>Si fue un concierto pequeño y no hay videos, anota las canciones de las que tengas certeza y aclara que la lista está incompleta.</p>

    <h2>6. Guárdalo con el concierto</h2>
    <p>Copia las canciones en el lugar donde guardas la fecha y tus fotos, junto con el enlace a la página. La página se puede corregir más adelante, y el enlace te lleva a la versión actual. Para escuchar las canciones en orden, consulta la guía “<a href={asset(localHref("es", "guides/setlist-to-playlist/"))}>Cómo convertir el setlist de un concierto en una playlist de Apple Music o Spotify</a>”.</p>
    <p>En Shows, el setlist llega cuando agregas el concierto. Escribe el artista, el año y la ciudad, y elige tu noche en la lista. Los demás casos funcionan así:</p>
    <ul>
      <li><strong>Todavía no hay setlist.</strong> El concierto se guarda sin él. Mientras no tenga canciones, Shows vuelve a buscar cuando abres el concierto, como máximo una vez al día. Necesita la fecha exacta. También puedes tocar “Agregar canciones manualmente”.</li>
      <li><strong>Un setlist incompleto.</strong> Shows no reemplaza por su cuenta las canciones que ya guardaste. Cuando la página de setlist.fm esté completa, toca “Buscar otro setlist” debajo de las canciones, luego “Importar este setlist”, y confirma. Para corregir una canción tú, toca el lápiz y elige “Editar setlist”.</li>
      <li><strong>Teloneros y festivales.</strong> La página del concierto nombra a los teloneros cuando Ticketmaster o setlist.fm los mencionan, sin sus canciones. Para guardar el setlist de un telonero o un segundo set de festival, agrega a ese artista como un concierto aparte con la misma fecha.</li>
    </ul>
  </TranslatedGuide>;
}
