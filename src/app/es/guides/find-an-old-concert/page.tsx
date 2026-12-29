import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "find-an-old-concert");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="find-an-old-concert" lead="Si recuerdas la banda, la ciudad y más o menos el año, casi siempre puedes encontrar la noche exacta. El ejemplo de toda la guía es Arcade Fire en Nueva York en 2010.">
    <h2>1. Busca en setlist.fm con tres datos simples</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out> es un sitio gratuito donde los fans registran lo que se tocó en cada concierto. En el cuadro de búsqueda puedes usar palabras comunes, así que escribe el artista, el año y la ciudad:</p>
    <p><code>Arcade Fire 2010 New York</code></p>
    <p>Esa búsqueda da cuatro resultados:</p>
    <ul>
      <li>13 de noviembre de 2010: Saturday Night Live</li>
      <li>12 de agosto de 2010: The Daily Show</li>
      <li>5 de agosto de 2010: Madison Square Garden</li>
      <li>4 de agosto de 2010: Madison Square Garden</li>
    </ul>
    <p>Las presentaciones en televisión aparecen como conciertos, así que ignora las dos primeras. Las otras dos son en el mismo recinto en noches consecutivas. La búsqueda encontró la semana, pero todavía falta saber la noche.</p>

    <h3>Si la búsqueda simple no lo encuentra</h3>
    <ul>
      <li><strong>No sabes bien el año.</strong> Abre la página del artista, elige “Show filter options” (mostrar opciones de filtro) y usa el menú Year (año). Cada año muestra cuántos conciertos tiene, y un segundo menú filtra por recinto.</li>
      <li><strong>Recuerdas el recinto, pero no el año.</strong> Abre la página del recinto y elige el artista en el menú “All Artists” (todos los artistas). No intentes recorrer la lista completa: solo el Madison Square Garden tiene unos 7,000 setlists.</li>
      <li><strong>Necesitas un rango de fechas.</strong> La <Out href="https://www.setlist.fm/search/advanced">búsqueda avanzada</Out> no tiene un campo para el año. Pon From (desde) en el 1 de enero y To (hasta) en el 31 de diciembre del año que buscas. Tampoco tiene un campo para el estado, así que busca por ciudad.</li>
    </ul>

    <h2>2. Averigua a cuál de las noches fuiste</h2>
    <p>Abre los dos setlists lado a lado. En las dos noches del Madison Square Garden:</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-43d5bf87.html">Miércoles 4 de agosto</Out></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-33d5b859.html">Jueves 5 de agosto</Out></th></tr></thead>
      <tbody>
        <tr><th>Abrieron con</th><td>Ready to Start</td><td>Ready to Start</td></tr>
        <tr><th>Cerraron con</th><td>Wake Up</td><td>Wake Up</td></tr>
        <tr><th>Solo tocaron esa noche</th><td>Half Light II (No Celebration)</td><td>Empty Room</td></tr>
        <tr><th>El encore empezó con</th><td>Keep the Car Running</td><td>Neighborhood #1 (Tunnels)</td></tr>
        <tr><th>Notas en la página</th><td></td><td>Se transmitió en vivo por YouTube; la banda volvió a empezar Sprawl II</td></tr>
      </tbody>
    </table></div>
    <p>Las dos noches abrieron y cerraron con las mismas canciones, y también coincide casi todo lo del medio. Las canciones solo resuelven la duda si recuerdas con claridad alguna de las diferencias. Por lo general necesitas algo que tenga fecha. En orden, de lo que más suele funcionar a lo que menos:</p>
    <ol>
      <li><strong>Una foto de esa noche.</strong> En Fotos, en el iPhone, toca Buscar y escribe la ciudad, un mes y un año, como <code>agosto de 2010</code>, o <code>concierto</code>. Abre una foto y desliza hacia arriba para ver la fecha, la hora y un mapa. Ten en cuenta que una foto tomada después de la medianoche lleva la fecha del día siguiente. Si la búsqueda no la encuentra, prueba las otras formas de la guía “<a href={asset(localHref("es", "guides/find-concert-photos-on-iphone/"))}>Cómo encontrar tus fotos y videos de conciertos en el iPhone</a>”.</li>
      <li><strong>El correo del boleto.</strong> En Gmail, busca <code>from:ticketmaster (subject:tickets OR subject:order OR subject:confirmation) before:2011/01/01</code> y cambia el vendedor y el año. La fecha en que llegó el correo es el día en que compraste el boleto. La fecha del concierto está dentro del correo.</li>
      <li><strong>El día de la semana.</strong> Los resultados de búsqueda solo muestran la fecha, así que averigua qué día cayó. Si recuerdas que fuiste directo del trabajo y que no tenías nada a la mañana siguiente, un jueves encaja mejor que un miércoles.</li>
      <li><strong>La persona con la que fuiste.</strong> Pídele que haga la misma búsqueda de fotos. Es posible que su fototeca llegue más atrás que la tuya.</li>
      <li><strong>Tu cuenta de boletos.</strong> En Ticketmaster, inicia sesión y abre My Tickets (mis boletos). Los pedidos antiguos a veces aparecen y a veces no, así que prueba primero con el correo.</li>
      <li><strong>Apple Wallet.</strong> Si el boleto estaba en Wallet, toca el botón Más y luego Vencidos. Para guardar lo que encuentres ahí, consulta la guía “<a href={asset(localHref("es", "guides/keep-a-digital-concert-ticket/"))}>Cómo guardar un boleto digital de concierto como recuerdo</a>”.</li>
    </ol>
    <p>Para esto se suele recomendar Timeline, el historial de recorridos de Google Maps. Rara vez ayuda: está desactivado a menos que lo hayas activado, y borra todo lo que tenga más de 3, 18 o 36 meses a menos que hayas desactivado esa opción.</p>

    <h2>3. Si el concierto no está en setlist.fm</h2>
    <p>Lo que más suele faltar son los recintos pequeños, los teloneros y los conciertos más antiguos. Prueba con esto:</p>
    <ul>
      <li><strong>Songkick.</strong> En la página del artista, elige “Show all past events” (mostrar todos los eventos pasados). Muestra fechas y recintos sin canciones, del más reciente al más antiguo. No hay menú de años, así que tienes que ir pasando páginas hasta el año que buscas.</li>
      <li><strong>Una reseña.</strong> Busca el artista, el recinto y el año juntos. Los periódicos locales y los sitios de música reseñaban los conciertos más grandes con la fecha en la primera línea. Además, las reseñas suelen nombrar al telonero, algo que la página del setlist del artista principal casi nunca hace.</li>
      <li><strong>La página del telonero.</strong> Si recuerdas quién abrió, búscalo a él. Una banda pequeña tiene muchos menos conciertos que revisar.</li>
    </ul>
    <p>Si encuentras la fecha en otro lado, puedes agregar el concierto a setlist.fm con una cuenta gratuita, usando “Add setlist” (agregar setlist). Piden las canciones que de verdad se tocaron, no las que supones que se tocaron.</p>
    <p>Si no encuentras nada, guarda el concierto de todos modos con el mes y el año que creas correctos, y escribe en tus notas que la fecha es una suposición. Puedes corregirla si la encuentras más adelante.</p>

    <h2>4. Guarda lo que encontraste</h2>
    <p>Guarda la fecha, el recinto, las canciones y cómo averiguaste qué noche fue. Dónde guardarlo se explica en la guía “<a href={asset(localHref("es", "guides/keep-track-of-concerts/"))}>Cómo llevar un registro de los conciertos a los que has ido</a>”.</p>
    <p>Shows hace el paso 1 dentro de la app. Escribe el artista y luego un año y una ciudad, y te muestra los conciertos que coinciden, con sus fechas y recintos. Elige el tuyo y el setlist se agrega con él si setlist.fm lo tiene. También puedes empezar con una foto de esa noche: Shows lee cuándo y dónde se tomó y busca un concierto que coincida, y así queda resuelta también la duda entre las dos noches.</p>
  </TranslatedGuide>;
}
