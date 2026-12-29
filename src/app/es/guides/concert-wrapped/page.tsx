import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "concert-wrapped");

export default function Page() {
  return <TranslatedGuide lang="es" slug="concert-wrapped" lead="Un wrapped de conciertos es una serie de imágenes que muestra los conciertos a los que fuiste en un año. Primero necesitas una lista completa, y luego algunos números que salen de ella. El ejemplo es un fan de Chicago con nueve conciertos. El fan es inventado; todos los conciertos fueron en 2026.">
    <h2>1. Reúne los conciertos del año</h2>
    <p>Empieza una nota con una línea por concierto: fecha, artista, recinto, ciudad. Luego revisa estos lugares en orden y agrega lo que aparezca en cada uno.</p>
    <ol>
      <li><strong>Correos de boletos.</strong> En Gmail, busca <code>from:ticketmaster after:2025/01/01 before:2027/01/01</code>, y repite con <code>from:axs</code> y cualquier otro vendedor que uses. Empieza la búsqueda un año antes, porque el correo tiene la fecha del día en que compraste el boleto. Rush anunció su gira de 2026 en octubre de 2025, así que una búsqueda limitada a 2026 puede no encontrar ese pedido.</li>
      <li><strong>Cuentas de boletos.</strong> Inicia sesión en Ticketmaster y abre My Tickets (mis boletos), y luego revisa tus pedidos en AXS. Los pedidos antiguos no siempre aparecen, así que usa esto para verificar los correos y no para reemplazarlos.</li>
      <li><strong>Fotos.</strong> En Fotos, en el iPhone, busca <code>concierto 2026</code> y luego recorre el año mes por mes. Así encuentras los conciertos cuyos boletos compró un amigo, que están en su correo y no en el tuyo. Una foto tomada después de la medianoche lleva la fecha del día siguiente.</li>
      <li><strong>setlist.fm.</strong> Si presionas “I was there” (estuve ahí) en las páginas de conciertos, inicia sesión en <a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a> y abre la lista de conciertos a los que fuiste. Solo tiene los que marcaste.</li>
    </ol>
    <p>Un pedido demuestra que compraste un boleto. Quita los conciertos cuyo boleto vendiste o te reembolsaron, y los que te perdiste. La lista terminada del ejemplo:</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>Fecha</th><th>Artista</th><th>Recinto</th><th>Ciudad</th></tr></thead>
      <tbody>
        <tr><th>14 de mayo</th><td>Twin Peaks</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>5 de junio</th><td>Bleachers</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>26 de junio</th><td>Djo</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>16 de julio</th><td>Rush</td><td>United Center</td><td>Chicago</td></tr>
        <tr><th>12 de septiembre</th><td>Brandi Carlile</td><td>Red Rocks Amphitheatre</td><td>Morrison, Colorado</td></tr>
        <tr><th>31 de octubre</th><td>Geese</td><td>Salt Shed</td><td>Chicago</td></tr>
        <tr><th>4 de diciembre</th><td>Wilco</td><td>Chicago Theatre</td><td>Chicago</td></tr>
        <tr><th>7 de diciembre</th><td>Wilco</td><td>Thalia Hall</td><td>Chicago</td></tr>
        <tr><th>9 de diciembre</th><td>Interpol y Modest Mouse</td><td>Aragon Ballroom</td><td>Chicago</td></tr>
      </tbody>
    </table></div>
    <p>Revisa la noche siempre que un artista haya tocado más de una. Rush estuvo en el United Center el 16, el 18, el 20 y el 22 de julio, y Brandi Carlile tocó en Red Rocks el 11, el 12 y el 13 de septiembre. La fecha del concierto que aparece dentro del correo del boleto resuelve la duda. Si no hay correo, usa el método de la guía “<a href={asset(localHref("es", "guides/find-an-old-concert/"))}>Cómo encontrar la fecha y el setlist de un concierto de hace años</a>”.</p>

    <h2>2. Cuenta los números</h2>
    <p>Estas son las cifras de esa lista, con la decisión que hay detrás de cada una:</p>
    <div className="table-wrap"><table>
      <thead><tr><th>Número</th><th>Ejemplo</th><th>Cómo se contó</th></tr></thead>
      <tbody>
        <tr><th>Conciertos</th><td>9</td><td>Uno por noche. El concierto doble del 9 de diciembre cuenta como uno.</td></tr>
        <tr><th>Artistas</th><td>12</td><td>Nueve artistas principales, contando a Wilco una vez e incluyendo a los dos del 9 de diciembre, más tres teloneros que el fan vio: Ne-Hi, Stephen Wilson Jr. y Brigitte Calls Me Baby.</td></tr>
        <tr><th>Recintos</th><td>6</td><td>Thalia Hall, el Salt Shed y el Chicago Theatre aparecen dos veces cada uno.</td></tr>
        <tr><th>Ciudades</th><td>2</td><td>Red Rocks está en Morrison, no en Denver.</td></tr>
        <tr><th>Más visto</th><td>Wilco, 2</td><td>Omítelo si todos los artistas aparecen una vez.</td></tr>
        <tr><th>Mes con más conciertos</th><td>Diciembre, 3</td><td>Omítelo si hay dos meses empatados.</td></tr>
        <tr><th>Más lejos</th><td>Unas 930 millas</td><td>De Chicago a Red Rocks, solo de ida, en línea recta.</td></tr>
        <tr><th>Primero y último</th><td>Twin Peaks, Interpol y Modest Mouse</td><td>14 de mayo y 9 de diciembre.</td></tr>
      </tbody>
    </table></div>
    <p>La cantidad de artistas es la que más cambia según cómo cuentes. Sin los teloneros, este año tiene nueve artistas, y con ellos tiene doce. Cualquiera de las dos está bien si lo aclaras, por ejemplo “12 artistas, con teloneros”.</p>
    <p>Para las millas, haz clic derecho en tu casa en Google Maps en una computadora, elige “Medir distancia” (Measure distance) y haz clic en el recinto. Eso te da la línea recta. La distancia en auto es mayor, así que usa un solo método para todos los conciertos y aclara si el total es solo de ida o de ida y vuelta.</p>
    <p>Si tienes un boleto para un concierto entre hoy y el 31 de diciembre, espera a que pase. Una noche más cambia varias de estas cifras.</p>

    <h2>3. Haz las imágenes a mano</h2>
    <p>Sirve cualquier herramienta de diseño. Para Instagram Stories o TikTok, usa un lienzo de 1080 por 1920 píxeles.</p>
    <ol>
      <li><strong>Planea cinco imágenes.</strong> Para el ejemplo: “9 conciertos en 2026”; “12 artistas, 6 recintos, 2 ciudades”; “Más visto: Wilco, 2 conciertos”; “Más lejos: Red Rocks, a 930 millas de casa”; y la lista completa de nueve.</li>
      <li><strong>Haz la primera y duplícala.</strong> Pon una de tus fotos detrás del texto y oscurécela hasta que las palabras se lean bien. Si copias la página, la letra y los márgenes quedan iguales en las cinco.</li>
      <li><strong>Usa en cada imagen una foto que corresponda al dato.</strong> La imagen de Wilco necesita una foto de una de las noches de Wilco.</li>
      <li><strong>No pongas texto muy arriba ni muy abajo.</strong> Instagram cubre esas zonas con tu nombre y el cuadro de respuesta. Si dejas libres unos 270 píxeles arriba y 380 abajo, evitas las dos cosas.</li>
      <li><strong>Revisa la imagen de la lista en tu teléfono.</strong> Nueve líneas caben. Con treinta conciertos, divide la lista en dos imágenes o muestra solo los nombres de los artistas.</li>
    </ol>
    <p>Exporta como PNG y compara una vez más cada fecha con tu lista antes de publicar.</p>

    <h2>4. Hazlas en Shows</h2>
    <p>Shows crea las páginas con los conciertos que tienes guardados. Necesita al menos tres de 2026, y el resumen del año está disponible del 1 de diciembre al 31 de enero. Necesitas Shows Pro para usar la app.</p>
    <ol>
      <li>Agrega la lista. Ve a Configuración, luego a Importar conciertos, y pégala. El formato se explica en la guía “<a href={asset(localHref("es", "guides/import-a-concert-list/"))}>Cómo pasar una lista de conciertos de Notas o una hoja de cálculo a una app de conciertos</a>”.</li>
      <li>Para incluir las millas, agrega el código postal de tu casa en Configuración. Shows mide desde ahí, solo de ida y en línea recta.</li>
      <li>Para incluir las canciones, abre cada concierto importado para que Shows busque su setlist. La página de canciones necesita los setlists de al menos dos conciertos.</li>
      <li>Abre Estadísticas y toca la tarjeta de arriba, “2026 en conciertos”. Reproduce tu año página por página: el total, tus meses, el artista más visto, los artistas, un mapa de los lugares, las millas, las canciones, y tu primer concierto y el más reciente. Si no hay suficiente para llenar una página, se omite.</li>
      <li>En cualquier página que quieras publicar, toca el botón de compartir y elige Video o Imagen. Los dos son de 1080 por 1920. Las imágenes llevan una pequeña marca que dice “Hecho con Shows”.</li>
    </ol>
    <p>El total de artistas puede ser menor que el tuyo. Shows cuenta el artista con el que se guarda cada concierto escrito o pegado, así que en el ejemplo da 8: no se cuentan Modest Mouse ni los tres teloneros. Si guardas a un telonero como un concierto aparte, se suma el artista, pero también sube en uno el total de conciertos.</p>
  </TranslatedGuide>;
}
