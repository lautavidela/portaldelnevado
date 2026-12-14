GATE: OPEN 68 (rounds used up)

# Pruebas de la segunda etapa

La herramienta de diseño agotó sus tres rondas. El resultado queda abierto. El [informe completo de diseño](controles/diseno.txt) identifica cada observación, su ubicación y las cinco excepciones. La revisión del encargo y la prueba funcional son evaluaciones independientes.

## Excepciones aplicadas

1. El módulo original de movimiento integra una comprobación de Chrome sin interfaz que detiene la entrada para capturas. Se conservó el módulo intacto.
2. El teléfono en el pie figura en las piezas del cliente.
3. El enlace de WhatsApp usa el mismo número con prefijo internacional.
4. La prueba de longitud reemplaza la marca fija por un titular hipotético de 48 caracteres.
5. La prueba de cantidad de líneas usa esa misma sustitución. La versión móvil muestra el nombre real en dos líneas.

## Observaciones abiertas

| Grupo | Hallazgo y criterio de entrega |
| --- | --- |
| Alturas, límites y espacios | El verificador pide bloques de una o dos pantallas completas, márgenes uniformes y separación estricta. En esta propuesta conviven encabezado persistente, capítulos fijos, imágenes a sangre, mosaico expandible y pie compacto. Se priorizó la lectura continua. |
| Alineación | La introducción usa alturas diferentes y el selector de domos centra los textos junto a la imagen. Los enlaces de consulta comparten una diagonal. Sus cajas rectangulares se superponen en la medición. |
| Galería | La composición alterna escalas, un panorama y columnas desiguales. El detector califica el mosaico como tarjetas y considera irregular su última fila. |
| Movimiento | El control desaconseja efectos de desplazamiento en sitios de hospitalidad. El encargo pide una narrativa visual al desplazarse. Se conservan transiciones, dos módulos de movimiento y un modo reducido. |
| Texto y botones | Se conservan el nombre como titular, el subtítulo descriptivo, la ubicación y los títulos editoriales pedidos. El botón de la portada mantiene sus colores y la consulta en fondo claro invierte el contraste. |
| Resolución | Cuatro observaciones en móvil señalan el tamaño CSS efectivo de los dípticos de descanso. Los archivos pequeños son de 560 píxeles de ancho. El recorte puede perder nitidez según pantalla. También hay una advertencia por ampliar la vista vertical del interior en escritorio. |

La [comprobación complementaria de composición](controles/composicion.txt) cubrió 1440 × 900, 1024 × 768, 820 × 1180, 768 × 1024, 390 × 844 y 320 × 568. Sus observaciones de márgenes, altura, aire y titulares de prueba permanecen registradas. El [análisis de textos](controles/textos.txt) por separado dio cero errores y cero advertencias en las tres páginas.

## Pruebas funcionales

- `node build.mjs` generó las tres páginas. `node --check` comprobó los dos archivos de interacción.
- `node tests/consultas.mjs` completó siete pruebas. Incluyen medianoche en Mendoza, cruce de mes y año, febrero bisiesto, finales inválidos, omisión de campos, codificación de símbolos, anclas, recursos, módulos integrados en el HTML y categorías de consulta. Del 15 al 18 de enero de 2027 se cuentan tres noches.
- [Prueba interactiva en navegador](../tests/navegador.html) en Chrome local, con cinco recorridos y 91 comprobaciones correctas en la ejecución revisada. El total puede cambiar según el número de días del mes actual. El ensayo reemplazó `window.open` por un registro en memoria. Se verificaron enlaces y borradores sin abrir WhatsApp ni contactar al complejo.
- En el alojamiento se ensayaron selección con teclado, fechas pasadas, cambio de llegada, nueva salida, limpieza, otra combinación de huéspedes, cantidad de domos, nombre, símbolos especiales y validación de adultos.
- En eventos se comprobó la preselección de quince, la validación de invitados y fecha anterior, el cambio de categoría y de imagen, y los borradores con y sin fecha.
- En la portada se probaron menú, flechas, retorno a la primera escena, vistas del domo, los siete destinos de consulta, los filtros, ampliación, teclado, gesto simulado y cierre del visor. Se verificaron entrada y salida con Escape, y primera imagen de la piscina.
- Se revisaron capturas de las tres páginas en 1920 × 1080, 1366 × 768, 768 × 1024, 390 × 844 y 360 × 800. También se capturó la portada con movimiento reducido a 390 × 844. En el recorrido ancho la herramienta avisó de carga lenta en dos imágenes de capítulos inicialmente ocultos. Las imágenes de madera y parrilla sí se ven en la captura completa.
- Se compararon los primeros pantallazos con los de la etapa 1 a 1366, 768 y 390 píxeles. La diferencia media absoluta por canal RGB fue inferior a 0,08 sobre 255 en las tres comparaciones.

## Rendimiento

[Medición completa de la portada](controles/rendimiento.txt). Una ejecución local en Chrome sin interfaz por ancho, con transferencia de todos los tramos recorridos. Los tiempos solo son orientativos. Otras comprobaciones corrían durante la medición.

| Ancho | Transferencia inicial del ensayo anterior | Transferencia del ensayo optimizado | LCP local | Desplazamiento de diseño | Solicitudes rotas |
| --- | --- | --- | --- | --- | --- |
| 1440 | 3854,6 KiB | 2479,7 KiB | 260 ms | 0,000 | 0 |
| 390 | 3247,0 KiB | 2310,5 KiB | 176 ms | 0,000 | 0 |

El resultado de rendimiento presenta un fallo y ocho advertencias. Doce usos de imágenes superan en móvil el umbral de ancho natural frente al ancho mostrado. Se conservaron panorámicas para cubrir encuadres verticales y mantener la primera imagen aprobada. La comprobación cita además el peso acumulado, el uso secundario diferido de la foto de portada y el tamaño de algunas escenas. La imagen inicial tiene prioridad alta.

## Alcance

Se probaron las páginas con servidor local en Chrome de escritorio y ventanas emuladas. No se verificaron Safari, Firefox, dispositivos físicos, conectividad móvil real ni la apertura de la aplicación de mensajería. Se verificaron los recursos relativos y módulos integrados para el uso directo desde disco. La captura automatizada sirve siempre por HTTP. El sitio no fue publicado. El lanzador de Impeccable falló al cargar el contexto, por lo que se utilizaron las referencias y archivos locales sin su detector automático.

## Revisión visual independiente

Impeccable revisó las 17 capturas de la extensión elegida. Pidió una corrección de espaciado en los títulos en cursiva. Tras igualarlo al de la portada, se capturó de nuevo la página en los cinco anchos y con movimiento reducido. El veredicto final fue `ship` para esa corrección. El informe automático de diseño corresponde a la tercera ronda, previa a ese ajuste.

- [Captura completa en escritorio](escritorio.jpg)
- [Captura completa en celular](celular.jpg)

Las capturas completas muestran los tres estados consecutivos del mismo bloque de descanso durante el desplazamiento.
