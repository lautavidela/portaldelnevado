# Portal del Nevado · Etapa 1

Abrí **[index.html](index.html)** con doble clic en el navegador. Si recibiste el ZIP, descomprimí la carpeta entera primero. La tipografía, las imágenes y el código se cargan desde la misma carpeta. Para abrir WhatsApp, Instagram o Maps hace falta conexión.

[Ver las tres portadas juntas en escritorio y celular](docs/comparativa.jpg)

| Portada | Qué conviene mirar | Consulta principal |
| --- | --- | --- |
| [01 · Escape en los Domos](index.html) | El nombre en el cielo y la silueta de los domos al atardecer. | Estadía |
| [02 · Experiencia Portal del Nevado](experiencia.html) | Tres ventanas al parque, al interior del domo y al agua. Probá abrir cada foto. | Estadía |
| [03 · Celebraciones Memorables](eventos.html) | La mesa del salón y una composición inspirada en una invitación. | Fecha de evento y visita al salón |

## Cómo comparar

- Usá las flechas de la esquina inferior derecha o las teclas **←** y **→** para cambiar de portada. En el menú también podés ir directo a Domos, Experiencia o Eventos.
- El botón central o **Galería** abre un recorrido por seis imágenes. Seleccioná una miniatura o usá las flechas del teclado. Podés cerrar con la cruz o con **Esc**.
- El botón de consulta de la galería se adapta a la foto. WhatsApp prepara un mensaje que podés editar y enviar. La disponibilidad y la reserva se confirman con el complejo.
- La ubicación abre Google Maps. En el celular, el menú reúne también la dirección, el teléfono e Instagram.
- El sitio respeta la preferencia del sistema de reducir movimiento. La profundidad que sigue al puntero se activa con mouse.

## Antes de publicar

Esta entrega permite elegir una dirección para continuar la landing. Las escenas se reinterpretaron con IA y el águila se redibujó en SVG. Revisá la fidelidad del lugar y de la marca con el complejo. El número publicado es 2625-668100 y los enlaces usan +54 9 2625 668100. Conviene confirmar con el titular que recibe las consultas en esa línea.

## Para continuar el desarrollo

Los HTML ya están generados. Para cambiar los textos, enlaces, el orden de las fotos o la estructura, editá `build.mjs` y ejecutá `node build.mjs`. Solo hace falta Node.js para regenerar los archivos. El comando reemplaza las tres páginas.

- `assets/portal.css` define las tres composiciones y la adaptación a pantalla.
- `assets/portal.js` controla los diálogos, las consultas y el movimiento del fondo.
- `assets/motion` contiene los estilos y el módulo de entrada. Al generar los HTML se integra el módulo para abrir las propuestas sin servidor.
- `assets/fotos` reúne las escenas en WebP, las variantes de menor tamaño y las miniaturas. Las fuentes y sus licencias se encuentran en `assets/fonts`.
- [Información del complejo](PRODUCT.md) · [Dirección de arte](docs/direcciones.md) · [Origen de las imágenes](docs/imagenes.md) · [Verificación](docs/verificacion.md)

Al definir el dominio final, configurá las URL absolutas de las vistas previas de redes y el enlace canónico de la propuesta elegida.
