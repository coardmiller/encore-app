import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "see-past-ticketmaster-orders");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="see-past-ticketmaster-orders" lead="Inicia sesión con la dirección de correo con la que compraste el boleto y abre My Tickets en Ticketmaster, Orders en AXS, la pestaña Past dentro de Orders en StubHub o la pestaña History en SeatGeek. El ejemplo es Olivia Rodrigo en el United Center de Chicago el martes 19 de marzo de 2024.">
    <p>Supongamos que sabes que estuviste ahí y no recuerdas quién te vendió el boleto. Los boletos de la gira salieron a la venta por primera vez <Out href="https://www.nbcchicago.com/news/local/olivia-rodrigo-chicago-united-center-2024-guts-world-tour-dates/3227288/">en Ticketmaster</Out> en septiembre de 2023, así que empieza por ahí. Si le compraste a alguien que lo revendía, el pedido está en el sitio donde pagaste.</p>
    <p>Los pasos siguientes vienen de las páginas de ayuda de cada empresa para Estados Unidos, consultadas en diciembre de 2026. Los nombres de los botones están en inglés, como aparecen en esos sitios.</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Vendedor</th><th>Dónde buscar</th><th>Hasta cuándo llega, según sus páginas de ayuda</th></tr></thead>
      <tbody>
        <tr><th>Ticketmaster</th><td>My Tickets (mis boletos)</td><td>No lo dice. Los recibos dejan de estar disponibles 90 días después del evento.</td></tr>
        <tr><th>AXS</th><td>Orders (pedidos), en AXS.com</td><td>No indica un límite</td></tr>
        <tr><th>StubHub</th><td>Orders (pedidos) y luego Past (anteriores)</td><td>12 meses</td></tr>
        <tr><th>SeatGeek</th><td>History (historial)</td><td>No lo dice</td></tr>
      </tbody>
    </table></div>

    <h2>1. Ticketmaster</h2>
    <ol>
      <li>Inicia sesión en ticketmaster.com o en la app.</li>
      <li>Selecciona <Out href="https://help.ticketmaster.com/hc/en-us/articles/9787464969873-Where-can-I-view-my-ticket-purchases">My Tickets</Out>. A partir de ahí, la página de ayuda describe Upcoming Events (próximos eventos) y no dice dónde aparecen los anteriores.</li>
      <li>Busca el 19 de marzo de 2024 y abre el pedido. Olivia Rodrigo también tocó en el United Center el 20 de marzo, así que revisa la fecha antes de anotarla.</li>
      <li>Toma una captura de pantalla del pedido. Tiene los detalles que necesitas, y el <Out href="https://help.ticketmaster.com/hc/en-us/articles/9757577622417-How-do-I-find-my-receipt-or-order-confirmation-number">recibo</Out> de un concierto tan antiguo ya no está disponible.</li>
    </ol>
    <p>Si el concierto es reciente, todavía puedes obtener el recibo. En el sitio web, abre el pedido y haz clic en View Order Receipt (ver recibo del pedido), debajo de Your Order (tu pedido). La app no muestra los recibos.</p>
    <p>Si el total del pedido es $0, el boleto te lo transfirieron. Ticketmaster no muestra un precio porque no lo compraste ahí. Si le pagaste a un revendedor, hay un segundo pedido en ese sitio. Cuenta los dos como un solo concierto.</p>

    <h2>2. AXS</h2>
    <p>Este concierto no se vendió por AXS, así que una cuenta de AXS vacía no te dice nada sobre el 19 de marzo. Para un recinto que vende por AXS:</p>
    <ol>
      <li>Inicia sesión en AXS.com y haz clic en <Out href="https://support.axs.com/hc/en-us/articles/10199625597596-Where-can-I-find-my-order-details">Orders</Out>. Muestra los detalles de tus transacciones de boletos.</li>
      <li>En la app, toca el ícono de boleto en la parte de abajo para abrir My Events (mis eventos). AXS lo describe como el lugar para los próximos eventos, así que usa el sitio web para los antiguos.</li>
      <li>Si no hay nada ahí, abre un correo de confirmación antiguo de AXS. Algunos recintos y equipos tienen <Out href="https://support.axs.com/hc/en-us/articles/200747645-What-is-an-AXS-account">sus propias cuentas de AXS</Out>, y la dirección para iniciar sesión en ellas está en ese correo.</li>
    </ol>

    <h2>3. StubHub</h2>
    <ol>
      <li>Inicia sesión y ve a Orders.</li>
      <li>Selecciona la pestaña <Out href="https://support.stubhub.com/articles/61000276797-finding-past-stubhub-orders">Past</Out>. En la app, toca el segundo menú desplegable para encontrarla.</li>
    </ol>
    <p>StubHub dice que esto abarca los últimos 12 meses. Un pedido de marzo de 2024 es demasiado antiguo, así que en el ejemplo ve a tu correo y busca <code>StubHub Olivia Rodrigo</code>.</p>
    <p>Hay otras dos cosas que ocultan un pedido de StubHub:</p>
    <ul>
      <li><strong>Compraste como invitado.</strong> Los pedidos de invitado no aparecen en una cuenta registrada, ni siquiera en una con la misma dirección de correo. La página de ayuda de StubHub, en inglés, dice que la vista de pedidos anteriores “no está disponible para usuarios invitados”. Para buscar un pedido de invitado, cierra sesión, elige Sign In (iniciar sesión; en la app es Profile, perfil) y luego “<Out href="https://support.stubhub.com/articles/61000276840-log-in-as-a-guest-with-your-access-code">Guest purchase? Find your order</Out>” (¿Compraste como invitado? Encuentra tu pedido). Necesitas tu dirección de correo, tu número de teléfono y el código de acceso de 6 dígitos del correo de confirmación. StubHub no dice cuánto tiempo permanece ahí un pedido de invitado.</li>
      <li><strong>Usaste Iniciar sesión con Apple.</strong> Antes, el sitio web y la app creaban cuentas separadas para la misma persona. Ahora, al iniciar sesión con Apple se abre la cuenta de la app. Para llegar a la del sitio web, busca un correo de un pedido antiguo, copia la dirección a la que se envió, que termina en <code>@privaterelay.appleid.com</code>, e <Out href="https://support.stubhub.com/articles/61000310244-can-t-find-your-tickets-using-sign-in-with-apple">inicia sesión con esa dirección</Out>.</li>
    </ul>

    <h2>4. SeatGeek</h2>
    <ol>
      <li>Inicia sesión en tu cuenta de SeatGeek.</li>
      <li>Abre la pestaña <Out href="https://support.seatgeek.com/hc/en-us/articles/360020367634-How-do-I-get-a-copy-of-my-receipt">History</Out>, donde están tus transacciones anteriores.</li>
      <li>Si falta el pedido, busca <code>transactions@seatgeek.com</code> en tu correo. SeatGeek considera que su correo de confirmación es el recibo.</li>
    </ol>
    <p>El pedido y el boleto pueden estar en lugares distintos. Cuando un vendedor entrega por <Out href="https://support.seatgeek.com/hc/en-us/articles/360018039394-What-is-mobile-transfer-ticket-delivery">transferencia móvil</Out>, SeatGeek conserva el pedido y el boleto va a Ticketmaster, AXS o la empresa que use el recinto.</p>

    <h2>5. Cuando falta el pedido</h2>
    <p>Sigue estos pasos en orden:</p>
    <ol>
      <li><strong>Prueba con tus otras direcciones de correo.</strong> Busca el nombre del artista en cada bandeja de entrada. Cuando encuentres una confirmación, mira a qué dirección se envió e inicia sesión con esa. Los correos de Ticketmaster tienen un botón View Your Tickets (ver tus boletos) que <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">lleva a la cuenta correcta</Out>. Cierra sesión primero.</li>
      <li><strong>Comprueba si escribiste mal la dirección.</strong> En SeatGeek, cambiar el correo de tu cuenta <Out href="https://support.seatgeek.com/hc/en-us/articles/4410337073555-How-do-I-update-my-SeatGeek-account-email">no traslada los pedidos anteriores</Out>. Si escribiste mal tu dirección en Ticketmaster, su <Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">página de ayuda</Out> dice que la corrijas en Profile Details (datos del perfil), en el sitio para computadoras.</li>
      <li><strong>Busca una transferencia.</strong> Si un amigo te envió el boleto, el pedido está en su cuenta. En la tuya está el boleto, si lo aceptaste. Busca <code>transfer</code> en tu correo junto con el nombre del artista.</li>
      <li><strong>Pregúntale a quien lo compró.</strong> Si tu amigo guardó todos los boletos en su teléfono, no tienes ningún pedido en ningún lado. Pídele que abra el suyo y te envíe una captura de pantalla.</li>
      <li><strong>Revisa el estado de cuenta de tu banco o tarjeta.</strong> En el ejemplo, mira de septiembre de 2023 a marzo de 2024. El cargo te da el nombre del vendedor y el día en que pagaste. Un cargo pendiente que después desapareció puede ser una compra que nunca se completó.</li>
      <li><strong>Piensa en dónde fue el concierto.</strong> Si fue fuera de Estados Unidos y Canadá, Ticketmaster te envía al <Out href="https://help.ticketmaster.com/hc/en-us/articles/9750859910673-How-do-I-find-help-with-international-events-and-orders">sitio de ese país</Out>.</li>
      <li><strong>Comunícate con el vendedor.</strong> Dale la fecha, el recinto, la dirección de correo que crees que usaste y el cargo de tu estado de cuenta.</li>
    </ol>
    <p>Si todas las cuentas están vacías, es posible que esa noche siga en tus fotos y tu calendario. Esa búsqueda se explica en la guía “<a href={asset(localHref("es", "guides/find-your-past-concerts/"))}>Cómo saber a qué conciertos has ido</a>”.</p>

    <h2>6. Anota lo que encontraste</h2>
    <p>Copia los datos del concierto mientras tienes la cuenta abierta:</p>
    <p><code>Olivia Rodrigo, 2024-03-19, United Center, Chicago</code></p>
    <p>Agrega la sección, la fila y el asiento si los quieres. Un pedido demuestra que se compró un boleto, así que omite los que vendiste y los conciertos a los que no fuiste.</p>
    <p>En Shows, puedes pegar una lista de estas líneas en Configuración, Importar conciertos, Notas, o empezar un concierto con una captura de pantalla de un boleto. El formato está en la guía “<a href={asset(localHref("es", "guides/import-a-concert-list/"))}>Cómo pasar una lista de conciertos de Notas o una hoja de cálculo a una app de conciertos</a>”.</p>
  </TranslatedGuide>;
}
