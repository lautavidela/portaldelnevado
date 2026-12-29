# Portal del Nevado

Sitio del complejo turístico y salón de eventos de General Alvear, Mendoza. La portada aprobada es «Escape en los Domos». [Informe interno y pendientes de publicación](docs/auditoria.md).

## Abrir y mantener

El proyecto es estático. Usá Node.js 22 para generar los archivos, sin instalar paquetes. Editá las fuentes y regenerá los HTML.

```sh
node build.mjs
node tests/consultas.mjs
node build.mjs --cloudflare
node tests/distribucion.mjs
```

El primer comando actualiza [inicio](index.html), [estadías](reservar/index.html) y [eventos](eventos/index.html). Se pueden abrir desde el disco. El segundo comprueba fechas, mensajes, plantillas, enlaces y catálogo. El tercero **recrea la carpeta generada `dist/`**. El cuarto controla la lista de archivos, la integridad de las imágenes y los metadatos de esa distribución. Guardá los originales fuera de `dist/`.

Para revisar por HTTP, serví `dist/` en la interfaz local. Por ejemplo, con Python instalado, usá `python -m http.server 8000 --directory dist --bind 127.0.0.1`. Solo el entorno local de Wrangler reproduce también la página 404, las redirecciones y las cabeceras de Cloudflare. Podés usar `npx wrangler dev --local --ip 127.0.0.1` para esas comprobaciones. El simulacro `npx wrangler deploy --dry-run` prepara el paquete sin publicarlo.

Para los dos controles internos de navegador hace falta servir la raíz en otra dirección **solo local** después de compilar `dist/`. Con `python -m http.server 8001 --bind 127.0.0.1`, abrí [interacciones](http://127.0.0.1:8001/tests/navegador.html) y [resoluciones](http://127.0.0.1:8001/tests/responsive.html). Las pruebas usan las páginas de `dist/` e interceptan los borradores de WhatsApp. El sitio por sí mismo sí abre el canal real.

## Configuración para publicación

[Wrangler](wrangler.jsonc) ejecuta `node build.mjs --cloudflare` y distribuye exclusivamente `dist/`. Las rutas son `/`, `/reservar/` y `/eventos/`. La carpeta del repositorio contiene material interno y nunca se debe usar como directorio público. Un push a una rama conectada puede activar un despliegue automático.

- El modo predeterminado incluye `noindex,nofollow`, `X-Robots-Tag` y `robots.txt` restrictivo. No genera canónicas ni sitemap. La exclusión de buscadores no restringe el acceso de personas con el enlace.
- Cuando se aprueben los pendientes de la [auditoría](docs/auditoria.md), configurá solo en el entorno de compilación público `SITE_ENV=production` y `SITE_URL` con el origen HTTPS definitivo, sin ruta. El build exige ambos datos para activar la indexación. Las versiones de revisión deben conservar `SITE_ENV` vacío. Verificá si el mismo artefacto se sirve desde dominios alternativos.
- El modo público genera URLs absolutas para compartir, canónicas y mapa del sitio. Las consultas con `?tipo=` comparten la canónica de eventos. La página 404 permanece excluida. Verificá la vista previa real del enlace después de habilitar el dominio.

## Archivos principales

| Archivo | Responsabilidad |
| --- | --- |
| [Contenido](src/content.mjs) | Datos comerciales, teléfono único `place.mobile`, enlaces, servicios, eventos y catálogo |
| [Portada](src/landing.mjs) y [consultas](src/forms.mjs) | Secciones, llamadas a la acción y controles |
| [Plantilla](src/layout.mjs) y [SEO](src/seo.mjs) | Cabecera, iconos, estilos, rutas públicas y datos estructurados |
| [Distribución](src/distribution.mjs) | Recursos permitidos, metadatos de copias de imágenes y página 404 |
| [Interacciones](assets/sitio.js) y [calendario](assets/consulta.js) | Galería, menú, recorrido, mensajes y fechas en hora de Mendoza |
| [Tarjeta](src/compartir.html) | Composición de marca para exportar a `assets/compartir/portal.png` a 1200 × 630 px |

Las imágenes actuales son recreaciones. Consultá [inventario y procedencia](docs/recursos.md) y [mapa de sustitución](docs/auditoria.md#e-material-audiovisual-pendiente-de-reemplazo). La documentación histórica de diseño, los ZIP y [archivos de la etapa inicial](docs/archivo/) quedan fuera del sitio. Los informes previos de pruebas y las capturas antiguas documentan las etapas anteriores.
