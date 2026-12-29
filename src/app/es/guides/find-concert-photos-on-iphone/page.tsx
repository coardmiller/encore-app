import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("es", "find-concert-photos-on-iphone");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="es" slug="find-concert-photos-on-iphone" lead="En Fotos, toca el botón Buscar y escribe la ciudad donde está el recinto. Encuentra una foto de esa noche y usa su fecha para encontrar las demás. El ejemplo es Coldplay en el Rose Bowl de Pasadena, California, donde tocaron el sábado 30 de septiembre y el domingo 1 de octubre de 2023.">
    <p>Los nombres de los botones corresponden a la guía de Apple para iOS 27. En las versiones anteriores de Fotos, la distribución es distinta.</p>

    <h2>1. Busca una foto de esa noche</h2>
    <p>Toca el botón Buscar en la esquina inferior derecha de Fotos y escribe:</p>
    <p><code>Pasadena</code></p>
    <p>Toca una sugerencia o vuelve a tocar el botón Buscar. Aparece lo que tomaste en Pasadena en cualquier fecha. Usa la ciudad donde de verdad está el recinto. Tal vez recuerdes este concierto como uno de Los Ángeles, pero el Rose Bowl está en Pasadena. Para poner los resultados en orden de fecha, toca el botón Ordenar y filtrar y luego Fecha de captura.</p>
    <p>Si salen demasiadas, o ninguna, prueba con esto:</p>
    <ul>
      <li><code>Rose Bowl</code>: el nombre del lugar. Apple dice que puedes buscar nombres de negocios, pero no reconoce todos los recintos. Si no encuentra nada, vuelve a la ciudad.</li>
      <li><code>septiembre de 2023</code>: el mes en que se tomó. La segunda noche fue el 1 de octubre, así que necesita <code>octubre de 2023</code>. Lo mismo pasa con todo lo que tomaste después de la medianoche del sábado.</li>
      <li><code>concierto</code>: imágenes que Fotos reconoce como un concierto. Encuentra imágenes de conciertos de cualquier año. Es posible que no cuente como concierto una foto de tus amigos, del estacionamiento o de un escenario oscuro.</li>
      <li><code>Pasadena video</code>: solo los videos. Cambia la palabra por el tipo que quieras, como retrato.</li>
    </ul>
    <p>Prueba varios términos juntos, como <code>concierto Pasadena 2023</code>. La guía de Apple no dice qué combinaciones funcionan, así que los resultados varían. Cada palabra que agregas también puede quitar fotos que quieres: una que no tiene ubicación desaparece en cuanto escribes una ciudad. Si una búsqueda larga encuentra poco, quita palabras.</p>
    <p>En un iPhone 15 Pro o posterior con Apple Intelligence activado, también puedes describir la imagen, por ejemplo <code>público en un estadio con pulseras luminosas</code>.</p>

    <h2>2. O busca el recinto en el mapa</h2>
    <p>Esto funciona cuando recuerdas dónde fue y no tienes idea de cuándo.</p>
    <ol>
      <li>Toca Fototeca, toca el botón Ordenar y filtrar y luego toca Mostrar mapa.</li>
      <li>Arrastra y usa dos dedos para acercarte hasta que veas el recinto. El Rose Bowl está al noroeste del centro de Pasadena.</li>
      <li>Toca la miniatura que aparece ahí para abrir todo lo que se tomó en ese lugar, incluido cualquier otro día en que hayas ido.</li>
    </ol>
    <p>El mapa deja fuera las fotos que no tienen ubicación, así que un mapa vacío no demuestra que no tomaste ninguna.</p>

    <h2>3. Mira la fecha y luego reúne el resto de la noche</h2>
    <p>Abre la foto que encontraste y desliza hacia arriba, o toca el botón Información. Vas a ver la fecha, la hora y dónde se tomó. En algunos conciertos, Fotos también muestra información sobre el evento.</p>
    <p>Supongamos que dice sábado 30 de septiembre de 2023, 8:52 p. m. Esa es la primera noche. Si dice domingo 1 de octubre, 12:20 a. m., sigue siendo la primera noche, de camino a casa.</p>
    <p>Si la fecha parece incorrecta, usa un video. Los dos conciertos fueron casi iguales, pero a mitad del set tocaron <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20230930">Everglow el sábado</Out> y <Out href="https://www.jambase.com/show/coldplay-the-rose-bowl-20231001">Let Somebody Go el domingo</Out>, con Selena Gomez. Para otro concierto, compara los setlists como se explica en la guía “<a href={asset(localHref("es", "guides/find-a-concert-setlist/"))}>Cómo encontrar el setlist de un concierto al que fuiste</a>”.</p>
    <p>Ahora reúne todo lo que hay alrededor de esa foto:</p>
    <ol>
      <li>Vuelve a Fototeca y desliza hacia abajo en la cuadrícula. Toca Años y luego Meses para llegar a septiembre de 2023.</li>
      <li>Toca Todo. Años y Meses dejan fuera las fotos parecidas, que pueden ser la mayoría de las que tomaste en un concierto.</li>
      <li>Recorre desde la tarde hasta la madrugada del día siguiente. Así encuentras la fila, la comida y las imágenes que ninguna búsqueda reconoció.</li>
    </ol>

    <h2>4. Corrige las fotos sin ubicación</h2>
    <p>Si en el panel de información aparece “Agregar una ubicación”, la foto se guardó sin ella. Puedes agregársela a todas juntas:</p>
    <ol>
      <li>Toca Seleccionar y luego toca cada foto de esa noche.</li>
      <li>Toca el botón Más, luego Ajustar información y luego Ajustar ubicación.</li>
      <li>Escribe <code>Rose Bowl, Pasadena</code> y toca el resultado correcto en Ubicaciones en mapa.</li>
    </ol>
    <p>Si a todas tus fotos recientes les falta la ubicación, ve a Configuración, Privacidad y seguridad, Localización, Cámara, y comprueba que no esté en Nunca. El cambio solo afecta a las fotos nuevas.</p>

    <h2>5. Encuentra las que te enviaron otras personas</h2>
    <p>Toca Colecciones y luego Guardados recientemente. Ahí están las imágenes que te enviaron por AirDrop y las que guardaste desde Mensajes, Mail y otras apps. También puedes ir a Fototeca, tocar el botón Ordenar y filtrar y elegir Fecha de adición. Así quedan en el día en que las recibiste, de modo que busca en los días posteriores al concierto.</p>
    <p>Que aparezcan en una búsqueda depende de cómo se enviaron:</p>
    <ul>
      <li><strong>AirDrop, Mensajes o Mail desde Fotos.</strong> Apple dice que la fecha, la hora y la ubicación se comparten con la imagen. Quien la envía puede desactivar Ubicación en Opciones antes de enviarla, y entonces llega sin lugar.</li>
      <li><strong>Cualquier otra app.</strong> La guía de Apple no habla de estos casos. La fecha puede ser la del día en que guardaste la imagen, así que revisa el panel de información.</li>
      <li><strong>Una captura de pantalla.</strong> Tiene la fecha de la captura.</li>
    </ul>
    <p>Lo mejor es volver a pedirlas. Tu amigo selecciona las fotos, toca el botón Compartir, toca Opciones, deja activada Ubicación, activa Todos los datos de Fotos y las envía por AirDrop. Esa opción envía el archivo original.</p>
    <p>Si no puede, corrige tu copia. Toca el botón Más, luego Ajustar información y luego Ajustar fecha y hora. Pon la noche del concierto, y la imagen quedará junto a las tuyas.</p>

    <h2>6. Pon la noche en un álbum</h2>
    <ol>
      <li>En Fototeca, toca Seleccionar y toca todo lo de esa noche.</li>
      <li>Toca el botón Más, luego Agregar, y crea un álbum nuevo.</li>
      <li>Ponle un nombre que empiece por la fecha: <code>2023-09-30 Coldplay, Rose Bowl</code>.</li>
      <li>Abre la mejor foto, desliza hacia arriba y escribe <code>Coldplay</code> como pie de foto. Fotos busca en los pies de foto, así que la próxima vez la encontrarás con el nombre del artista.</li>
    </ol>
    <p>Las fotos también siguen en tu fototeca. Si eliminas el álbum más adelante, no se eliminan.</p>

    <h2>Cómo guardarlas con el concierto en Shows</h2>
    <p>Shows puede empezar con una de estas fotos. Lee cuándo y dónde se tomó la foto y busca un concierto que coincida, así que elige una con la fecha correcta y una ubicación. Si la foto no tiene ninguna de las dos, escribe el artista, la ciudad y el año.</p>
    <p>Después agrega las fotos y los videos que quieras conservar. Se guardan con la fecha, el recinto, tus notas y el setlist si setlist.fm lo tiene. Si encontraste una foto de un concierto que habías olvidado por completo, consulta la guía “<a href={asset(localHref("es", "guides/find-your-past-concerts/"))}>Cómo saber a qué conciertos has ido</a>”.</p>
  </TranslatedGuide>;
}
