---
name: Signal_IA
description: IA que rinde cuentas. Dirección visual "Señal clara".
colors:
  tinta: "#0B0B0C"
  tinta-2: "#161615"
  grafito: "#232322"
  linea-oscura: "#333333"
  acero: "#58585A"
  niebla: "#A3A3A1"
  linea: "#D8D8D4"
  tiza: "#F3F3F1"
  papel: "#FFFFFF"
  senal: "#FFD100"
  senal-hover: "#FFDC3B"
  error: "#B3261E"
  ok: "#1E6B47"
typography:
  display:
    fontFamily: "Futura PT, Futura, Jost, Century Gothic, sans-serif"
    fontSize: "clamp(3.3rem, 9.4vw, 9.6rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "0.005em"
  h2:
    fontFamily: "Futura PT, Futura, Jost, Century Gothic, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.012em"
  h3:
    fontFamily: "Futura PT, Futura, Jost, Century Gothic, sans-serif"
    fontSize: "clamp(1.9rem, 2.6vw, 2.4rem)"
    fontWeight: 500
    lineHeight: 1.05
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  none: "0"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  section: "clamp(80px, 11vh, 136px)"
  gutter: "clamp(20px, 5vw, 80px)"
components:
  button-senal:
    backgroundColor: "{colors.senal}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 1.45rem"
  button-senal-hover:
    backgroundColor: "{colors.senal-hover}"
  button-tinta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.tiza}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-ghost:
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    height: "48px"
  input:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    height: "48px"
  resaltado:
    backgroundColor: "{colors.senal}"
    textColor: "{colors.tinta}"
---

# Design System: Signal_IA

Fuente de verdad visual para personas y agentes. El código vive en `assets/css/signal.css`; los tokens, en `assets/tokens/`. La estrategia y los datos que no se pueden inventar están en `PRODUCT.md`. La guía navegable está en `02-guidelines/index.html`.

## Overview

"Señal clara": un estado de cuenta llevado a escala de galería. Tinta y tiza son el mundo; el amarillo señal marca lo único que importa en cada pantalla. La tipografía hace el trabajo de la imagen: Futura a gran escala para afirmar, Inter para explicar y para los números. La marca no se parece a la categoría de IA (sin cerebros, redes neuronales, degradados ni violeta) porque su promesa es otra: resultados medidos y explicados.

Nació de combinar dos propuestas: de "Rinde cuentas" (A) toma el mundo y el rigor; de "Pizarra clara" (B), la disciplina de explicar y el círculo de anotación; del speed run "La señal", el amarillo y el cursor del monograma S_.

## Colors

### Primary
- **Tinta** `#0B0B0C`: texto, bandas oscuras (hero, método, pie), logotipo.
- **Tiza** `#F3F3F1`: fondo de lectura. **Papel** `#FFFFFF`: superficies, campos y listados sobre tiza.

### Secondary
- **Señal** `#FFD100` (Pantone 109 C aprox.): resaltado detrás de la cifra clave, CTA principal sobre tinta, banda de conversión (una por página), barra del logotipo sobre tinta.

### Neutral
- **Acero** `#58585A`: texto secundario sobre tiza (6.39:1). **Niebla** `#A3A3A1`: texto secundario sobre tinta (7.79:1). **Grafito** `#232322`, **Línea** `#D8D8D4`, **Línea oscura** `#333333`: superficies y filetes.
- **Error** `#B3261E` y **OK** `#1E6B47` solo para estados.

### Named Rules
- **Una señal por pantalla.** El amarillo aparece una vez por pantalla y nunca pasa del 5% de una pieza, salvo la banda de conversión y las historias de Instagram.
- **El amarillo nunca es texto sobre claro.** Amarillo sobre tiza mide 1.32:1. Sobre claro, el amarillo solo va de fondo detrás de texto tinta (13.46:1).
- **Una sola serie destacada por gráfico.** Todo en gris (niebla o acero); la serie o el dato que responde la pregunta, en señal con borde tinta.

## Typography

- **Display: Futura PT 500** (licencia ParaType/Adobe Fonts). En web cae a Jost (OFL, en `assets/fonts`). Mayúsculas solo para afirmaciones de hasta seis palabras ("IA QUE RINDE CUENTAS"). Interlineado 0.9.
- **H2 y H3: Futura 500 en tipo oración**, interlineado 0.98 a 1.05, tracking ligeramente negativo.
- **Texto e interfaz: Inter 400/500/600**, 17 px, interlineado 1.55, máximo 68 caracteres por línea.
- **Datos: Inter con cifras tabulares** (`font-variant-numeric: tabular-nums`), números alineados a la derecha.

### Hierarchy
Display (hero, una vez por página) > H2 (titular de sección que concluye) > H3 > lead 20 px > texto 17 px > pequeño 14 px > etiqueta 12 px en mayúsculas +0.08 em (solo UI y encabezados de tabla, nunca como antetítulo).

### Named Rules
- **El titular concluye.** "Resultados medidos, no promesas." en vez de "Nuestros resultados".
- **Sin antetítulos.** Ninguna etiqueta pequeña encima de un titular.

## Layout

- Retícula de 12 columnas, contenido máximo 1440 px, margen lateral `clamp(20px, 5vw, 80px)`, medianil 24 px.
- Bandas de color a todo el ancho; el cambio de banda reemplaza a la sombra. Orden típico: tinta (hero) > tiza (resultados) > papel (servicios) > tinta (método) > tiza (fundador) > señal (conversión) > tinta (pie).
- Una sección por pantalla, titular primero, separación vertical `clamp(80px, 11vh, 136px)`.
- Móvil: una columna, botones a todo el ancho, barra fija "Agendar diagnóstico" que aparece cuando el botón del hero sale de pantalla y se oculta en el formulario.

## Elevation & Depth

Sin elevación. Sin sombras en interfaz, sin desenfoques, sin vidrio. La profundidad viene del contraste entre bandas tinta y tiza y de los filetes de 1 px. Única excepción: maquetas de aplicaciones en la guía, con una sombra suave con desplazamiento.

## Shapes

- Fotos, tarjetas, bandas, campos y tablas: esquinas rectas.
- Botones, pestañas y chips: píldora completa (999 px). No hay radios intermedios.
- Recursos gráficos: la barra (guion bajo y cursor), el resaltado señal, la doble línea de total (4 px double), el círculo de anotación (trazo con un corte), línea base punteada con su punto.

## Components

### Buttons
- **Señal**: fondo amarillo, texto tinta, píldora, 48 px de alto. CTA principal sobre tinta.
- **Tinta**: fondo tinta, texto tiza. CTA principal sobre claro y sobre la banda señal.
- **Fantasma**: borde 1 px del color del texto. Acción secundaria.
- Hover: cambio de color en 140 ms; la flecha avanza 3 px. Press: escala 0.97. Deshabilitado: 45% de opacidad.
- El texto del botón es verbo + objeto: "Agendar diagnóstico", "Ver resultados", "Medir mi caso".

### Libro de resultados (tabla)
Encabezados en etiqueta, filetes de 1 px, cifras tabulares a la derecha, resultado en Futura grande y fila de total con doble línea. En móvil, cada fila se apila con su etiqueta.

### La conciliación (hero)
Tabla de cuatro filas (reto, datos, solución, resultado) que entra fila por fila (420 ms, ease-out, 200 ms entre filas), traza la doble línea y resalta el resultado en amarillo. Corre una vez al cargar y al elegir otro caso. Con movimiento reducido se muestra el estado final.

### Campos
Fondo papel, borde tinta de 1 px, foco con anillo tinta de 3 px, error en rojo con mensaje que nombra el problema y la solución.

### Motion
`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Duraciones 140, 220, 420 y 900 ms. Un momento por página; nada aparece por hacer scroll salvo el gráfico del método, una vez.

## Do's and Don'ts

**Do**
- Citar cada cifra con su fuente y confirmarla con el cliente antes de publicar.
- Usar la barra del nombre como cursor al final de las afirmaciones grandes.
- Tratar las fotos de Ariel en blanco y negro (`grayscale(1) contrast(1.08)`).
- Escribir de usted, con cifras antes que adjetivos.

**Don't**
- Cerebros, redes neuronales, robots, hologramas, partículas o degradados.
- Violeta, azul eléctrico o turquesa: es el territorio de la competencia.
- Amarillo como texto sobre claro, o más de una señal por pantalla.
- Monoespaciada como disfraz "técnico"; solo para código real.
- Inventar clientes, testimonios, precios o resultados.
