GATE: OPEN 76 (rounds used up)

# Portal del Nevado · Auditoría interna de publicación

**29 de diciembre de 2026 · General Alvear, Mendoza**

La web funciona localmente y conserva la portada aprobada. Quedan tres decisiones previas a la publicación. Hay que validar el material audiovisual y la marca, confirmar el canal de reservas y las prestaciones vigentes, y definir el dominio. No se publicaron archivos, no se cambiaron DNS, no se hicieron commits ni se enviaron mensajes.

## A. Cambios realizados

- **Identidad y lenguaje.** Conservé el encuadre del domo, el águila, el nombre con «del» en cursiva, Cormorant Garamond y Work Sans. El marfil y el verde pino mantienen la relación con el parque. El salón conserva su gama cálida. Sigue vigente el carrusel manual de tres escenas, con sus flechas e indicador. La bienvenida, el ingreso al domo y los capítulos de descanso mantienen su movimiento. [Comparación antes y después](controles/portadas.jpg), con el estado anterior a la izquierda.
- **Voz.** El complejo habla de vos, invita a elegir fechas y explica cuándo corresponde esperar su respuesta. Acorté textos de alojamiento, reuniones y celebraciones. Reemplacé afirmaciones imprecisas y referencias internas por lo que puede hacer el huésped. Los importes, servicios incluidos y disponibilidad se consultan.
- **Contacto.** El número se define una vez en `place.mobile`, en [contenido](../src/content.mjs). Teléfono, WhatsApp, textos y datos estructurados se derivan de ahí. El calendario usa fechas de Mendoza. Revisé enteros, días pasados, llegada y salida, datos opcionales, tildes y signos. La persona puede editar el borrador y decide si lo envía. El sitio no gestiona cupos ni pagos.
- **Navegación.** Corregí el foco al salir del menú, el teclado al recorrer fechas, la selección del calendario y el cierre rápido del visor. Al volver a abrir una imagen, un cierre anterior ya no puede vaciar el visor. Mejoré el gesto táctil interrumpido, la indicación de ampliación en pantallas sin hover y la carga de las imágenes superpuestas al entrar a la sección de descanso.
- **Identidad externa.** Títulos, descripciones por ruta, idioma `es-AR`, datos estructurados `LodgingBusiness` con información de contacto, Open Graph, Twitter Cards, [favicon](../assets/favicon.svg), [icono de inicio](../assets/apple-touch-icon.png) y [tarjeta de marca de 1200 × 630](../assets/compartir/portal.png). La tarjeta se compone con el vector y las tipografías existentes. Evita mostrar instalaciones recreadas en las redes. No existía un manifiesto de aplicación.
- **Publicación.** [Configuración SEO](../src/seo.mjs) y [guía operativa](../README.md). La compilación local protege la indexación. Solo el entorno público con `SITE_ENV=production` y `SITE_URL` definitivo produce canónicas, enlaces absolutos para compartir y sitemap. Hay un 404 propio con regreso al inicio. El límite individual de 25 MiB se controla antes de escribir cada recurso.

## B. Rastros de demostración eliminados

| Hallazgo anterior | Acción |
| --- | --- |
| Aviso de «propuesta web no oficial» en bienvenida, galería, pie y consultas | Quitado. Se conserva la aclaración sobre recreaciones digitales en los lugares donde importa, incluido el recorrido y el visor. |
| Pie con aclaración comercial en lugar de copyright | Año dinámico según Mendoza, nombre, derechos, dirección, ubicación, teléfono, Instagram y WhatsApp. |
| Portadas anteriores en `eventos.html` y `experiencia.html` y lógica de comparación | Originales de código y CSS anterior guardados en [archivo](archivo/) como texto. El sitio empieza en `/`. Las rutas vigentes son `/reservar/` y `/eventos/`. |
| Tarjetas antiguas con controles, texto de otras versiones y presentación del salón descartada | Las capturas antiguas y `share.jpg` quedan fuera de la salida. Se usa la tarjeta institucional. |
| Compilación que copiaba casi todos los recursos | [Lista cerrada](../src/distribution.mjs) con estilos activos, fuentes y sus licencias, iconos, módulos y 44 WebP. Excluye ZIP, documentos, pruebas, imágenes de versiones anteriores y carpetas internas. Se reconstruye la salida para no arrastrar archivos obsoletos. |
| Instrucciones de generación, identificadores de archivos internos y descripciones de propuesta en XMP | Se limpia únicamente el XMP propio de las copias distribuidas. Se mantiene la procedencia digital. Se comprobó que los bloques de imagen coinciden byte a byte con los originales. |
| Código duplicado para abrir HTML desde disco | El paquete HTTP usa los módulos externos. La copia local sigue funcionando desde disco. |

Los controles buscaron variantes de demostración, plantillas, nombres ajenos, URLs locales, mensajes simulados y patrones comunes de credenciales. No aparecieron claves privadas, secretos ni rutas internas en el paquete. Los atributos `placeholder` contienen ayudas para completar los campos. El contenido histórico, los detectores y el código que procesa metadatos conservan términos necesarios para documentar y controlar el proyecto. Los originales, los ZIP y la documentación se mantienen privados respecto del paquete web. Revisar por separado los permisos del repositorio si se comparte.

## C. Funcionalidades verificadas

| Recorrido | Qué se comprobó |
| --- | --- |
| Inicio y navegación | Apertura directa, enlaces del águila y regreso al inicio, saltos a las secciones, navegación del pie y destinos de Reservar, Conocé los domos, consultas y enlaces de regreso. Apertura, cierre y cuatro enlaces del menú móvil. |
| Carrusel y alojamiento | Avance, retroceso, vuelta al principio, teclado, indicador de escena y destino del botón. Cuatro vistas del domo, comodidades, entrada, vuelta al exterior, Escape y tres capítulos al desplazarse. |
| Eventos | Siete categorías y su parámetro `tipo`, preselección de fiesta de 15, cambio de portada del formulario y los ocho valores del selector, incluido «Otro evento». |
| Galería | Siete filtros, expansión de seis a quince imágenes, apertura de las quince ampliaciones, flechas, teclado, gesto lateral simulado, cierre, restauración de foco, reapertura inmediata y conservación del filtro. |
| Estadía | Fecha mínima local, días inhabilitados, salida posterior, cambio de mes y de año, noches, edición, limpieza, flechas y avance de página. Cantidades negativas, números fraccionarios, notación exponencial y campos opcionales. |
| WhatsApp y enlaces externos | Validación del destinatario, mensaje y codificación de cada intención. Comprobación local de los enlaces de teléfono, Instagram, Cómo llegar y Google Maps. Los enlaces internos se verificaron por destino, ancla o petición local. No hay botón flotante independiente. |

**Fuentes.** Las piezas enviadas muestran `2625-668100` en dos avisos, uno con el símbolo de WhatsApp, y Alem Norte 1420 en el aviso de eventos. También anuncian cama matrimonial, cocina, wifi gratuito, cochera, piscina y jacuzzi. Las imágenes de referencia muestran la minipiscina de madera, parrilla, pérgolas y mesas. Las otras piezas respaldan los siete tipos de evento. El título público de [Instagram](https://www.instagram.com/portaldelnevado/) corresponde a Portal Del Nevado. El [enlace de Maps](https://maps.app.goo.gl/VaCGqZ18xbXiaKGYA) redirigió a la ficha del mismo nombre en General Alvear. [Booking](https://www.booking.com/hotel/ar/portal-del-nevado.es-ar.html) también identifica el domicilio. No fue posible comprobar el teléfono desde los datos públicos accesibles de esas redes. No se incorporaron precios, calificaciones, horarios ni capacidades de directorios externos.

## D. Información pendiente de confirmar con la propietaria

1. ¿El WhatsApp **+54 9 2625 668100** sigue recibiendo consultas tanto por alojamiento como por eventos? ¿Es el mismo número para llamadas? ¿El acceso para huéspedes e invitados está en Alem Norte 1420 y coincide con el punto del mapa?
2. ¿Cuál es el dominio definitivo? ¿Hay que priorizar una variante con o sin `www`? ¿El águila redibujada está autorizada para el sitio, la tarjeta social y los iconos o se entregará otro vector oficial?
3. ¿Qué fotografías y videos son definitivos y tienen permiso de uso comercial, incluidas las personas que aparecen? ¿Qué escenas reproducen correctamente cada espacio?
4. ¿Cuántos domos hay, qué capacidad y tipo de cama tiene cada uno, y qué incluye cada tarifa? ¿Todos tienen cocina y acceso a cochera y wifi gratuito?
5. ¿Cuándo y cómo se usan la piscina, el jacuzzi, la minipiscina y la parrilla? ¿Hay turnos, cargos o restricciones? ¿Qué espacios son compartidos?
6. ¿Qué horarios, estadía mínima, desayuno, limpieza, condiciones para menores y mascotas, pagos, seña y cancelaciones se comunican por cada canal?
7. ¿Qué capacidad tiene el salón según el armado? ¿Qué alternativas ofrecen para ceremonias en el parque y qué incluyen en cuanto a catering, ambientación, sonido, mobiliario y horarios?
8. ¿Hay un aviso institucional sobre el tratamiento de consultas por WhatsApp o condiciones de reserva ya aprobadas? Revisar si corresponde incorporarlos antes del lanzamiento. No se redactaron políticas ni condiciones sin esa información.

No hace falta publicar tarifas ni políticas operativas para poder responder una consulta. No se atribuyeron antigüedad, premios, descuentos, testimonios, distancias turísticas, cantidad de huéspedes, un correo electrónico ni prestaciones adicionales.

## E. Material audiovisual pendiente de reemplazo

Las 15 escenas son **recreaciones con IA**. Ninguna acredita la distribución, el equipamiento exacto o un acontecimiento real. No se generaron ni incorporaron nuevas escenas. No hay videos activos. Las 15 aparecen en la galería y el visor. La tabla indica dónde más se utilizan y qué verificar.

| Clave | Otros usos | Control al sustituir |
| --- | --- | --- |
| `escape` | Portada 1, exterior, consulta de estadía | Fachada, ubicación de domos y luz. Conservar el espacio superior del título y el encuadre móvil. |
| `piscina` | Portada 2 y primer capítulo | Forma circular, entorno y distancia a los domos. |
| `celebrar` | Portada 3, bloque del salón, cumpleaños y formulario de eventos | Ambientación y vajilla reales, sin sugerir servicios incluidos. |
| `agua` | Bienvenida y entorno | Relación real entre agua y alojamiento. |
| `interior` | Vista interior, ingreso al domo y enlace de estadía | Ventanas, cama y vista real. Priorizar una toma horizontal adicional para el recorrido. |
| `puerta` | Transición de ingreso | Ubicar la puerta real en el centro de la transición. |
| `cocina` | Vista de cocina | Equipamiento y terminaciones. |
| `jacuzzi` | Segundo capítulo | Tamaño, reposeras y ubicación. |
| `madera` | Segundo capítulo | Modelo y sector de la minipiscina. |
| `mesas` | Bienvenida, aire libre y capacitaciones | Tipo de quincho y mesas. Una foto de una capacitación sería más precisa para eventos. |
| `parrilla` | Aire libre | Formato y disponibilidad de uso. |
| `ceremonia` | Casamientos y formulario | Montaje real y permisos de imagen. |
| `flor` | Fiestas de 15 y formulario | Decoración representativa. |
| `salon` | Bautismos, festejos empresariales, formulario y enlace de eventos | Arquitectura, tamaño y distribución posibles. |
| `copas` | Reuniones y formulario | Usar un montaje real del salón. |

[Detalle de originales](recursos.md). Los fondos completos de `escape`, `interior`, `agua`, `jacuzzi`, `salon` y `celebrar` están en `assets/fotos/`. Los otros nueve están en `assets/escenas/`. Esta última carpeta contiene además 15 variantes `-sm.webp` y 14 variantes `-web.webp`. Las tomas verticales de 760 × 1024 y los fondos de ancho menor a 1920 merecen revisión al ampliar. No se detectaron archivos corruptos.

En la etapa audiovisual, conservar las claves y actualizar `src`, `small`, `full`, `alt` y `kind` de cada entrada en [catálogo](../src/content.mjs). Registrar las dimensiones reales en [sizes.json](../src/sizes.json). Revisar las posiciones de recorte en los tres CSS, la transición de la puerta y los tamaños de imagen para móvil. Ajustar la prueba de procedencia de [distribución](../tests/distribucion.mjs) al ingresar fotos reales, sin retirar los avisos de las recreaciones que sigan en pantalla. No usar los ZIP históricos para publicar.

## F. Resultado de las pruebas

### Compilación y funcionamiento

| Prueba | Resultado |
| --- | --- |
| Node.js 22.19.0 | `node build.mjs` y `node build.mjs --cloudflare` correctos. La copia de revisión que quedó en `dist/` tiene 72 archivos, 7.964.640 bytes en total y un máximo individual de 502.416 bytes. Indexación bloqueada. |
| Configuración de producción aislada | Compilación con dominio reservado solo para la prueba, sin configurar un dominio real. 73 archivos, 7.965.455 bytes con el sitemap y los metadatos absolutos. Se comprobaron las rutas, canónicas, imagen social y reglas de indexación. |
| Pruebas automáticas | [Consultas](../tests/consultas.mjs) con 9 de 9 grupos aprobados en las páginas locales y distribuidas. [Distribución](../tests/distribucion.mjs) aprobada en ambos modos. Verifica recursos autorizados, límites de tamaño, rastros internos, XMP, integridad de WebP, identificadores y referencias ARIA. |
| Sintaxis y textos | `node --check` sobre 23 archivos de JavaScript y módulos contando las copias de distribución. Verificación de los scripts embebidos y JSON. [Revisión de textos](controles/textos-oficial.txt) de las tres páginas y el error 404, sin errores ni advertencias. `git diff --check` sin problemas de espacios. |
| Wrangler 4.173.1 | `deploy --dry-run` correcto. Prueba del servidor **local** con 25 solicitudes. Ocho respuestas 200, cuatro redirecciones 307 de rutas equivalentes y trece respuestas 404 esperadas. `/eventos.html` llega al formulario actual. Las propuestas, `/experiencia.html`, código fuente, pruebas, documentación y el ZIP de 31,9 MiB quedan fuera. Se revisó la página 404 y el enlace de regreso. |
| Chrome, interacciones | [291 comprobaciones en cinco escenarios](controles/recorridos.jpg). Revisé cambios de estado, teclado, navegación móvil y validación. Se interceptó la apertura de WhatsApp para revisar los borradores sin enviar consultas. |
| Chrome, distintos tamaños | [27 de 27 combinaciones](controles/resoluciones.jpg). Se probaron inicio, estadía y eventos en vistas de navegador de **1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 375 × 812 y 360 × 800**. Se revisaron 447 registros de recursos y 432 enlaces, incluidas repeticiones. |
| Consola, red y aspecto | Sin excepciones observadas, avisos relevantes de consola, solicitudes rotas, imágenes sin decodificar o fuentes faltantes en las pruebas finales. Los controles no detectaron desborde horizontal ni colisiones de cabecera y portada. Se compararon las portadas a 1366 y 390 px y se revisó la variante de movimiento reducido a 360 px. |

### Velocidad, accesibilidad y dirección de arte

El [control de rendimiento](controles/rendimiento-oficial.txt) de la portada terminó con **0 fallos y 7 advertencias**. La transferencia fue de 2.439,1 KiB en escritorio y 2.076 KiB en móvil. Las imágenes ocupan 2.293,7 y 1.931,6 KiB respectivamente. En esas dos mediciones locales, CLS 0 y LCP relativo de CPU de 192 y 176 ms. Estos tiempos dependen del equipo y no estiman la velocidad de una visita real.

- En escritorio, el jacuzzi carga 748 px para 309 y la piscina muestra una variante de 748 px a 1293. En celular se descargan fondos anchos para `escape`, `puerta` y `celebrar`. Al preparar el material definitivo conviene generar variantes por encuadre y densidad.
- En la revisión visual móvil, cuatro imágenes verticales de los capítulos se amplían de 316 o 341 a 483 px de alto. Revisar `jacuzzi`, `madera`, `mesas` y `parrilla` a escala real y darles resolución suficiente.

**Control de design-taste-frontend.** [Registro completo con los 76 fallos abiertos, selectores, resoluciones y criterios](controles/diseno-oficial.txt). El verificador de composición de la portada quedó abierto y registró además 40 advertencias. Conservé las decisiones artísticas aprobadas. Los resultados de interacción y velocidad se evaluaron por separado.

| Cantidad | Criterios abiertos | Interpretación y decisión |
| ---: | --- | --- |
| 24 | `edge-left` × 13, `edge-right` × 3, `container-edges` × 8 | El texto, el pie, las imágenes y el mosaico usan sangrías y anchos diferentes. No se unificaron los márgenes de la composición aprobada. |
| 22 | `section-height` × 5, `screen-height` × 4, `screen-short` × 3, `one-section` × 3, `neighbour-ground` × 4, `neighbour` × 2, `one-sided` × 1 | El control espera secciones encuadradas a pantalla completa. El desplazamiento deja ver partes del bloque siguiente y usa composiciones asimétricas. |
| 11 | `section-gaps` × 3, `section-tile` × 2, `row-gap`, `row-lines`, `split-pair`, `top-stagger`, `card-layout`, `one-heading` | Se conservan los cambios de ritmo, el mosaico, los capítulos y las vistas de los domos. |
| 6 | `kit-edited` | Las seis fuentes de movimiento coinciden con el kit instalado al normalizar los finales de línea. La compilación omite comentarios de uso en las copias enviadas al navegador. El verificador compara archivos completos. |
| 5 | `photo-upscale` | Piscina en escritorio y cuatro imágenes móviles. Corregir con los tamaños del próximo lote audiovisual. |
| 4 | `scroll-linked`, `effect-kind`, `spill`, `button-styles` | Animación al desplazarse, dos enlaces con corte diagonal mediante `clip-path` y tres tratamientos de botones según el fondo. Revisar de nuevo el límite de los dos enlaces en dispositivos táctiles físicos. |
| 3 | `copy-headline`, `copy-fact`, `copy-headings` | La marca ocupa el titular, el producto figura en la bajada y se conservan los títulos editoriales. No se añadieron cifras de relleno. |
| 1 | `street-number` | El control no reconoce la fuente del 1420 en los datos estructurados. Coincide con el aviso del salón aportado y el domicilio publicado. Confirmar el ingreso con la propietaria. |

**Excepciones registradas.** Las dos de `phone-number` corresponden al teléfono visible de los avisos y al mismo número internacional en WhatsApp. `hero-lines` y `hero-maxchars` corresponden a la marca de 17 caracteres, que cabe en dos líneas en celular y que el control sustituye por una cadena de 48. La excepción histórica `gaming-suspect` contemplaba un script embebido para detener la entrada en capturas automáticas. El verificador la ignoró al no encontrar esa incidencia en la versión distribuida. No se agregaron excepciones para cerrar el resultado.

**Revisión manual con los criterios de Impeccable.** Evaluación orientativa de 16/20. Accesibilidad 3/4 por las comprobaciones pendientes con lector de pantalla. Rendimiento 3/4 por los recursos gráficos. Coherencia visual 3/4 por los estilos específicos de cada fondo. Adaptación 3/4 por el escalado de algunas imágenes y la falta de teléfonos físicos. Implementación 4/4 por el funcionamiento comprobado de las rutas y formularios, el catálogo centralizado y las pruebas reproducibles.

**Alcance y límites.** El proyecto no define un linter general ni una comprobación de TypeScript. No se ejecutaron ESLint ni `tsc`. El lanzador de Impeccable no estuvo disponible para automatizar el diagnóstico ni guardar la auditoría con su CLI. Se aplicaron sus pautas manualmente y queda este informe. La matriz usa ventanas internas de Chrome local y gestos simulados. Faltan comprobaciones en Safari, Firefox, teléfonos físicos y con tecnologías de asistencia. La revisión de contraste y foco no certifica conformidad WCAG. No se validaron cuentas de mensajería, llamadas, respuestas humanas, visualizaciones de las redes en el dominio real ni disponibilidad comercial.

## G. Estado de preparación para producción

**Publicación pendiente.** La versión local permite revisar con la propietaria los textos, el diseño y los recorridos. No se habilitó la indexación pública.

### Críticos para la publicación

1. **Representación y derechos.** Sustituir las recreaciones en la siguiente etapa, revisar la fidelidad y los permisos del material real y aprobar el águila para los distintos soportes. Mantener las aclaraciones mientras corresponda.
2. **Contacto y oferta.** Validar el número activo, el acceso indicado en el mapa, las comodidades vigentes y los tipos de evento. Corregir cualquier diferencia antes de admitir consultas públicas.
3. **Dominio.** Definir el origen definitivo, configurar las dos variables solo en la compilación pública y controlar las tres canónicas, sitemap, robots, cabeceras, enlaces y tarjeta en ese dominio. Mantener los entornos de revisión protegidos de la indexación.

### Importantes

- Cerrar las preguntas operativas del apartado D. Revisar con la propietaria si corresponde un aviso de privacidad para el contacto o condiciones de reserva. El enlace que abre WhatsApp incluye los datos del borrador en la URL, que puede quedar en el historial. Evitar datos sensibles en las notas.
- Repetir las comprobaciones en iOS y Android, con lector de pantalla y conexión móvil. Verificar las tarjetas sociales cuando haya una URL pública autorizada.
- Resolver los avisos de resolución y peso con las nuevas fotos. Repetir la matriz, la comparación de portadas, el control de enlaces y las pruebas de producción después del reemplazo.

### Mejoras opcionales

- Automatizar las pruebas de compilación y distribución en cada cambio, sin habilitar despliegues desde ramas de revisión.
- Conservar un registro por toma con autorización, fecha, usos, recortes y responsable. Evaluar métricas de rendimiento de visitas reales después de la salida.
