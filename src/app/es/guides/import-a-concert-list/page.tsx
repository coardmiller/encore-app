import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "import-a-concert-list");

export default function Page() {
  return <TranslatedGuide lang="es" slug="import-a-concert-list" lead="Pon un concierto en cada línea como artista, fecha, recinto, ciudad, con la fecha empezando por el año. Casi todo el trabajo está en las líneas que escribiste para ti hace años. El ejemplo es una nota inventada con ocho conciertos reales.">
    <h2>1. Empieza con una copia</h2>
    <p>Duplica la nota o la hoja de cálculo y trabaja en la copia. El original tiene detalles que vas a querer después, como con quién fuiste. Esta es la nota:</p>
    <ul>
      <li><code>radiohead lolla 08</code></li>
      <li><code>arcade fire msg, 2a noche, 2010</code></li>
      <li><code>Wilco riviera 2014? con Dana</code></li>
      <li><code>PJ wrigley 29/8/24</code></li>
      <li><code>chappell roan lolla jue 2024</code></li>
      <li><code>Rush UC 16/7/26</code></li>
      <li><code>wilco thalia hall 7 dic</code></li>
      <li><code>Interpol + Modest Mouse, Aragon 9/12/26</code></li>
    </ul>
    <p>Tú entiendes todas estas líneas. Una app no puede saber que PJ es Pearl Jam, que UC es el United Center ni de qué año era “7 dic”.</p>

    <h2>2. Reescribe todas las líneas igual</h2>
    <p>Usa artista, fecha, recinto, ciudad, separados por comas:</p>
    <ul>
      <li><code>Radiohead, 2008-08-01, Grant Park, Chicago</code></li>
      <li><code>Arcade Fire, 2010-08-05, Madison Square Garden, New York</code></li>
      <li><code>Wilco, diciembre 2014, Riviera Theatre, Chicago</code></li>
      <li><code>Pearl Jam, 2024-08-29, Wrigley Field, Chicago</code></li>
      <li><code>Chappell Roan, 2024-08-01, Grant Park, Chicago</code></li>
      <li><code>Rush, 2026-07-16, United Center, Chicago</code></li>
      <li><code>Wilco, 2026-12-07, Thalia Hall, Chicago</code></li>
      <li><code>Interpol, 2026-12-09, Aragon Ballroom, Chicago</code></li>
    </ul>
    <p>Qué cambió y por qué:</p>
    <ul>
      <li><strong>Los apodos pasaron a ser nombres completos.</strong> Las búsquedas usan el nombre del artista, así que “PJ” puede encontrar al artista equivocado o no encontrar nada.</li>
      <li><strong>Todas las fechas tienen año.</strong> “7 dic” era obvio la semana en que lo escribiste.</li>
      <li><strong>Las fechas empiezan por el año.</strong> 7/8/24 es el 8 de julio en Estados Unidos y el 7 de agosto en América Latina y la mayor parte de Europa. 2024-07-08 es el mismo día para todos y se ordena bien.</li>
      <li><strong>Los sets de festival usan el artista y el parque.</strong> Las dos líneas de Lollapalooza se guardan con el artista, en Grant Park. Si viste a cinco artistas, son cinco líneas.</li>
      <li><strong>Un concierto compartido se guarda con un solo artista.</strong> Deja a Modest Mouse en tus notas, o agrega una segunda línea para ellos si quieres los dos setlists.</li>
      <li><strong>Se quitaron los comentarios.</strong> “con Dana” sigue en el original, para que lo agregues cuando el concierto esté en la app.</li>
    </ul>

    <h2>3. Resuelve las fechas que faltan</h2>
    <p>Dos se pueden averiguar con la pista que da la nota. Arcade Fire tocó en el Madison Square Garden el 4 y el 5 de agosto de 2010, así que la segunda noche es el 5 de agosto. Lollapalooza 2024 empezó el jueves 1 de agosto, así que “jue” da esa fecha.</p>
    <p>La fecha de la línea de Wilco no se puede averiguar así. Tocaron seis noches en el Riviera en diciembre de 2014: el 5, el 6, el 8, el 9, el 11 y el 12. Busca una foto o el correo de un boleto con la guía “<a href={asset(localHref("es", "guides/find-an-old-concert/"))}>Cómo encontrar la fecha y el setlist de un concierto de hace años</a>”.</p>
    <p>Si no encuentras nada, escribe solo lo que sabes: <code>diciembre 2014</code>, o nada más <code>2014</code>. No pongas 1 de diciembre ni 1 de enero para llenar el espacio. Dentro de un año va a parecer una fecha real, y cualquier búsqueda de setlist va a consultar una noche en la que la banda no tocó.</p>

    <h2>4. Si la lista está en una hoja de cálculo</h2>
    <p>Usa la primera fila para los nombres de las columnas, en inglés, y pon un concierto en cada fila de abajo: <code>artist, date, venue, city, country, notes</code> (artista, fecha, recinto, ciudad, país, notas). Si una columna dice “Wrigley Field, Chicago”, divídela en dos. Si tienes una hoja para cada año, júntalas, porque un archivo CSV solo contiene una hoja.</p>
    <p>Después exporta un CSV:</p>
    <ul>
      <li><strong>Numbers:</strong> Archivo, Exportar a (Export To), CSV.</li>
      <li><strong>Excel:</strong> Archivo, Guardar como (Save As) y luego CSV UTF-8. La opción de CSV simple puede dañar los nombres con acentos, como Sigur Rós.</li>
      <li><strong>Google Sheets:</strong> Archivo, Descargar (Download), Valores separados por comas (Comma Separated Values).</li>
    </ul>
    <p>Las fechas son lo que más suele fallar. Muchas veces la hoja de cálculo exporta la fecha como 7/8/2024 sin importar cómo la escribiste. En Excel o Google Sheets, agrega una columna con <code>=TEXT(B2,&quot;yyyy-mm-dd&quot;)</code>, donde B2 es la primera fecha, y cópiala hacia abajo. Si tu Excel está en español, la fórmula es <code>=TEXTO(B2,&quot;aaaa-mm-dd&quot;)</code>. Copia esa columna y pégala sobre las fechas anteriores solo como valores. La fórmula es para fechas completas, así que escribe después a mano las parciales, como 2014-12, en celdas con formato de texto sin formato.</p>
    <p>Abre el CSV terminado en un editor de texto y lee algunas líneas. Si ahí las fechas empiezan por el año, están bien.</p>

    <h2>5. Impórtala en Shows</h2>
    <p>En Shows, ve a Configuración, luego a Importar conciertos, y elige dónde está la lista:</p>
    <ul>
      <li><strong>Notas:</strong> pega las líneas y toca “Buscar conciertos”. Las comas no son obligatorias, y también lee formatos como “5/3/94 Nirvana @ Roseland Ballroom”.</li>
      <li><strong>Hoja de cálculo:</strong> elige el archivo CSV. Las columnas de artista y fecha tienen que estar, aunque una fecha puede quedar en blanco. Las fechas tienen que ser 2024-08-29, 29.08.2024, 2024-08 o 2024. Si es una hoja corta con otros formatos de fecha, copia las celdas y pégalas en Notas.</li>
      <li><strong>setlist.fm:</strong> escribe tu nombre de usuario para importar todos los conciertos que marcaste con “I was there”.</li>
    </ul>
    <p>Todavía no se guarda nada. En el ejemplo, Shows muestra siete conciertos listos y uno en Se debe revisar:</p>
    <ol>
      <li><strong>Lee los que están listos.</strong> Revisa el artista, la fecha y el recinto de cada uno, y deselecciona lo que esté mal. Si una línea pegada tiene la fecha completa pero no el recinto, Shows busca el recinto en setlist.fm.</li>
      <li><strong>Abre Se debe revisar.</strong> Ahí están las líneas sin un día exacto y las que no pudo leer. Para Wilco, busca sus conciertos en el Riviera en 2014. Elige tu noche, o toca “Agregar igual” para dejar diciembre de 2014 como fecha. Shows no elige por ti.</li>
      <li><strong>Mira las etiquetas.</strong> “Puede que ya esté en Shows” significa que hay un concierto de ese artista que podría ser el mismo. Esos empiezan sin seleccionar.</li>
      <li><strong>Toca Agregar.</strong> Todos los conciertos seleccionados se agregan juntos. Necesitas Shows Pro para usar la app.</li>
    </ol>
    <p>La importación trae los detalles de los conciertos, sin fotos ni setlists. Abre un concierto con fecha exacta y Shows busca su setlist.</p>

    <h2>6. Revisa el resultado</h2>
    <p>Compara la cantidad de conciertos en la app con la cantidad de líneas de tu lista corregida. Si no coinciden, mira primero las líneas que omitiste y los duplicados. Después abre el concierto más antiguo, el más reciente y uno del medio, y compáralos con la nota original.</p>
    <p>Guarda el original. Ahí todavía dice que fuiste con Dana. Agrega las personas y los comentarios a cada concierto cuando tengas tiempo, empezando por los que mejor recuerdas. Qué vale la pena anotar se explica en la guía “<a href={asset(localHref("es", "guides/keep-track-of-concerts/"))}>Cómo llevar un registro de los conciertos a los que has ido</a>”.</p>
  </TranslatedGuide>;
}
