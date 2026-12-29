# Estructura histórica de la segunda etapa

Este registro describe la entrega anterior. Para editar o compilar el sitio vigente, consultá la [guía actual](../README.md) y la [auditoría](auditoria.md).

## Dirección elegida

«Escape en los Domos» establece la identidad de las tres páginas. El águila, Cormorant Garamond en redonda y cursiva, Work Sans, los enlaces con flecha, los márgenes y la composición del primer pantallazo continúan la primera etapa. El marfil y el verde pino provienen del parque. El salón incorpora lino, champagne y cacao, presentes en las fotografías de mesa. Se conserva el sistema de diseño histórico. Las tres propuestas que menciona ese sistema ya tienen una elegida.

La voz se dirige al visitante de vos, con escenas breves y acciones específicas. Las dos invitaciones comerciales corresponden al alojamiento y al salón. La propuesta se identifica debajo del texto de bienvenida, en el recorrido ilustrativo, la galería, el cierre y los formularios. El encabezado mantiene la composición aprobada.

## Archivos

| Archivo | Qué se edita |
| --- | --- |
| `src/content.mjs` | Datos de contacto, marca, rutas, servicios, escenas, capítulos, categorías, textos, grupos de imágenes y lista de información pendiente |
| `src/sizes.json` | Ancho y alto en píxeles de los archivos principales |
| `src/layout.mjs` | Metadatos, marca, iconos, enlaces, selección de imágenes e integración de los módulos de movimiento |
| `src/landing.mjs` | Encabezado, diez secciones, pie, menú y visor |
| `src/forms.mjs` | Plantilla de las consultas y campos propios de cada una |
| `assets/portal.css` | Base visual conservada de la propuesta aprobada |
| `assets/sitio.css` y `assets/sitio.js` | Composiciones, movimiento, controles, diálogos y navegación |
| `assets/consulta.css` y `assets/consulta.js` | Formularios, calendario, validación, resumen y construcción del enlace |
| `assets/motion` y `assets/moments` | Módulos de animación originales integrados localmente |
| `build.mjs` | Generación de HTML estático para disco o servidor |

El módulo de contenido se edita como código de confianza. Para integrar datos de terceros se deberá validar su esquema y escapar texto, URLs y atributos antes de insertarlos en las plantillas.

## Navegación y movimiento

- `/#top` mantiene la portada aprobada. Las flechas, el teclado y el gesto horizontal controlan tres escenas sin avance automático. La primera imagen tiene prioridad alta. Las siguientes se preparan tras la carga, salvo con ahorro de datos. Se espera la decodificación antes del cambio de fondo.
- La introducción combina dos retratos con un texto que se entinta al avanzar. `/#domos` presenta una sola experiencia de alojamiento. El selector cambia el encuadre y la descripción manteniendo a la vista las comodidades interiores y del complejo.
- `/#recorrido` enlaza el exterior y el interior con una aproximación y un recorte que se abre desde la puerta. El control para salir permanece accesible y Escape permite volver con el foco dentro de la escena. El desplazamiento del documento sigue libre. Es una interpretación en dos planos, sin medición arquitectónica ni panorama de 360 grados.
- `/#experiencia` presenta la piscina, el jacuzzi y la minipiscina, y los espacios de sobremesa. Los capítulos se revelan con el desplazamiento nativo. En ventanas de poca altura o con movimiento reducido se leen como imágenes y textos sucesivos. El ingreso al domo se vuelve un cambio inmediato. La página de archivo carga los módulos desde el propio HTML para evitar las restricciones de módulos externos en el protocolo local.
- `/#eventos` lleva al formulario general o a `/#celebraciones`, donde se elige una categoría. El nombre de la categoría y su identificador se generan desde la misma lista. `/eventos/?tipo=quince` preselecciona Fiesta de 15. Los identificadores desconocidos dejan libre la elección.
- `/#galeria` permite filtrar quince escenas. La primera tanda muestra hasta seis. La vista ampliada recorre todo el grupo con flechas o un gesto horizontal y vuelve al mismo filtro al cerrar. Los diálogos nativos admiten Escape.
- La bifurcación final tiene dos enlaces completos, accesibles al tacto y con teclado. `/#encontranos` y el pie reúnen la dirección, teléfono, mapa provisto y canales oficiales.

## Calendario y consultas

La fecha de hoy se calcula con `Intl.DateTimeFormat` en `America/Argentina/Mendoza`. Se actualiza al volver a la página y al intentar continuar. Cada día se guarda como fecha ISO civil. La resta entre dos medianoches UTC permite contar noches completas sin depender del huso horario del dispositivo.

Las flechas cambian de día o semana. Inicio y Fin recorren el mes. Re Pág y Av Pág cambian de mes. Enter y espacio eligen la fecha. La llegada puede ser hoy. La salida empieza el día siguiente a la llegada. Para modificarla se puede seleccionar su encabezado. Si se retrasa la llegada hasta la salida anterior o más tarde se borra la salida. «Limpiar» reinicia las fechas. El sombreado indica únicamente la selección del visitante.

El contador inicial de dos adultos se puede modificar. Es una sugerencia de entrada. Se requiere al menos un adulto, cero o más menores y, si se indica, al menos un domo. Para eventos se pide una categoría y un número positivo de invitados. Los campos numéricos admiten enteros. Nombre, observaciones y fecha estimada del evento son opcionales.

Al continuar se valida el formulario y se arma un texto de consulta con los valores presentes. Se aplica `encodeURIComponent` al texto completo, incluidos saltos de línea, y se abre el enlace oficial con `?text=` en otra pestaña. El navegador o WhatsApp pueden pedir iniciar sesión o elegir aplicación. La web no envía el borrador, reserva plazas ni procesa pagos. El contenido viaja a WhatsApp al abrir el enlace y puede quedar en el historial del navegador.

## Antes de publicar

El listado editable está en `pending` dentro de `src/content.mjs`. Faltan validar disponibilidad, precios, capacidad, mínima estadía, cantidad de unidades, horarios, servicios incluidos, restricciones, cancelaciones y pagos. También requieren verificación las condiciones de uso de pileta, jacuzzi, minipiscina y parrilla, el equipamiento del salón, las prestaciones para eventos y los permisos de uso de marca e imágenes. La demostración emplea los enlaces y el teléfono suministrados por el cliente. Conviene verificar su vigencia con el titular.

Una etapa con administración, inventario, tarifas, autenticación y pagos requerirá servicios propios y controles de acceso. El módulo central permite sustituir el origen de los datos cuando se acuerde ese alcance.

## Comparación con el sistema de la primera etapa

La revisión de `DESIGN.md` y `.impeccable/design.json` frente a los tres HTML y sus hojas de estilo confirmó la continuidad de la portada, la tipografía y los márgenes. Se preservan ambos documentos históricos. Actualmente las flechas de la portada cambian escenas. En ella, los colores `sky` e `ivory` se aplican mediante `--bg` y `--ink`. La consulta de eventos utiliza el identificador `salon`, un fondo `#faf4ea` y texto `#482d24`. La variante exploratoria `eventos` permanece archivada.
