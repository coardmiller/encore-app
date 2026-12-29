import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "keep-a-digital-concert-ticket");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="keep-a-digital-concert-ticket" lead="Toma una captura de pantalla del boleto antes de salir para el concierto, guarda el correo de confirmación como PDF y averigua si el recinto vende un boleto impreso de recuerdo. El ejemplo es The Strokes en Red Rocks Amphitheatre, en Morrison, Colorado, el miércoles 22 de julio de 2026, un concierto vendido por AXS.">
    <p>Si puedes, haz el primer paso antes del concierto. Las páginas de ayuda de Ticketmaster, AXS y SeatGeek no dicen cuánto tiempo sigue en pantalla un boleto después del evento.</p>

    <h2>1. Consigue una imagen del boleto</h2>
    <p>Abre el boleto el día del concierto, con el artista, la fecha y el asiento a la vista. En un iPhone, presiona al mismo tiempo el botón lateral y el botón para subir el volumen, y suéltalos. Para recortar la captura, toca la miniatura y arrastra los bordes. Si la captura ocupa toda la pantalla, desliza hacia arriba, o toca el botón Seleccionado (Selected) y elige una opción, para guardarla en Fotos.</p>
    <p>Lo que puedes capturar depende de quién lo vendió:</p>
    <ul>
      <li><strong>AXS.</strong> El boleto de The Strokes es un AXS Mobile ID, un código QR en la app de AXS que cambia todo el tiempo. AXS dice que con estos <Out href="https://support.axs.com/hc/en-us/articles/201086794-Do-I-need-the-AXS-App-to-use-my-AXS-Mobile-ID">no se pueden tomar capturas de pantalla</Out>. Fotografía tu teléfono con el de un amigo, o toma una captura de los detalles del pedido en AXS.com, en Orders (pedidos).</li>
      <li><strong>Ticketmaster.</strong> Es posible que el código de barras no aparezca sino hasta <Out href="https://help.ticketmaster.com/hc/en-us/articles/9612898725905-How-do-I-find-my-ticket-barcode">entre tres y siete días antes</Out> del evento. El que tiene una línea en movimiento <Out href="https://help.ticketmaster.com/hc/en-us/articles/26584309038353-Why-do-my-tickets-have-a-moving-barcode">se actualiza cada 15 segundos</Out>, así que no podrás entrar con una captura. De todos modos es una imagen de tu boleto, y no hace falta que captures el código en un momento en particular.</li>
      <li><strong>SeatGeek y StubHub.</strong> Si el boleto se envió por transferencia móvil, ábrelo en la app a la que se envió, como Ticketmaster o AXS. SeatGeek dice que los recintos suelen liberarlos entre 24 y 48 horas antes del evento.</li>
      <li><strong>Un boleto en PDF.</strong> Guarda el archivo. En StubHub, ve a Orders y selecciona <Out href="https://support.stubhub.com/articles/61000276809-access-and-download-etickets">Get tickets</Out> (obtener boletos). En el sitio web de Ticketmaster aparece un botón Print (imprimir) en los pedidos para imprimir en casa.</li>
    </ul>
    <p>No publiques la imagen antes del concierto. Un boleto en PDF le sirve a quien lo use primero en la entrada. Si la compartes, recorta el código de barras y el número de pedido.</p>

    <h2>2. Encuéntralo después en Apple Wallet</h2>
    <p>Red Rocks dice que sus boletos llegan a la app de Red Rocks o a la de AXS, así que es posible que el boleto de The Strokes nunca haya estado en Wallet. Si agregaste un boleto, por ejemplo de Ticketmaster, búscalo en la lista de pases vencidos. Wallet mueve ahí algunos boletos de eventos <Out href="https://support.apple.com/en-us/102544">después de que vencen</Out>, y por eso dejan de verse en la vista principal.</p>
    <ol>
      <li>Abre Wallet, toca el botón Más y luego toca Vencidos.</li>
      <li>Toca el boleto para verlo y toma una captura de pantalla.</li>
      <li>Toca el botón Mostrar para volver a ponerlo en la vista principal.</li>
    </ol>
    <p>El botón Eliminar está en la misma pantalla. Quita el pase de forma permanente, y también de Wallet en tus otros dispositivos.</p>
    <p>Para que los boletos no se oculten en el futuro, abre Configuración, ve a Wallet y Apple Pay y desactiva Ocultar pases vencidos.</p>
    <p>Aquí pueden salir mal dos cosas:</p>
    <ul>
      <li><strong>El boleto está en Wallet y en ningún otro lado.</strong> SeatGeek advierte que un boleto agregado a Wallet <Out href="https://support.seatgeek.com/hc/en-us/articles/39583745885075-How-do-I-add-and-use-tickets-in-Google-Wallet-or-Apple-Wallet">puede dejar de aparecer</Out> en tu cuenta. Toma la captura de pantalla antes de eliminar cualquier pase.</li>
      <li><strong>El boleto está en gris o dice que no es válido.</strong> En un boleto de Ticketmaster, esto significa que se transfirió, se vendió o se canceló. Si se lo enviaste a un amigo, esa persona tiene el válido.</li>
    </ul>

    <h2>3. Guarda el correo de confirmación como PDF</h2>
    <p>El correo tiene lo que no aparece en la pantalla del boleto. AXS dice que su confirmación tiene todos los detalles de la compra, incluidos el número de pedido, los asientos y el total. Busca <code>AXS Strokes</code> en tu bandeja de entrada y luego:</p>
    <ol>
      <li>En Mail, en el iPhone, abre el mensaje, toca el botón Responder y luego <Out href="https://support.apple.com/guide/iphone/print-emails-iph847a4e5a2/ios">toca Imprimir</Out>. En la app de Gmail, toca Más (More) en la parte superior derecha del correo y luego Imprimir (Print).</li>
      <li>Mantén presionada la vista previa pequeña del correo y luego toca la más grande que se abre. No necesitas una impresora.</li>
      <li>Toca Compartir y luego Libros. El correo se guarda ahí como PDF.</li>
    </ol>
    <p>La página de Apple termina en Imprimir. Los dos últimos pasos son de <Out href="https://www.adobe.com/acrobat/hub/how-to-convert-email-to-pdf.html">las instrucciones de Adobe</Out> para Mail, y las pantallas pueden verse un poco distintas en tu versión de iOS.</p>
    <p>En una Mac, abre el correo, elige Archivo, luego Imprimir y luego <Out href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac">Guardar como PDF</Out> en el menú PDF. Ahí también puedes ponerle nombre al archivo. Pon la fecha primero:</p>
    <p><code>2026-07-22 The Strokes, Red Rocks.pdf</code></p>
    <p>Si ya no tienes el correo, inicia sesión en el sitio del vendedor y toma una captura de pantalla del pedido. Dónde guarda cada uno los pedidos antiguos está en la guía “<a href={asset(localHref("es", "guides/see-past-ticketmaster-orders/"))}>Cómo ver tus pedidos anteriores en Ticketmaster, AXS, StubHub y SeatGeek</a>”.</p>

    <h2>4. Compra un boleto impreso de recuerdo, si lo hay</h2>
    <p>Red Rocks ofrece uno oficial para algunos conciertos, que se pide junto con los boletos. El <Out href="https://www.redrocksonline.com/collector-tickets/">Collector Ticket</Out> (boleto de colección) se imprime en papel de boleto con el nombre del artista principal y la fecha y la hora del evento. En 2026 costaba 10 dólares más por boleto.</p>
    <ol>
      <li>Compra tu boleto desde el calendario de eventos de Red Rocks, que te lleva a AXS.</li>
      <li>Como método de entrega, selecciona AXS Mobile ID + Collector Ticket.</li>
      <li>Usa el AXS Mobile ID para entrar. El boleto impreso se envía por correo postal después del evento y puede tardar hasta cinco semanas.</li>
    </ol>
    <p>Lo eliges al pagar, y hay una cantidad limitada para cada evento. La página no ofrece una forma de agregarlo después. La página de Red Rocks para The Strokes no menciona un Collector Ticket, así que no cuentes con uno para ese concierto.</p>
    <p>En otros lugares depende del evento:</p>
    <ul>
      <li><strong>Ticketmaster del Reino Unido</strong> vende un <Out href="https://help.ticketmaster.co.uk/hc/en-us/articles/360006346373-What-is-a-Collector-Ticket">Collector Ticket</Out> para algunos eventos. Es una tarjeta con cordón para el cuello y diseño propio, y también es el boleto con el que entras. Todas las personas del pedido tienen que llevar uno, y si se pierde, no se reemplaza.</li>
      <li><strong>Ticketmaster de Estados Unidos, StubHub y SeatGeek.</strong> En diciembre de 2026 no encontramos en sus páginas de ayuda un boleto de recuerdo general para conciertos. Mira las opciones de entrega al pagar y el sitio web del recinto.</li>
    </ul>

    <h2>5. Guárdalo con el resto de la noche</h2>
    <p>En el caso de The Strokes, terminarías con una foto del boleto y un PDF del correo. Ponlos en una misma carpeta, o imprime la imagen. Si tienes un boleto de recuerdo de otro concierto, guárdalo con la imagen de ese concierto. Agrega con quién fuiste, porque nada de esto te lo va a decir.</p>
    <p>Shows puede empezar un concierto con una captura de pantalla de un boleto. La fecha, el recinto, tus fotos y tus notas quedan guardados juntos. Para las fotos que tomaste esa noche, consulta la guía “<a href={asset(localHref("es", "guides/find-concert-photos-on-iphone/"))}>Cómo encontrar tus fotos y videos de conciertos en el iPhone</a>”.</p>
  </TranslatedGuide>;
}
