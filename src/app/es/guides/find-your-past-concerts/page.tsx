import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "find-your-past-concerts");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="find-your-past-concerts" lead="Primero busca en tu correo los pedidos de boletos y después revisa tus fotos para encontrar los conciertos que pagó otra persona. El ejemplo sigue un concierto, Billie Eilish en el Madison Square Garden el 17 de octubre de 2024, por todos los lugares donde podría aparecer. El fan es inventado; el concierto y las fechas son reales.">
    <p>Abre una nota y agrega una línea por cada cosa que encuentres: artista, recinto, fecha y dónde la encontraste. Por ahora, deja en blanco lo que falte.</p>

    <h2>1. Busca en tu correo</h2>
    <p>En Gmail, empieza con un vendedor y un año:</p>
    <p><code>from:ticketmaster after:2024/01/01 before:2025/01/01 <span style={{ whiteSpace: "nowrap" }}>-category:promotions</span></code></p>
    <p>La última parte excluye lo que Gmail clasificó en Promociones (Promotions), que es donde suelen llegar los correos de publicidad. En el ejemplo, busca un pedido de alrededor de mayo de 2024. La venta general de los conciertos del Madison Square Garden abrió el 3 de mayo, más de cinco meses antes del concierto. Abre el correo y copia la fecha del concierto que aparece adentro.</p>
    <p>Cambia el año y repite. Después haz estas búsquedas:</p>
    <ul>
      <li><code>from:axs</code>: pedidos de AXS. AXS indica que sus boletos electrónicos llegan desde <code>guestservices@boxoffice.axs.com</code>.</li>
      <li><code>from:ticketmaster transfer</code>: boletos que te envió un amigo. El correo del pedido le llegó a esa persona. Una transferencia también puede llegar por mensaje de texto o WhatsApp, así que revisa también tus mensajes.</li>
      <li><code>&quot;Madison Square Garden&quot;</code>: un recinto al que vas seguido. Así encuentras vendedores que habías olvidado y correos de amigos haciendo planes.</li>
      <li><code>in:anywhere from:ticketmaster</code>: todos los correos de Ticketmaster, incluidos los de Spam y Papelera (Trash). De otro modo, Gmail los deja fuera.</li>
    </ul>
    <p>Si un año que recuerdas bien no da resultados, quita <code>-category:promotions</code> y prueba de nuevo, por si Gmail guardó el pedido ahí. Después prueba <code>from:</code> con los otros vendedores que has usado, como SeatGeek, StubHub o la taquilla del recinto.</p>
    <p>En Mail, la app de correo de Apple, en el iPhone, toca el campo de búsqueda y escribe <code>Ticketmaster order</code>. Elige todos los buzones arriba de los resultados y usa las opciones Antes (Before) y Después (After) para revisar un año a la vez. Apple no indica que los códigos de Gmail de arriba funcionen en Mail, así que aquí escribe palabras simples.</p>
    <p>Repite esto en todas las direcciones con las que has comprado boletos, incluida una antigua de la escuela o del trabajo si todavía puedes abrirla.</p>

    <h2>2. Revisa tus cuentas de boletos</h2>
    <p>Un pedido cuyo correo borraste puede seguir en tu cuenta. Las páginas de ayuda de estos dos vendedores no dicen cuántos años atrás llega la lista.</p>
    <ul>
      <li><strong>Ticketmaster.</strong> Inicia sesión y selecciona My Tickets (mis boletos). Toma el artista, el recinto y la fecha del pedido mismo, porque los recibos dejan de estar disponibles cuando pasan más de 90 días del evento.</li>
      <li><strong>AXS.</strong> Inicia sesión en AXS.com y haz clic en “Your Tickets” (tus boletos), o toca el ícono de boleto en la parte de abajo de la app. Para los pedidos anteriores, inicia sesión en AXS.com y haz clic en Orders (pedidos), donde aparecen tus transacciones de boletos. Algunos recintos tienen su propia página de cuenta de AXS, y el enlace está en el correo de confirmación.</li>
      <li><strong>Live Nation.</strong> Para los boletos que ya compraste, su <Out href="https://help.livenation.com/hc/en-us/articles/36339509492369">página de ayuda</Out> te envía a la empresa que los vendió. Busca ahí.</li>
    </ul>
    <p>Una cuenta solo muestra los pedidos hechos con la dirección de correo con la que iniciaste sesión. Un boleto que un amigo te transfirió y que aceptaste también está en tu cuenta, y es posible que Ticketmaster muestre su precio como $0. Si tu amigo guardó los dos boletos en su teléfono, en tu cuenta no hay rastro de esa noche. Para StubHub y SeatGeek, los pedidos como invitado y los pedidos que no aparecen, consulta la guía “<a href={asset(localHref("es", "guides/see-past-ticketmaster-orders/"))}>Cómo ver tus pedidos anteriores en Ticketmaster, AXS, StubHub y SeatGeek</a>”.</p>

    <h2>3. Revisa tus fotos</h2>
    <p>En Fotos, en el iPhone, toca el botón Buscar y escribe <code>concierto</code>. Toca el botón Ordenar y filtrar y luego Fecha de captura, para que los resultados salgan en el orden en que se tomaron. Recórrelos y detente en cada escenario nuevo. Para revisar un mes, prueba con la ciudad y el mes: <code>Nueva York octubre de 2024</code>. Si no encuentra nada, busca solo el mes.</p>
    <p>Después usa el mapa, que es más rápido para un recinto al que has ido muchas veces:</p>
    <ol>
      <li>Toca Fototeca, toca el botón Ordenar y filtrar y luego toca Mostrar mapa.</li>
      <li>Separa los dedos para acercarte al recinto. En el ejemplo es el Madison Square Garden, encima de Penn Station, en Manhattan.</li>
      <li>Toca la miniatura que está sobre el edificio para ver todo lo que tomaste ahí, sin importar el año.</li>
      <li>Abre una foto de cada noche y desliza hacia arriba para ver la fecha.</li>
    </ol>
    <p>Si es una arena, es normal que salga algo de básquetbol y hockey en los resultados. Las fotos guardadas sin ubicación no aparecen en el mapa. Cómo encontrarlas se explica en la guía “<a href={asset(localHref("es", "guides/find-concert-photos-on-iphone/"))}>Cómo encontrar tus fotos y videos de conciertos en el iPhone</a>”.</p>

    <h2>4. Prueba con tu calendario y tus estados de cuenta</h2>
    <p>En la app Calendario del iPhone, toca el botón Buscar y escribe un recinto o la palabra <code>boletos</code>. Busca en los títulos, las ubicaciones, las notas y las personas invitadas.</p>
    <p>Si usas Gmail, busca también en Google Calendar. Puede agregar un evento cuando llega la confirmación de un boleto, con un enlace al correo. Esta opción está desactivada de forma predeterminada en el Reino Unido, el Espacio Económico Europeo, Suiza y Japón.</p>
    <p>Deja los estados de cuenta para el final. Busca <code>Ticketmaster</code> o <code>AXS</code> en el sitio web de tu banco. El texto que aparece en el estado de cuenta varía, y un cargo te dice qué día pagaste sin nombrar al artista. Usa ese día para volver a tu correo. Si hay un cargo del 3 de mayo de 2024, busca en Gmail todo lo que haya alrededor de esa fecha:</p>
    <p><code>after:2024/05/01 before:2024/05/06 tickets</code></p>

    <h2>5. Conviértelo en una lista con fechas</h2>
    <p>Ahora vas a tener varias líneas de la misma noche. En el ejemplo:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Dónde apareció</th><th>Qué dice</th><th>Qué te sirve</th></tr></thead>
      <tbody>
        <tr><th>Correo del pedido</th><td>Enviado el 3 de mayo de 2024, para el 17 de octubre</td><td>El artista, el recinto y la fecha del concierto</td></tr>
        <tr><th>Fotos</th><td>41 fotos, 17 de octubre, de 8:15 p. m. a 10:40 p. m.</td><td>Estuviste ahí</td></tr>
        <tr><th>Estado de cuenta</th><td>Un cargo en mayo</td><td>Nada más, porque ya encontraste el correo</td></tr>
      </tbody>
    </table></div>
    <p>Todo eso se convierte en una línea, con la fecha empezando por el año para que la lista se ordene bien:</p>
    <p><code>Billie Eilish, 2024-10-17, Madison Square Garden, New York</code></p>
    <p>Después resuelve las líneas que no coinciden:</p>
    <ul>
      <li><strong>Hay boleto y no hay fotos.</strong> Es posible que lo hayas vendido, que te hayas enfermado o que te hayan devuelto el dinero. Busca el nombre del artista en tu correo y mira qué llegó después del pedido.</li>
      <li><strong>Hay fotos y no hay boleto.</strong> Lo compró otra persona. Pídele que busque el pedido en su correo.</li>
      <li><strong>Varias noches seguidas.</strong> Billie Eilish tocó en el Madison Square Garden el 16, el 17 y el 18 de octubre. Compara la fecha con la del boleto. Una foto tomada después de la medianoche lleva la fecha del día siguiente y puede hacerte creer que fue otra noche.</li>
      <li><strong>Hay artista y no hay fecha.</strong> Usa la guía “<a href={asset(localHref("es", "guides/find-an-old-concert/"))}>Cómo encontrar la fecha y el setlist de un concierto de hace años</a>”.</li>
    </ul>
    <p>Los boletos de papel, los que pagaste en efectivo en la entrada y las noches de antes de que tuvieras un teléfono con cámara pueden no dejar nada que buscar. Para esos, haz la lista de memoria por recinto, como se explica en la guía “<a href={asset(localHref("es", "guides/keep-track-of-concerts/"))}>Cómo llevar un registro de los conciertos a los que has ido</a>”.</p>

    <h2>Cómo hacerlo en Shows</h2>
    <p>Pega la lista terminada en Shows: ve a Configuración, luego a Importar conciertos y luego a Notas. Revisas cada concierto antes de que se guarde. El formato, y qué hacer con una línea que solo tiene un mes o un año, está en la guía “<a href={asset(localHref("es", "guides/import-a-concert-list/"))}>Cómo pasar una lista de conciertos de Notas o una hoja de cálculo a una app de conciertos</a>”.</p>
    <p>Si encontraste un concierto en una foto o en una captura de pantalla de un boleto, puedes empezar con esa imagen en lugar de escribir. Necesitas Shows Pro para usar la app.</p>
  </TranslatedGuide>;
}
