import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "keep-track-of-concerts");

export default function Page() {
  return <TranslatedGuide lang="es" slug="keep-track-of-concerts" lead="Si fue un concierto grande, la fecha, el recinto y el setlist están en setlist.fm y puedes consultarlos años después. Con quién fuiste, tus fotos y lo que pasó esa noche no quedan registrados en ningún lado, así que anótalos a la mañana siguiente.">
    <h2>Lo que nadie más va a registrar por ti</h2>
    <ul>
      <li><strong>Con quién fuiste.</strong> Nombres completos. Dentro de diez años, “fui con Sam” no te va a decir cuál Sam.</li>
      <li><strong>Tres fotos, elegidas esa misma semana.</strong> Todavía puedes distinguir cuáles son buenas. Más adelante serán cuarenta fotos casi idénticas de un escenario, mezcladas con todo lo demás que fotografiaste ese mes.</li>
      <li><strong>Una línea sobre lo que pasó.</strong> Escribe lo que un setlist no puede mostrar: el invitado que subió al escenario, la lluvia, la canción que pararon y volvieron a empezar, desde dónde lo viste. Omite “gran concierto”, porque no te va a recordar nada.</li>
      <li><strong>El telonero.</strong> La página del setlist del artista principal casi nunca lo menciona, y los teloneros son lo más difícil de recuperar de una noche.</li>
      <li><strong>Qué noche fue.</strong> Cuando una banda toca dos o tres noches seguidas en el mismo recinto, las páginas se ven casi iguales. Con el día de la semana basta para distinguirlas.</li>
    </ul>

    <h2>Lo que puedes consultar después</h2>
    <p>En una gira grande, otros fans registran la fecha, el recinto, el nombre de la gira y el setlist completo en <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a>, muchas veces antes de la mañana siguiente. No hace falta que escribas los títulos de veinte canciones.</p>
    <p>Es posible que un concierto en un club, una banda local o el set de un telonero nunca aparezcan en ningún lado. En esos casos, anota también la fecha y las canciones que reconociste.</p>

    <h2>Cuándo hacerlo</h2>
    <p>A la mañana siguiente. En ese momento te toma unos dos minutos, el setlist normalmente ya está publicado y todavía sabes qué fotos vale la pena guardar. Un mes después, la mayoría de la gente recuerda el artista, el recinto y poco más.</p>

    <h2>Dónde guardarlo</h2>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th></th><th>Notas o una hoja de cálculo</th><th>setlist.fm</th><th>Un sitio web de historial de conciertos</th><th>Shows</th></tr></thead>
      <tbody>
        <tr><th>Costo</th><td>Gratis</td><td>Gratis</td><td>Gratis, con planes de pago</td><td>Se descarga gratis; necesitas Pro para usarla</td></tr>
        <tr><th>Setlists</th><td>Los escribes tú</td><td>Sí, es la fuente</td><td>Sí</td><td>Se importan de setlist.fm</td></tr>
        <tr><th>Tus fotos</th><td>Guardadas en otro lado</td><td>No</td><td>Sí</td><td>Sí, y también videos</td></tr>
        <tr><th>Estadísticas</th><td>Solo las que tú hagas</td><td>Sí</td><td>Sí</td><td>Sí, con un mapa y un resumen del año</td></tr>
        <tr><th>Cuenta</th><td>No</td><td>Sí</td><td>Sí</td><td>No</td></tr>
        <tr><th>Dónde está</th><td>En tu propio archivo</td><td>En su sitio web</td><td>En su sitio web y sus apps</td><td>En tu iPhone y tu iCloud</td></tr>
      </tbody>
    </table></div>
    <ul>
      <li><strong>Una nota o una hoja de cálculo</strong> te sirve si solo quieres una lista simple, y el archivo se podrá leer pase lo que pase con cualquier app. Usa una fila por concierto y escribe la fecha empezando por el año (2010-08-05) para que la lista se ordene sola.</li>
      <li><strong>setlist.fm</strong> te sirve si lo que te importa son las canciones. Inicia sesión y presiona “I was there” (estuve ahí) en la página de un concierto. El límite es que solo puedes marcar conciertos que tengan página, así que si falta uno, primero tienes que agregarlo tú.</li>
      <li><strong>Un sitio web de historial de conciertos</strong> te sirve si ya tienes una lista larga en algún lado. El sitio de la tabla importa desde setlist.fm, Songkick y hojas de cálculo.</li>
      <li><strong>Shows</strong> te sirve si quieres las fotos y el setlist juntos en tu teléfono, sin cuenta y sin perfil público. Solo está disponible para iPhone.</li>
    </ul>
    <p>Bandsintown y Songkick hacen otra cosa: te avisan cuando los artistas que te gustan van a tu ciudad.</p>

    <h2>Cómo ponerte al día con los conciertos que nunca anotaste</h2>
    <p>Empieza con una lista de conciertos y agrega las fechas después. Si vas por orden de fecha, te detienes en el primer concierto que no logras ubicar.</p>
    <ol>
      <li><strong>Haz la lista de memoria, por lugar.</strong> Repasa las ciudades donde has vivido y los recintos de cada una. Es más fácil recordar un concierto por el recinto que por el año. Escribe solo el artista y el recinto.</li>
      <li><strong>Agrega a las personas.</strong> Pregúntale a cada amigo con el que ibas a conciertos qué vieron juntos. Casi siempre aparecen conciertos que habías olvidado.</li>
      <li><strong>Deja que tu teléfono agregue más.</strong> En Fotos, en el iPhone, busca <code>concierto</code> y luego la ciudad de cada recinto. En tu correo, busca los nombres de los vendedores de boletos que has usado. Las búsquedas exactas están en la guía “<a href={asset(localHref("es", "guides/find-your-past-concerts/"))}>Cómo saber a qué conciertos has ido</a>”.</li>
      <li><strong>Ahora busca las fechas,</strong> de diez en diez. El método está en la guía “<a href={asset(localHref("es", "guides/find-an-old-concert/"))}>Cómo encontrar la fecha y el setlist de un concierto de hace años</a>”.</li>
      <li><strong>Deja los huecos.</strong> Un concierto con la fecha “¿primavera de 2009?” también va en la lista. Marca que es una suposición para corregirla después.</li>
    </ol>

    <h2>Cómo hacerlo en Shows</h2>
    <ol>
      <li>Toca el botón de más (+) y escribe a quién viste, y luego dónde o cuándo, por ejemplo un año y una ciudad.</li>
      <li>Elige el concierto de la lista. Trae la fecha y el recinto, y también el setlist si setlist.fm lo tiene. Si el concierto no aparece, ingrésalo tú.</li>
      <li>Agrega tus tres fotos o videos, con quién fuiste y tu línea.</li>
    </ol>
    <p>También puedes empezar con una foto de esa noche. Shows lee cuándo y dónde se tomó y busca un concierto que coincida.</p>
  </TranslatedGuide>;
}
