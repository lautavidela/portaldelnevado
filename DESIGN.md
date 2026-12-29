---
name: "Portal del Nevado"
description: "Archivo de identidad inicial. La portada aprobada es Escape en los Domos."
colors:
  pine: "#243d32"
  paper: "#f6f2e7"
  sky: "#344b5b"
  ivory: "#fffcf3"
  action-ink: "#172c29"
  moss: "#596f49"
  wood: "#3c221e"
  linen: "#fff5e5"
  sand: "#f9e2c8"
  cacao: "#432420"
  peach: "#ffdcb7"
typography:
  display-domos:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(80px, 9.7vw, 214px)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  display-experiencia:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(78px, min(8.25vw, 14svh), 172px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.027em"
  display-eventos:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(96px, min(11.5vw, 19svh), 240px)"
    fontWeight: 400
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  script:
    fontFamily: "Italianno, cursive"
    fontSize: "0.82em"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0em"
  body:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  button:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.025em"
rounded:
  pill: "99px"
  circle: "50%"
spacing:
  s-2: "8px"
  gutter: "5.1vw"
  bar: "clamp(94px, 13svh, 130px)"
  base: "clamp(28px, 5.3svh, 72px)"
components:
  button-domos:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.action-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 27px"
  button-experiencia:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 27px"
  button-eventos:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.cacao}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 27px"
  button-contact:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
  navigation:
    typography: "{typography.label}"
  compare:
    rounded: "{rounded.pill}"
    size: "50px"
---

# Portal del Nevado · Etapa 1

Documento histórico. La dirección Domos quedó aprobada y es la única portada pública. Las variantes de Experiencia y Eventos se conservan como antecedentes. Ver [sitio vigente](README.md).

## Overview

**Refugio natural contemporáneo**

En General Alvear, una misma estadía puede empezar en la piscina y terminar con un brindis en el salón. Cada portada presenta el alojamiento y las celebraciones desde un punto de vista distinto.

La etapa 1 compara tres alternativas. El águila, la navegación y los controles mantienen su lugar para que se pueda evaluar el efecto del encuadre y la tipografía. La elección de la identidad definitiva sigue abierta.

- Domos sitúa el nombre en el cielo y deja el parque a la vista.
- Experiencia enmarca la piscina, el interior y el jacuzzi sobre papel crema.
- Eventos combina la luz de la mesa preparada con la caligrafía de una invitación.

[Ver la comparativa](docs/comparativa.jpg) · [Leer las direcciones de arte](docs/direcciones.md)

## Colors

**Contraste con el fondo.** Usá el águila y los textos en tonos claros sobre las escenas oscuras y en verde pino sobre el papel.

- **Domos** combina marfil sobre azul de atardecer con un botón crema de texto verde profundo.
- **Experiencia** combina papel y pino. El musgo destaca «en Mendoza». El menú móvil y la galería de las tres opciones retoman el papel y el pino.
- **Eventos** combina lino sobre madera oscura, caligrafía durazno y botón arena con texto cacao.

## Typography

**Énfasis en el título.** Reservá la cursiva o la caligrafía para un solo fragmento del título. Conservá Work Sans en las acciones.

Cormorant Garamond compone la marca, el nombre con «del» en cursiva y la palabra «Celebrá». Instrument Serif permite que «Una pausa» y «en Mendoza» entren entre los arcos. Italianno enlaza las palabras de «a tu manera».

Los tamaños del encabezado YAML corresponden a escritorio. En el celular (hasta 600 px), el nombre pasa a dos líneas y el tamaño de los titulares se adapta al ancho y al alto disponibles.

## Layout

Cada portada ocupa al menos el alto visible. La cabecera reúne marca, navegación y consulta. En el borde inferior quedan la ubicación a la izquierda y el cambio de propuesta a la derecha.

En formato vertical o cuadrado, el domo principal ocupa el primer plano, las tres ventanas de Experiencia pasan debajo del texto y la invitación baja para dejar visibles las flores. El menú se despliega a pantalla completa hasta 880 px. La galería se apila hasta 740 px y vuelve a dos columnas en horizontal con poca altura.

## Elevation & Depth

Los degradados oscurecen las áreas de lectura de Domos y Eventos. Los diálogos usan un fondo oscuro translúcido. Las superficies carecen de sombras proyectadas. El movimiento del mouse desplaza las imágenes unos píxeles. La preferencia de movimiento reducido desactiva las transiciones y ese desplazamiento.

## Shapes

Los botones de texto tienen extremos redondos. Las flechas y el cierre son circulares. En Experiencia, dos arcos y un círculo con borde crema se convierten en tres arcos en formato vertical o cuadrado.

## Components

- **Navegación.** Un subrayado indica la portada actual. El foco de teclado tiene un contorno de 2 px separado 5 px del control.
- **Acciones.** El botón lleno de la portada abre la galería. El enlace de borde fino abre WhatsApp. Al pasar el puntero, la flecha acompaña la dirección del enlace.
- **Comparación.** Dos flechas y una línea de progreso en tercios indican la posición. Las teclas de dirección cambian de portada o de foto si la galería está abierta.
- **Galería.** Seis miniaturas permiten cambiar la escena. El contorno verde marca la selección. La consulta cambia según se vea el alojamiento o el salón.

## Do's and Don'ts

- Conservá el águila de alas extendidas junto al nombre del complejo.
- Mantené visibles la consulta y el acceso a las tres propuestas en el celular.
- No presentes las escenas recreadas con IA ni el águila redibujada como material oficial sin validarlas con el complejo.
- No uses la caligrafía de Eventos para instrucciones ni datos de contacto.
