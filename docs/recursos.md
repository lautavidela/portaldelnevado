# Imágenes, marca y tipografías

## Procedencia

Las referencias aportadas en el encargo muestran los domos, los senderos, el interior de madera con ventanales triangulares, cocina, parque, piscina circular, mesas, jacuzzi, minipiscina japonesa, parrilla y celebraciones. Los avisos aportan la identidad gráfica, la dirección, los servicios anunciados y el teléfono. Las fotos se recibieron como referencias visuales en la conversación. No había una colección de archivos fotográficos originales independientes en el proyecto.

Las quince escenas de la web son recreaciones ilustrativas con IA. No hay fotos de stock ni imágenes de otros alojamientos. El material no acredita la distribución de los espacios, las dimensiones aparentes, las vistas exactas, la decoración, la capacidad o la iluminación real. Ninguna imagen se presenta como documentación de un evento específico. No se aplicó restauración fotográfica a un original del complejo.

El archivo separado `Portal-del-Nevado-Originales-IA.zip` contiene los doce PNG generados que dieron lugar a las quince escenas. Se entrega junto al sitio y queda fuera de la carpeta web distribuible. Las parejas de imágenes se separaron por el centro, descartando una franja de unión de 16 píxeles. Los archivos principales y sus derivados preservan los encuadres sin alterar los PNG.

## Primera etapa

Se conserva `assets/fotos`. Los pedidos de generación se detallan en [imágenes de las propuestas](imagenes.md). La primera escena mantiene el WebP original aprobado.

| Clave | Motivo | Inicio del nombre del PNG |
| --- | --- | --- |
| escape | Domos al atardecer | exec-1b350891 |
| agua | Domo junto al agua | exec-f8eafbe8 |
| interior | Cama y ventanales | exec-70b3eebd |
| jacuzzi | Hidromasaje y reposeras | exec-bed935af |
| celebrar | Mesa con flores y copas | exec-a098803b |
| salon | Interior del salón | exec-f8747a11 |

## Segunda etapa

Los nombres completos de los seis originales nuevos están en [escenas.json](escenas.json). Los archivos finales están en `assets/escenas`.

| Clave | Referencia y resultado | Dimensiones |
| --- | --- | --- |
| puerta | Domo visto de frente para el ingreso ilustrativo | 1672 × 941 |
| piscina | Vista desde el agua con los domos al fondo | 1672 × 941 |
| ceremonia | Montaje en el parque con sillas, lazos y fuente | 1536 × 1024 |
| mesas y parrilla | Sector semicubierto con mesas y parrilla circular | 760 × 1024 cada uno |
| cocina y madera | Cocina del domo y minipiscina de madera | 760 × 1024 cada uno |
| flor y copas | Detalle floral y cristalería del salón | 760 × 1024 cada uno |

El sufijo `-web.webp` distingue los fondos y escenas de navegación optimizados. Las miniaturas `-sm.webp` tienen 560 píxeles de ancho. El visor carga un WebP de mayor calidad desde la propiedad `full` del catálogo. Al reemplazar una imagen hay que actualizar `src/content.mjs`, las dimensiones de `src/sizes.json`, sus variantes, su descripción y su procedencia. Si se incorporan fotografías auténticas, cambiar `kind` por imagen y revisar los avisos generales.

## Logotipo y licencias

`assets/aguila.svg` es una reconstrucción vectorial de la silueta del águila de las piezas publicitarias. Se combina con el nombre en tipografía local. La marca oficial en curvas y el permiso para utilizarla comercialmente siguen pendientes.

Cormorant Garamond y Work Sans se cargan en formato WOFF2 desde `assets/fonts`. Las licencias se incluyen con las fuentes. La carpeta original también conserva las familias de la exploración inicial.

Para publicación, contrastar cada escena con el lugar y obtener autorización del titular. Sustituir las recreaciones que no representen fielmente la arquitectura o las instalaciones. No se han atribuido a la propuesta equipamiento contratado, servicios exclusivos, actividades con animales ni uso de agua climatizada.
