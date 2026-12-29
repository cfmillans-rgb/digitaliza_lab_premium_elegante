# Afiche naranja: plan de construcción (Implementation Plan)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** llevar la portada elegida, «Afiche naranja», a digitalizalab.cl y vestir las otras 20 páginas con la misma letra, colores, barra, botones y pie, sin cambiar pagos, medición, textos legales ni direcciones.

**Architecture:** los colores siguen en un solo archivo (`partials/tema.css`) con los mismos nombres de variables, así que las páginas interiores cambian solas; barra, pie y logo pasan a una sola pieza cada uno, y la portada se reescribe con estilos propios en `partials/estilos-portada.css`. Sin librerías: Eleventy, CSS y JavaScript del navegador.

**Tech Stack:** Eleventy 3, Nunjucks, Tailwind CSS 3.4 (blog y páginas legales), GitHub Pages. Pruebas con Node y Playwright, fuera del repositorio.

**Spec:** `docs/superpowers/specs/2026-12-28-afiche-naranja-design.md`

## Global Constraints

- Se trabaja solo en la rama de construcción. **No se toca `main`**: publicar necesita una aprobación aparte.
- Precios, RUT, dirección, correo, teléfono y enlaces de pago salen de `src/_data`. Todo precio lleva «+ IVA» y su total.
- Colores solo en `partials/tema.css` (única excepción: `theme-color`, que exige un valor literal y vive en `partials/icono.njk`).
- Naranjo `#fc5f02`, negro `#12110a`, durazno `#ffebdd`; el resto de los valores, en la tabla «Color» del diseño.
- Figtree en todo el sitio: títulos 800, texto 450, botones 750. Nada se carga de terceros antes del consentimiento.
- `vw` y `@media`, sin unidades de contenedor. Cortes: 900 px (dos columnas) y 1.130 px (barra compacta entre ambos). Contenido hasta 1.720 px.
- Solo `transform` y `opacity`, nada en bucle, nada con «reducir movimiento». El `<h1>` y las imágenes de inicio no cambian de opacidad.
- Se conservan los `id` que lista el diseño, los nombres de los eventos y los de los botones medidos. El pie no lleva `id`: hoy sus clics se registran sin lugar, y así se siguen distinguiendo.
- Testimonios, preguntas, textos legales y contenido de las páginas interiores: sin cambios.
- Cada tarea termina con `npm run build` sin errores y un commit propio.

## Review Focus

1. **Computador con barra de desplazamiento visible (Windows) y zoom de 125 % o 150 %.** `vw` cuenta esos 15 px: no debe aparecer desplazamiento lateral ni cortarse un título en otra línea. → Tarea 4.
2. **Llegar desde un anuncio, un artículo o un mensaje a un punto de la portada** (`/#servicios`, `/#formulario`, `/#caso-menu-qr`, `/?utm_source=…#portafolio`). El título queda a la vista bajo la barra, se abre el proyecto o el formulario que corresponde y la dirección conserva los parámetros. → Tarea 5.
3. **Conexión lenta.** El texto se lee antes de que llegue Figtree y no salta cuando llega (CLS menor a 0,1 con la letra demorada 3 s). → Tarea 1 y Tarea 4.
4. **Teléfono acostado o de 320 px.** El menú abierto cabe o se desplaza por dentro; la barra no tapa el contenido. → Tarea 2.
5. **Primera visita en celular, con el aviso de cookies abierto.** No tapa el menú abierto ni deja botones encima de otros, y «Configurar cookies» funciona desde el pie nuevo en todas las páginas. → Tarea 2 y Tarea 3.

## Archivos

| Archivo | Responsabilidad |
| --- | --- |
| `partials/tema.css` | Variables, bloques de color, botones, enlaces, foco y logo |
| `partials/fuentes.njk` | Figtree y sus letras de respaldo |
| `partials/icono.njk` (nuevo) | Ícono de la pestaña, ícono de iPhone y `theme-color` |
| `partials/logo.njk` (nuevo) | Logo, con las letras «DL» dibujadas (no depende de la fuente) |
| `partials/barra.njk`, `barra.css` (nuevos) | Barra, menú de celular y enlace «Saltar al contenido» |
| `partials/pie.njk`, `pie.css` (nuevos) | Pie |
| `partials/iconos.njk` (nuevo) | Macro `ico(nombre, clase)` con los íconos de línea de la portada |
| `partials/estilos-portada.css` (nuevo) | Estilos de la portada y la línea |
| `partials/portada-js.njk` (nuevo) | Comportamiento y medición de la portada |
| Se eliminan | `nav-simple.njk`, `nav-legal.njk`, `footer-simple.njk`, `footer-legal.njk` y las fuentes Inter y JetBrains Mono |

**Pruebas (fuera del repositorio).** `base/` es el `_site` del sitio publicado hoy, compilado antes de empezar.

- `contrato.mjs`: compara lo compilado contra `base/` (páginas, direcciones, títulos, descripciones, canónicas, datos estructurados, texto y enlaces de `<main>`, `id`, precios).
- `comportamiento.mjs`: abre las dos versiones, hace los mismos clics y compara eventos, enlaces y mensajes de WhatsApp.
- `vista.mjs`: capturas y medidas (desborde, renglones de los títulos, objetos tapados) en todos los anchos.
- `acceso.mjs`: teclado, foco, contraste, movimiento reducido y sin JavaScript.
- `peso.mjs`: KB, primer elemento grande (LCP) y saltos (CLS).

---

### Task 1: Colores, letra e ícono

**Files:**
- Create: `src/_includes/partials/icono.njk`
- Modify: `src/_includes/partials/tema.css`, `src/_includes/partials/fuentes.njk`, `tailwind.config.js`, `tailwind-blog.config.js`, y el `<head>` de las 13 páginas con `{% set fuentes %}` y de `layouts/articulo.njk`
- Delete: `src/assets/fonts/inter-*`, `jetbrains-mono-*` y sus dos licencias
- Test: `contrato.mjs`

**Interfaces:**
- Produces: variables del tema, con `--color-tint`, `--color-titulo` y `--color-linea` nuevas; clases `.bloque-claro` (los valores de `:root`, para una caja blanca dentro de un bloque de color), `.bloque-negro` y `.bloque-naranjo`; botones `.btn-primary`, `.btn-secondary`, `.btn-ghost` y `.btn-sm`, `.enlace`; familia `Figtree` con respaldos `Figtree Respaldo` (regular y negrita, con `size-adjust`); `partials/icono.njk` y `partials/fuentes.njk` sin parámetros.

- [ ] **Paso 1.** Escribir `contrato.mjs` con: mismas 25 páginas; `<title>`, descripción, robots, canónica y JSON-LD iguales (se ignora solo el `?v=` de las imágenes); y para las 20 páginas interiores, el texto, los enlaces y los `id` que están dentro de `<main>` (en onboarding, dentro de `<body>`) iguales a `base/`. Correrlo contra una compilación sin cambios: **pasa** (prueba de la prueba). Agregar `sinRastros`: ninguna página del sitio contiene `Inter`, `JetBrains`, `#ff8a42`, `#e07a3a` ni enlaces a otras fuentes, y todas tienen un `theme-color` `#fc5f02`. Correrlo: **falla**.
- [ ] **Paso 2.** `tema.css`: valores del diseño; `.bloque-naranjo` con fondo `--color-accent`, texto negro, `--color-titulo` y `--color-linea` blancos, y dentro `--color-accent` negro, `--color-accent-hover` `#45433a` y `--color-on-accent` blanco. Botones: cápsula, alto mínimo 56 px (44 px en `.btn-sm`), 18 px, peso 750, contorno de 2 px, y se levantan 3 px al pasar el cursor.
- [ ] **Paso 3.** `fuentes.njk`: precarga y `@font-face` de Figtree 300–900, `font-display: swap`, y los dos respaldos sobre `local("Arial")` y `local("Roboto")`, con `size-adjust` calculado de las medidas reales de ambas letras.
- [ ] **Paso 4.** `icono.njk`: `/favicon.svg?v=2`, `apple-touch-icon` a `/assets/img/logo-512.png?v=2` y `theme-color`. Cambiar en cada página la línea del ícono y la de `fuentes` por los dos `include`.
- [ ] **Paso 5.** Reemplazar Inter y JetBrains Mono por Figtree en las dos configuraciones de Tailwind, en los estilos de las páginas y en `consent.js.njk`.
- [ ] **Paso 6.** `npm run build` y `contrato.mjs`: pasa, salvo los logos `#ff8a42`, que salen en la Tarea 2.
- [ ] **Paso 7.** Commit: «Tema: naranjo, negro y durazno de las publicaciones, y Figtree en todo el sitio».

### Task 2: Logo, barra y pie únicos

**Files:**
- Create: `partials/logo.njk`, `partials/barra.njk`, `partials/barra.css`, `partials/pie.njk`, `partials/pie.css`
- Modify: las 19 páginas interiores con barra y pie, y `src/onboarding.html` (solo logo)
- Delete: `nav-simple.njk`, `nav-legal.njk`, `footer-simple.njk`, `footer-legal.njk`
- Test: `contrato.mjs`, `vista.mjs`, `acceso.mjs`

**Interfaces:**
- Consumes: las clases y variables de la Tarea 1.
- Produces: `{% include "partials/barra.njk" %}`, que acepta antes `barraEnlaces` (lista de `{ href, texto }`; si existe, la barra no lleva «Menú») y `barraBoton` (`{ href, texto, externo, origen }`; por defecto, el botón del precio con `data-cta="nav_precio"`). `{% include "partials/pie.njk" %}`, sin parámetros. En la portada los enlaces son `#seccion` y en las demás `/#seccion`. `id`: `mainNav`, `mobileMenu`, `menuToggle`. La barra pone la clase `js` en `<html>` antes de dibujarse y define `--barra-alto` (64 px; 84 px desde 900 px).

- [ ] **Paso 1.** Agregar a `contrato.mjs`: cada página salvo onboarding tiene un `#mainNav`, un `footer.pie` con dirección, correo, teléfono, horario, RUT, cuatro enlaces legales y `data-cookie-settings`; las páginas con enlaces propios conservan los suyos y su botón. Agregar a `acceso.mjs`: en 390 px y en 844 × 390, «Menú» abre, `aria-expanded` cambia, el último enlace se alcanza, Escape cierra y devuelve el foco, y al elegir un enlace se cierra; sin JavaScript los enlaces están a la vista. Correr: **falla**.
- [ ] **Paso 2.** `logo.njk`: cuadro de esquinas redondas, «DL» y punto; sobre naranjo, sin borde y con el nombre en blanco; sobre blanco o negro, con borde y «Lab» naranjos. Letras «DL» como trazos, sacadas de Figtree 800.
- [ ] **Paso 3.** `barra.njk` y `barra.css`: `position: sticky`; enlaces Proyectos, Precio, Servicios, Auditoría y Preguntas (y en celular, además, Guías y Contacto); menú con alto máximo de la pantalla y desplazamiento propio.
- [ ] **Paso 4.** `pie.njk` y `pie.css`: contacto, servicios (con la página para psicólogos), Digitaliza Lab, guías (tres y «Ver todas las guías»), dominio en grande y franja legal.
- [ ] **Paso 5.** Reemplazar barras, pies y logos copiados en las páginas; quitar el espacio superior de la barra flotante y poner `scroll-padding-top` en `barra.css`.
- [ ] **Paso 6.** Compilar y correr las tres pruebas: **pasan** en las 20 páginas interiores.
- [ ] **Paso 7.** Commit: «Una sola barra, un solo pie y el logo de las publicaciones en todas las páginas interiores».

### Task 3: Páginas interiores, bloque de pago y aviso de cookies

**Files:**
- Modify: `partials/estilos-articulo.css`, `partials/estilos-legal.css`, `partials/pago-webpay.css`, `src/consent.js.njk`, y los estilos propios de `auditoria-web`, `sercotec`, `pagina-web-psicologos`, `portafolio`, `pedido`, `blog`, `404` y `onboarding`
- Test: `vista.mjs`, `acceso.mjs`, `comportamiento.mjs`

**Interfaces:**
- Consumes: Tareas 1 y 2.
- Produces: `.pago-opciones` con dos columnas solo si su contenedor lo pide (lo usa la portada); mismas clases y atributos `data-pago*` que hoy.

- [ ] **Paso 1.** `comportamiento.mjs`, parte interior, en `base/` y en la versión nueva: por cada página con pago, enlaces de transferencia y Webpay, bloqueo sin la casilla, aviso y `begin_checkout`; `pedido.html` en sus seis combinaciones de `servicio` y `pago` (textos, enlaces, `aviso_pago`, copiar); formulario de Sercotec; `click_whatsapp` del portafolio; y aviso de cookies: nada de Google antes de aceptar, y rechazar, aceptar, configurar y volver a abrir desde el pie. Los resultados deben ser **idénticos**.
- [ ] **Paso 2.** Títulos a 800 y texto a 450, conservando tamaños; vistos y «Recomendado» en negro (`--color-success` queda solo en «copiado» de `pedido.html`).
- [ ] **Paso 3.** `consent.js.njk`: Figtree, respaldos nuevos y sin las reglas de `#backToTop` y `#stickyCta`. La lógica no se toca.
- [ ] **Paso 4.** Revisar cada página a 360, 390, 768, 1.024 y 1.440 px con capturas, y corregir lo que se vea mal. Contraste AA con `acceso.mjs`.
- [ ] **Paso 5.** Commit: «Páginas interiores, pago y aviso de cookies con la imagen nueva».

### Task 4: Portada, contenido y estilos

**Files:**
- Create: `partials/iconos.njk`, `partials/estilos-portada.css`
- Modify: `src/index.html` (todo el `<body>` y sus estilos; el `<head>`, los datos estructurados y `faqGrupos` se conservan)
- Test: `contrato.mjs`, `vista.mjs`, `peso.mjs`

**Interfaces:**
- Consumes: Tareas 1 a 3.
- Produces: marcado que usa la Tarea 5: `[data-proyecto="0|1|2"]` en los botones y `data-abierto` en `.panel`; `[data-voz="0…4"]` y `data-voz-activa` en `.voces`; `#renovacion-pago` con su botón; `#formulario` con `data-abierto`; `.js-cta-track`, `.js-wa-link`, `.js-email` y `.js-asesoria` como hoy; `faqGrupos[].items[].vista` (1 a 5) para las preguntas a la vista.

- [ ] **Paso 1.** Agregar a `contrato.mjs`, para la portada: los `id` `mainNav`, `inicio`, `portafolio`, `caso-menu-qr`, `servicios`, `metodos-pago`, `soluciones`, `a-medida`, `disenos-muestra`, `proceso`, `auditoria`, `faq`, `contacto`, `asesoria`, `formulario`; los datos estructurados y las 13 preguntas iguales; los cinco testimonios iguales a `base/`; cuatro precios con su total; ocho diseños de muestra con las direcciones de hoy; 15 botones medidos; aviso «No son sitios de clientes» y aviso de proveedor independiente; y ningún color escrito a mano. Correr: **falla**.
- [ ] **Paso 2.** Marcado de las once secciones, en el orden del diseño, con los textos de la maqueta y los datos de `src/_data`.
- [ ] **Paso 3.** Estilos y línea, con las medidas de la maqueta: 4 px y curvas de 132 px en computador; 3 px y 56 px en celular; uniones donde nace la curva y sin bordes de ancho cero a la vista.
- [ ] **Paso 4.** `vista.mjs` a 320, 360, 390, 412, 768, 899, 900, 1.024, 1.130, 1.280, 1.366, 1.440, 1.536, 1.920 y 2.560 px, **con barra de desplazamiento visible**, y con 1,25 y 1,5 de densidad: sin desborde; títulos con los mismos renglones que la maqueta; línea continua.
- [ ] **Paso 5.** `peso.mjs`: hasta 470 KB sin comprimir en celular, LCP en el `<h1>`, CLS 0 con carga normal y menor a 0,1 con la letra demorada 3 s.
- [ ] **Paso 6.** Commit: «Portada nueva: Afiche naranja».

### Task 5: Portada, comportamiento y medición

**Files:**
- Create: `partials/portada-js.njk`
- Modify: `src/index.html`
- Test: `comportamiento.mjs`, `acceso.mjs`

**Interfaces:**
- Consumes: el marcado de la Tarea 4.
- Produces: `track(nombre, datos)`, `abrirProyecto(n)`, `abrirVoz(n)`, `abrirFormulario()` y `alLlegar(hash)`, dentro del script de la portada.

- [ ] **Paso 1.** `comportamiento.mjs`, parte portada, comparado con `base/`: los 15 botones que siguen envían el mismo evento con los mismos datos; `begin_checkout` de `landing` y `renovacion`; el formulario, con seis combinaciones (completo, solo obligatorios, sin nombre, sin contacto, saltos de línea y emoji, y a medida), arma el mismo mensaje, los mismos avisos y los mismos eventos; y nada se envía sin consentimiento. Pruebas nuevas: `nav_precio` y `hero_proyectos`; cada proyecto y cada testimonio se abre y anuncia su estado; «Pagar mi renovación» abre las dos formas de pago; `/#caso-menu-qr` abre el tercer proyecto; `/#formulario` abre el formulario en celular; cada ancla deja su título bajo la barra; los parámetros de la dirección se conservan; el WhatsApp flotante se esconde en contacto y pie. Correr: **falla**.
- [ ] **Paso 2.** Escribir `portada-js.njk`: conservar `track`, los enlaces de WhatsApp, correo y asesoría, el formulario, sus respaldos y `motivoContacto` como están; quitar barra de avance, volver arriba, barra inferior y animaciones de entrada; sumar panel, testimonios, renovación, formulario plegable y llegada por ancla. Los anclajes usan el desplazamiento del navegador (`scroll-behavior` y `scroll-padding-top`), sin interceptar el clic.
- [ ] **Paso 3.** Correr las pruebas: **pasan**.
- [ ] **Paso 4.** `acceso.mjs` en la portada: recorrido con teclado sin trampas y con foco visible, movimiento reducido sin animaciones, sin JavaScript con los tres proyectos, los cinco testimonios, el formulario y los enlaces a la vista, y contraste AA.
- [ ] **Paso 5.** Commit: «Portada: proyectos, testimonios, renovación, formulario y medición».

### Task 6: Logos e imágenes para compartir

**Files:**
- Modify: `src/favicon.svg`, `src/logo.png` (240 × 80), `src/assets/img/logo-512.png`, `src/assets/img/og-image.png` y `og-portafolio.jpg` (1.200 × 630); `?v=2` pasa a `?v=3` en las 14 páginas que usan `og-image.png`, y `og-portafolio.jpg` recibe `?v=2`
- Test: `contrato.mjs`

- [ ] **Paso 1.** Agregar a `contrato.mjs`: las imágenes existen, tienen esas medidas y ninguna pesa más que la de hoy; todas las páginas usan la misma versión. Correr: **falla**.
- [ ] **Paso 2.** Generarlas desde HTML con el logo, la letra y los colores del sitio. `og-image`: título de inicio, precio con «+ IVA» y tres celulares, legible a 300 px de ancho. `og-portafolio`: los tres proyectos reales.
- [ ] **Paso 3.** Correr: **pasa**. Mirar el ícono a 16 y 32 px.
- [ ] **Paso 4.** Commit: «Ícono, logos e imágenes para compartir con la imagen nueva».

### Task 7: Instrucciones del proyecto y limpieza

**Files:**
- Modify: `AGENTS.md` (reglas 4, 11, 12 y 13; eventos y estructura), `README.md`, `src/sitemap.xml` (`lastmod` de la portada)

- [ ] **Paso 1.** Describir las piezas nuevas, los bloques de color, la portada v4 y la prohibición de copiar barra, pie o logo.
- [ ] **Paso 2.** Buscar restos: ningún archivo cita piezas eliminadas ni clases sin uso en `estilos-portada.css`.
- [ ] **Paso 3.** Commit: «AGENTS y README al día con la imagen nueva».

### Task 8: Verificación completa y copia privada

- [ ] **Paso 1.** Correr las cinco pruebas en las 21 páginas y recorrer uno por uno los nueve puntos de «Cómo se da por bueno» del diseño, con su evidencia.
- [ ] **Paso 2.** Mirar capturas completas de la portada junto a la maqueta en 390 y 1.440 px, y de cada página interior antes y después.
- [ ] **Paso 3.** Subir la rama. Preparar una copia privada del sitio para revisarla desde el computador y el celular.
- [ ] **Paso 4.** Pedir el visto bueno. **Publicar (llevar la rama a `main`) queda fuera de este plan** hasta tenerlo.
