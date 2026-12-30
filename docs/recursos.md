# Imágenes, marca y tipografías

## Fotografías del complejo

Las 18 imágenes de la galería proceden del material entregado por Portal del Nevado. Las 22 asignaciones manuales usan 17 fotografías. El archivo `src/seleccion.json` vincula cada posición con su derivado en `assets/seleccion` y sus encuadres de escritorio y móvil. Dos posiciones pueden compartir un WebP y mantener focos independientes.

Las escenas aprobadas previamente utilizan `assets/escenas` y las dimensiones de `src/sizes.json`. El sufijo `-sm` indica una miniatura de 560 px y `-web` la variante de contenido. El visor usa la variante sin sufijo. La portada móvil tiene su propio encuadre.

La compilación usa los derivados ya optimizados. Los originales, el inventario privado y las herramientas locales de selección y tratamiento quedan fuera del repositorio. La distribución se limita a la lista de `src/distribution.mjs`.

Los archivos históricos de IA en el repositorio quedan fuera de la lista pública. Para cualquier alta, revisar el encuadre, las personas identificables, la descripción, los filtros y los permisos de uso antes de publicar.

## Logotipo y licencias

`assets/aguila.svg` es una reconstrucción vectorial de la silueta del águila de las piezas publicitarias. Se combina con el nombre en tipografía local. La marca oficial en curvas y el permiso para utilizarla comercialmente siguen pendientes.

Cormorant Garamond y Work Sans se cargan en formato WOFF2 desde `assets/fonts`. Las licencias se incluyen con las fuentes. La carpeta original también conserva las familias de la exploración inicial.
