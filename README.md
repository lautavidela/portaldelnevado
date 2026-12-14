# Portal del Nevado · Segunda etapa

Propuesta web no oficial para el complejo de General Alvear, Mendoza. La portada elegida es «Escape en los Domos». Las imágenes son ilustraciones fotográficas generadas con IA a partir de las referencias recibidas.

## Abrir el sitio

Descomprimí la carpeta completa y abrí [index.html](index.html). Podés entrar directamente a [consultar una estadía](reservar/index.html) o [consultar un evento](eventos/index.html?tipo=casamiento). La página, sus tipografías y sus imágenes se sirven en local. Se requiere conexión para navegar a WhatsApp, Instagram y Google Maps.

Los enlaces funcionan al abrir los HTML desde el disco y bajo un servidor estático que resuelva `index.html` en cada carpeta. En HTTP, las rutas son `/`, `/reservar/` y `/eventos/`. Para una prueba local, ejecutá desde la raíz, si disponés de Python 3, `python -m http.server 8000 --bind 127.0.0.1` y abrí [localhost](http://127.0.0.1:8000/). No hace falta configurar un dominio.

## Cloudflare Workers

El archivo [wrangler.jsonc](wrangler.jsonc) configura el Worker `portaldelnevado`. Wrangler ejecuta `node build.mjs --cloudflare` y toma los archivos públicos de `dist/`. Esa carpeta se genera en cada compilación y queda fuera de Git. Los ZIP, las portadas archivadas, las pruebas y la documentación quedan fuera de la salida pública.

Para verificar el paquete sin publicarlo, ejecutá `npx wrangler deploy --dry-run` desde la raíz. En Workers Builds, usá la raíz del repositorio y conservá `npx wrangler deploy` como comando de despliegue. El campo de compilación separado puede quedar vacío. Si la rama está conectada al despliegue automático, un push puede publicar el sitio. Revisá el acceso y los permisos de uso antes de hacerlo.

## Recorrido para una presentación

1. En la primera pantalla, usá las flechas o deslizá para recorrer el parque, la piscina y el salón.
2. En «Dormí diferente», cambiá entre exterior, interior, cocina y entorno. Seguí con «Conocé el interior» y después «Entrá al domo». Podés salir, seguir bajando o consultar una estadía.
3. En «Cada celebración tiene su lugar», elegí un evento. El enlace de consulta lleva la categoría al formulario. También se puede acceder a una consulta en blanco desde «Consultá por tu evento».
4. Abrí la galería, elegí un filtro y probá el visor a pantalla completa.
5. En cualquiera de las consultas, completá el formulario para ver el resumen. «Continuar por WhatsApp» abre un borrador en el número oficial. El visitante decide si lo envía. Para una presentación sin contactos externos, detenete antes de abrir WhatsApp.

## Editar y regenerar

La compilación usa Node.js 22 o posterior, sin paquetes adicionales. Para cambiar contenido, editá [src/content.mjs](src/content.mjs). Ejecutá desde la raíz del proyecto

```sh
node build.mjs
node tests/consultas.mjs
```

El primer comando escribe los tres HTML. El segundo comprueba fechas, mensajes y archivos enlazados. Los cambios manuales en los HTML generados se pierden al compilar. Para probar las interacciones, abrí [tests/navegador.html](tests/navegador.html) mediante el servidor local y esperá que el informe llegue a cinco recorridos. La prueba intercepta la apertura de WhatsApp.

- [Arquitectura y edición](docs/etapa2.md)
- [Inventario y procedencia de imágenes](docs/recursos.md)
- [Pruebas y límites](docs/pruebas.md)

La entrega es estática. Los formularios funcionan con JavaScript. El calendario sirve para pedir fechas. Para conocer cupos, importes y condiciones hay que esperar la respuesta del complejo. No hay pagos ni almacenamiento de consultas. Los HTML tienen `noindex,nofollow`. Esta directiva no restringe el acceso al sitio. La propuesta queda en local y requiere autorización del titular antes de publicarse.

Los documentos [direcciones](docs/direcciones.md), [imágenes](docs/imagenes.md), [verificación](docs/verificacion.md) y [DESIGN.md](DESIGN.md) describen la exploración de la primera etapa. El ZIP de distribución se limita a la dirección elegida. En el repositorio permanecen las otras dos pruebas de portada y el archivo independiente de la primera etapa.
