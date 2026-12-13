GATE: OPEN 3 (rounds used up)

# Verificación de la etapa 1

La última revisión visual de Impeccable devolvió `ship` para las dos correcciones solicitadas. Quedaron documentados los tres enfoques del encargo y se corrigió el contraste de Domos con el teléfono en horizontal. A 844 × 390, el contraste mínimo medido junto al subtítulo fue de 6,3 a 1.

## Tres observaciones abiertas del control automático

El control de design-taste-frontend sobre `index.html` completó las tres rondas. El resultado se refiere a reglas de contenido y a una prueba con texto distinto al de la entrega.

| Regla | Resultado y decisión |
| --- | --- |
| `copy-headline` | El titular de la primera portada es el nombre comercial. El rubro «Domos geodésicos y salón de eventos» aparece inmediatamente debajo. Conservar esa jerarquía deja el nombre en una línea en escritorio. |
| `copy-fact` | La herramienta no reconoce la ubicación junto al ícono de mapa. «General Alvear, Mendoza» se ve en las tres portadas y enlaza a la ubicación aportada. |
| `hero-maxchars` | Al sustituir el nombre por un titular de prueba de 48 caracteres en 390 × 844, la primera portada mide 956 px de alto. Con «Portal del Nevado» mide 844 px. Si cambia la extensión del título, hay que volver a probar la composición. |

### Excepciones aceptadas

- `phone-number` para la llamada. El cliente proporcionó el 2625-668100.
- `phone-number` para WhatsApp. Los enlaces usan ese número en formato internacional de celular argentino, +54 9 2625 668100.
- `moment-none`. La exploración solicitada termina en la primera pantalla. Se omitieron secciones animadas al desplazarse.
- `hero-lines`. El nombre ocupa dos líneas en celular. La advertencia corresponde a una sustitución artificial por un título de 48 caracteres.
- `gaming-suspect`. El módulo de movimiento provisto por la herramienta identifica Chrome sin interfaz para capturar el final de la entrada. El generador lo integra en el HTML para permitir el uso sin servidor. Los textos, enlaces y controles son los mismos.

El control también advierte sobre el texto del botón superior, la fotografía detrás de la marca y la ubicación, la extensión de una sola pantalla y el peso de la foto en teléfono. Los textos pasaron `copy-lint` en las tres páginas sin errores ni avisos. El control de datos supuestos no señaló afirmaciones. En las pruebas de consistencia también se observaron márgenes de tableta inferiores a los de escritorio y un botón central en móvil que ocupa solo parte del ancho. Ambas decisiones dejan espacio para la foto y están reflejadas en las capturas.

## Pruebas

- **24 vistas en Chrome.** Las tres portadas entraron completas a 1440 × 900, 1366 × 768, 1024 × 768, 820 × 1180, 768 × 1024, 390 × 844, 320 × 568 y 844 × 390. Con los textos definitivos no hubo fallos de maquetación en esas capturas. Al ensayar títulos de entre 46 y 48 caracteres hubo avisos de altura o cantidad de líneas en las tres opciones.
- **189 comprobaciones en cinco vistas interactivas.** Se verificaron el menú, la apertura y cierre de la galería, la carga de fotos, la selección, las flechas de teclado, el destino de los enlaces y el texto de consulta asociado a cada foto. No se hicieron llamadas ni se enviaron mensajes.
- **Rendimiento local.** Se midieron tres cargas por tamaño a 1440 y 390 px, antes del último ajuste de contraste, encuadre y metadatos. Todas terminaron sin solicitudes rotas ni fallos de rendimiento. La tabla recoge las medianas de carga del contenido principal en ese equipo, sin simular una red móvil.

| Portada | Escritorio | Teléfono | Advertencias |
| --- | ---: | ---: | --- |
| Escape en los Domos | 164 ms | 124 ms | El fondo horizontal es más ancho que el teléfono. Se conserva su resolución para cubrir la altura. |
| Experiencia Portal del Nevado | 116 ms | 140 ms | Se usan tres familias tipográficas contando la marca. |
| Celebraciones Memorables | 152 ms | 136 ms | Tres familias tipográficas y un fondo horizontal que se recorta en celular. |

Chrome cargó los archivos desde un servidor local de prueba. Se verificaron por separado las rutas relativas para apertura directa y la sintaxis de los módulos integrados. Quedan sin comprobar Safari, Firefox, los dispositivos físicos, la entrega de consultas a la línea real y el rendimiento en producción. La evaluación visual usó capturas estáticas. El lanzador de Impeccable no pudo iniciar su caché, por lo que su detector automático no estuvo disponible.

## Decisiones de diseño y material de marca

La categoría de trabajo fue `place`. Se tomó la paleta de musgo y arena por los árboles y las superficies claras de los domos. Work Sans se combina con Cormorant Garamond en las opciones 1 y 3, Instrument Serif en la 2 e Italianno en el gesto manuscrito de la 3. El fondo alterna entre fotografía a pantalla completa y papel crema. Las flechas, el águila y la galería mantienen continuidad entre las variantes. Se aplicó un movimiento de entrada y una respuesta sutil de las imágenes al puntero.

La voz usa voseo argentino y referencias concretas al complejo. El nombre y los datos proceden del encargo. No hay formulario, motor de reservas ni dominio de producción. Las consultas abren WhatsApp. La [lista de imágenes](imagenes.md) identifica las seis escenas ilustrativas. Antes de publicarlas conviene cotejar arquitectura, ambientación y símbolo con el complejo y reemplazar las imágenes que difieran del lugar. La [comparativa](comparativa.jpg) permite revisar los encuadres de escritorio y teléfono.