# Instrucciones para agentes de IA (Antigravity, Gemini, Claude, Cursor…)

Este repositorio es el sitio **digitalizalab.cl**. Se genera con **Eleventy** + **Tailwind CSS** y se publica solo con GitHub Actions al hacer push a `main`.

## Reglas importantes

1. **Edita solo dentro de `src/`.** La carpeta `_site/` es el resultado de la compilación: no la edites ni la subas (está en `.gitignore`).
2. **No escribas datos de la empresa ni precios a mano.** Están centralizados:
   - `src/_data/empresa.json` → razón social, RUT, dirección, correo, WhatsApp, horario e ID de Google Analytics (el Pixel de Meta se retiró en la v2.0).
   - `src/_data/precios.json` → precios **netos** (sin IVA) del sitio web informativo (`landing`), de la renovación y del Pack Web Sercotec (`sercotec`). El Pack Sercotec no tiene link de Webpay y debe quedar en al menos $100.000 neto para calificar para compra asistida.
   - `src/_data/pagos.json` → links de pago de Webpay.cl (Transbank), uno por servicio. Cada link cobra un **monto fijo** que se configura en el Portal de Clientes de Transbank: si cambias un precio en `precios.json`, cambia también el monto del link en Transbank. Los botones se arman con `partials/pago-webpay.njk`: primero «Pagar por transferencia» (botón principal, marcado «Recomendado») y después Webpay (botón secundario, con la casilla de aceptación de los Términos). `cuotasSinInteres` muestra "hasta N cuotas sin interés": déjalo mayor que 0 **solo** si el producto Cuotas Sin Interés está activo en Transbank; si no, ponlo en 0. `transferencia` tiene el banco, el tipo y el número de la cuenta (titular, RUT y correo salen de `empresa.json`): se muestran en la página de pedido, en el punto 5 de `terminos.html` y en `datos-empresa.html`. Si cambia la cuenta, sube la versión de los Términos.
   - **Página de pedido** (`src/pedido.html`, sin indexar y fuera del sitemap): ahí terminan los dos medios de pago. "Pagar por transferencia" lleva a `/pedido.html?servicio=<clave>&pago=transferencia` (datos de la cuenta y envío del comprobante por WhatsApp o correo). Webpay se abre en otra pestaña y la pestaña del sitio no cambia sola (así nadie ve un pedido como pagado sin haber pagado): bajo el botón, el enlace «¿Ya pagaste en Webpay?» lleva a `/pedido.html?servicio=<clave>&pago=webpay` (pago pendiente de confirmación y aviso por WhatsApp). Si agregas un servicio de precio fijo, súmalo en `servicios` de `pedido.html`.
   En las páginas se usan así: `{{ empresa.rut }}`, `{{ precios.landing | clp }}` (→ `$99.990`) y `{{ precios.landing | conIva | clp }}` (→ `$118.988`).
3. **Los precios publicados deben mostrar el IVA** (Ley 19.496, art. 30): usa `+ IVA` junto al neto y el total con `conIva`.
4. **No agregues scripts de Google Analytics, Meta Pixel u otros rastreadores directamente en las páginas.** Se cargan solo con consentimiento desde `src/consent.js.njk` (Ley 21.719). Si necesitas otra herramienta de medición, agrégala ahí, en la categoría que corresponda. Tampoco cargues nada de terceros antes del consentimiento: la letra está alojada en el sitio (`src/assets/fonts`, se carga con `partials/fuentes.njk`); no agregues enlaces a Google Fonts.
5. **Mantén las URLs.** Cada archivo `src/x.html` se publica como `/x.html` y `src/blog/x.html` como `/blog/x.html`. No cambies nombres de archivo sin agregar una redirección. Para enlazar la portada usa `/` o `/#seccion`, nunca `index.html` (crea una dirección duplicada). El sitemap (`src/sitemap.xml`) lleva solo páginas indexables: no agregues las que tienen `noindex` (las legales, `pedido.html`, `404.html`, `onboarding.html`). Excepción: el Pack Web Sercotec se enlaza como **`/sercotec`** (sin .html), porque GitHub Pages sirve `sercotec.html` en esa dirección; los links internos, el canonical, el JSON-LD y el sitemap usan `/sercotec`. No le cambies el nombre al archivo. Lo mismo pasa con **`/onboarding`** (`onboarding.html`): lleva al formulario de inicio de Google y es el enlace que se manda por WhatsApp a quien compra el Sitio Web Informativo. Si se crea un formulario nuevo, cambia `formulario` en la ficha de ese archivo.
6. **Los textos deben coincidir con los Términos y Condiciones** (`src/terminos.html`, `src/entrega-y-reembolso.html`): plazos, correcciones, garantía y precios. Si cambias uno, revisa el otro.
7. **Diseños de muestra ≠ clientes.** «Proyectos reales» en la portada y «Hechos para clientes, hoy en uso» en el portafolio llevan solo clientes con permiso. Los demos van en «Diseños de muestra» y deben decir que no son clientes. En las capturas del menú digital con QR se ocultan los datos personales de la clienta, y no se enlaza el menú publicado, porque los muestra.
8. **"Cotizar" es solo para proyectos a medida y para actualizar o mantener sitios existentes, propios o de terceros** (tiendas con carrito, APIs, automatizaciones, SaaS…: bloque `#a-medida` y `#formulario`, dentro de `#contacto`). Los servicios de precio fijo (sitio web informativo y renovación) se pagan directo con Webpay o transferencia: sus botones llevan a `#servicios` (o a `#precio` en las páginas por rubro), no a cotizar.
   **Excepción: Pack Web Sercotec** (`src/sercotec.html`). Tiene precio fijo (`precios.sercotec`), pero se vende con una cotización formal para el Agente Operador Sercotec y se paga por transferencia (compra asistida o reembolso), sin Webpay ni cuotas. Sus botones llevan al formulario de precalificación `#cotizar` de esa página. Sus condiciones están en el punto 19 de `terminos.html` y el punto 8 de `entrega-y-reembolso.html`: si cambias plazos, documentos o formas de pago, cambia los tres archivos.
9. **Nombre del servicio:** en los textos comerciales y legales el servicio se llama **Sitio Web Informativo** (de una sola página). "Landing page" queda solo como término técnico en el contenido educativo del blog y en las llaves internas (`precios.landing`). Los testimonios de clientes no se editan. El servicio para beneficiarias de Sercotec se llama **Pack Web Sercotec** (línea «Digitaliza Lab · Sercotec»): no uses el logo de Sercotec y mantén visible el aviso de que Digitaliza Lab es un proveedor independiente, que no forma parte de Sercotec ni de los Agentes Operadores.
10. **Sintaxis de plantillas:** las páginas se procesan con Nunjucks. Si necesitas escribir `{{`, `{%` o `{#` literalmente (por ejemplo en CSS o JS), envuélvelo en `{% raw %}…{% endraw %}`.
11. **Colores, letra y bloques.** Los colores son los de las publicaciones: naranjo, negro, blanco, grises cálidos y un durazno claro. Están solo en `src/_includes/partials/tema.css`, como variables (`--color-bg`, `--color-text`, `--color-accent`, `--color-tint`…). En Tailwind se usan con las clases que apuntan a esas variables, definidas en `tailwind.config.js` (`bg-page`, `bg-subtle`, `bg-surface`, `border-line`, `text-fg`, `text-fg-2`, `text-fg-3`, `bg-brand`, `text-on-brand`…); en el CSS propio de una página, con `var(--color-…)`. No sumes otros colores ni escribas hexadecimales o `rgba()` en las páginas.
   Un bloque de color da a esas mismas variables otros valores; adentro se usan las mismas clases: `bloque-naranjo` (barra, inicio y contacto: texto negro, títulos y línea en blanco, botón principal negro), `bloque-negro` (servicios, pie y aviso de cookies) y `bloque-claro` (una caja blanca dentro de otro bloque, como el formulario). Botones: `btn-primary` (uno por bloque, para la acción principal) y `btn-secondary` (contorno); enlaces dentro de un texto: `enlace`; listas desplegables, con la flecha del sitio (`--flecha-lista`, como en `.campo select`).
   Contraste: sobre blanco o durazno, el naranjo no va en textos (se usa en botones, líneas, íconos y detalles). Sobre naranjo, el texto va en negro; el blanco queda para títulos y el logo (24 px o más, o 19 px en negrita). Todo el sitio usa Figtree (`var(--letra)`), sin una segunda letra.
12. **Portada (v4, «Afiche naranja»).** Orden: `#inicio` (el afiche), `#portafolio` (**Proyectos reales**: tres proyectos que van pasando en un panel durazno; el tercero es `#caso-menu-qr`), `#servicios` (Sitio Web Informativo con su precio, `#metodos-pago` y la Renovación), `#soluciones` (las cuatro líneas en un bloque negro, que también es `#a-medida`), `#disenos-muestra` (diseños conceptuales), `#proceso`, `#auditoria` (dos cuadros: Auditoría y acceso a Sercotec), testimonios, `#faq` y `#contacto` (con `#asesoria` y `#formulario`). No cambies esos `id`: los usan los botones, las otras páginas, los anuncios y las UTM.
   - **Contenido:** las preguntas frecuentes se editan solo en `faqGrupos`, arriba de `index.html` (arman la sección y el JSON-LD; `vista` de 1 a 5 son las que quedan a la vista). Las líneas de servicio, los diseños de muestra y los testimonios salen de las listas `lineas`, `muestras` y `voces`, justo antes de su sección.
   - **Estilos y guion:** `partials/estilos-portada.css` (primero celular; desde 900 px, computador) y `partials/portada-js.njk`. La línea que recorre la página se arma por tramos: está explicado al comienzo de los estilos.
   - **Proyectos que rotan:** el panel es una fila que se desliza (`scroll-snap`). Cada 6 segundos pasa al siguiente: el tiempo lo lleva la línea que se llena sobre cada nombre (animación `llena`). Se detiene con el botón de pausa, el mouse, el dedo, el teclado o fuera de la vista. Un enlace a `#caso-menu-qr` muestra ese proyecto y lo deja en pausa.
   - **Lo que se abre:** un testimonio, la renovación o el formulario cambian un dato (`data-abierto`, `data-voz-activa`) y el CSS muestra lo que corresponde. Sin JavaScript se ve todo: lo escondido depende de la clase `js` del `<html>`. Un enlace a `#formulario` lo abre.
13. **Animaciones.** Solo CSS y `IntersectionObserver`, sin librerías. Usa `transform` y `opacity`, una sola vez al cargar (la línea y los celulares del inicio) o como respuesta a la persona; nada en bucle, salvo los proyectos de la portada, que rotan y tienen botón de pausa. Si la persona pidió reducir el movimiento, `tema.css` las apaga en todo el sitio: por eso lo que se ve no puede depender de que una animación corra. No animes la opacidad del `<h1>` ni de las imágenes del inicio (retrasa el LCP).
14. **Barra, pie y logo: una sola copia.** `partials/barra.njk`, `partials/pie.njk` y `partials/logo.njk` son los mismos en todas las páginas, con sus estilos en `partials/barra.css` y `partials/pie.css`. No copies su código ni hagas otra versión: inclúyelos. Una página con enlaces propios (como `sercotec.html`) define `barraEnlaces` y `barraBoton` antes de incluir la barra; el ejemplo está en el mismo archivo.
15. **Ícono e imágenes para compartir.** `favicon.svg` y `logo-512.png` se enlazan desde `partials/icono.njk`; `og-image.png` sale al compartir casi todas las páginas y `og-portafolio.jpg`, solo el portafolio (1.200 × 630 px las dos). Si cambias una, sube su número de versión (`?v=`) en todas las páginas y en `eleventy.config.js`: las redes y los navegadores guardan la anterior. Las dos muestran las capturas de celular de los proyectos: si cambia una captura, hay que rehacerlas. No pongas precios en ellas: salen también en páginas que cuestan otra cosa, y una imagen no se actualiza al cambiar `precios.json`.
16. **Pantallas angostas y letra grande.** Mucha gente agranda la letra del navegador o amplía la página (un iPhone al 200 % queda en 195 px de ancho). Ninguna página se corre hacia el lado ni deja texto cortado desde 195 px con letra normal y desde 240 px con la letra al 200 %. Para mantenerlo:
   - Los costados de la página van en `px` (no en `rem`) y las cajas llevan un tope: `padding: 1.4rem min(1.4rem, 7vw)`.
   - Los títulos y los precios llevan un tope en `vw`, medido para que quepa su palabra más larga: `font-size: min(1.6rem, 11.5vw)`.
   - Las columnas usan `minmax(0, 1fr)` y los cortes de ancho van en `em`, que siguen la letra elegida (con letra normal, 22em = 352 px, 45em = 720 px y 56.25em = 900 px). En Tailwind, `sm:`, `md:` y `lg:` ya vienen en `em`.
   - Un RUT o un correo dentro de un texto lleva `class="entero"`, y el correo se escribe `{{ empresa.email | replace("@", "@<wbr>") | safe }}`. En los precios destacados, `+&nbsp;IVA`, para que no quede solo en otro renglón.
   - Los diseños de muestra (`src/demos/`) son páginas completas, con su propio CSS y la letra en `px`: no usan `tema.css` ni la barra y el pie del sitio. Sus reglas para pantallas angostas van al final de su `<style>`; si cambias uno, míralo también a 195, 240, 320 y 360 px, y toca lo que se elige o se abre (una cabaña, un cuidado, la ventana del mensaje), porque ahí es donde un nombre se corta.

## Campañas y UTM

Sirven para separar en GA4 el tráfico de Meta, Google y lo orgánico. GA4 solo mide a quien acepta la cookie de Analítica.

- Todo en minúsculas, sin tildes ni espacios; palabras separadas con guion.
- `utm_source`: la plataforma exacta: `facebook`, `instagram`, `google`, `whatsapp`, `email`. **Nunca `meta`**: GA4 no la tiene en su lista de redes sociales, y esas visitas no caen en "Paid Social".
- `utm_medium`: `cpc` (pagado), `social` (orgánico en redes y WhatsApp), `organic` (perfil de Google), `email`.
- `utm_campaign`: qué se promociona y cuándo (`web-99990-dic2026`); `perfil` o `atencion` para enlaces fijos.
- `utm_content`: la pieza o el lugar (`oferta`, `negocio`, `carrusel`, `bio`, `bienvenida`, `formulario-gracias`).
- Nunca en enlaces internos del sitio: GA4 lo tomaría como una visita nueva.

| Dónde | Parámetros (después de `https://digitalizalab.cl/`) |
| --- | --- |
| Bio de Instagram | `?utm_source=instagram&utm_medium=social&utm_campaign=perfil&utm_content=bio` |
| Botón de la página de Facebook | `?utm_source=facebook&utm_medium=social&utm_campaign=perfil&utm_content=boton` |
| Pantalla final del formulario instantáneo de Meta | `?utm_source=facebook&utm_medium=cpc&utm_campaign=web-99990-dic2026&utm_content=formulario-gracias#portafolio` |
| Bienvenida de WhatsApp Business | `?utm_source=whatsapp&utm_medium=social&utm_campaign=atencion&utm_content=bienvenida#portafolio` |
| Anuncios de Meta que lleven al sitio | `?utm_source=facebook&utm_medium=cpc&utm_campaign=web-99990-dic2026&utm_content=oferta` (o `negocio`, `carrusel`) |
| Perfil de Google | `?utm_source=google&utm_medium=organic&utm_campaign=perfil&utm_content=gbp` |

**Eventos de GA4 que envía el sitio.** Marca como eventos clave (GA4 › Administrar › Eventos clave): `click_whatsapp`, `form_whatsapp_open`, `begin_checkout`, `aviso_pago`. También se envían `click_cta` (su `cta_id` es el `data-cta` del botón: por ejemplo `nav_precio` en la barra, `hero_producto` y `hero_proyectos` en el inicio), `click_email` (enlaces de correo de la portada), `book_consultation` (clic hacia la agenda de asesoría; la reserva se confirma en Google Calendar, no en el sitio), `form_submit_incomplete`, `form_whatsapp_fallback` y `form_email_fallback`. No hay evento `purchase`: el sitio no puede confirmar un pago (Webpay se abre en otra pestaña y la transferencia se revisa a mano), y un clic en «Pagar» no es una compra. Si agregas un evento, usa la función `track()` de `partials/portada-js.njk` (o `gtag` solo si existe: lo carga `consent.js`).

**Prueba:** abre `https://digitalizalab.cl/?utm_source=facebook&utm_medium=cpc&utm_campaign=test` en una ventana de incógnito, acepta las cookies y revisa GA4 › Informes › Tiempo real: fuente "facebook / cpc" y campaña "test".

## Estructura

```
src/
  _data/            datos compartidos (empresa.json, precios.json, pagos.json, articulos.json…)
  _includes/
    layouts/articulo.njk     plantilla de los artículos del blog (formato nuevo)
    partials/               piezas compartidas:
      tema.css                                    colores, letra, botones y logo (el único lugar con colores)
      barra, pie, logo, icono, fuentes            lo que va en todas las páginas
      estilos-portada.css, portada-js.njk, iconos.njk     estilos, guion e íconos de la portada
      pago-webpay.njk, .css y -js.njk             botones de pago
      estilos-articulo.css, estilos-legal.css     blog y páginas legales
      colores-portafolio.css                      colores de la marca de cada proyecto, solo para las franjas del portafolio
  index.html        página principal
  blog.html         índice del blog
  blog/             artículos
  pagina-web-psicologos.html   página por rubro
  sercotec.html     Pack Web Sercotec (beneficiarias de programas de Sercotec), publicado como /sercotec
  pedido.html       página de pedido: datos para transferir y aviso de pago (no se indexa)
  onboarding.html   lleva al formulario de inicio (Google Forms) del Sitio Web Informativo; publicado como /onboarding (no se indexa)
  404.html          página de error que GitHub Pages muestra en cualquier dirección inexistente (no se indexa): todas sus rutas empiezan con /
  terminos.html, privacidad.html, entrega-y-reembolso.html, datos-empresa.html
  consent.js.njk    banner de cookies (se publica como /assets/js/consent.js)
  assets/img, assets/js, assets/fonts     archivos que se copian tal cual (fuentes con licencia OFL)
  styles/tailwind.css       estilos fuente de Tailwind
  sitemap.xml, robots.txt, CNAME
eleventy.config.js  configuración y filtros (clp, conIva, fechaLarga…)
tailwind.config.js / tailwind-blog.config.js
docs/superpowers/   diseño y plan del «Afiche naranja» (no se publican)
```

## Cómo agregar un artículo al blog

1. Copia `src/blog/landing-page-chile.html` con un nombre nuevo, por ejemplo `src/blog/mi-articulo.html`.
2. Cambia la ficha de arriba (entre `---`): `title`, `description`, `h1`, `crumb`, `kicker`, `published`, `modified`, `lead`, `related` y `sources`.
3. Escribe el contenido en HTML. Usa `<h2 id="algo">` para las secciones: el índice se arma solo. Una tabla va dentro de `<div class="table-wrap">` y con `<thead>`: en el celular, cada fila se lee hacia abajo con el título de la columna sobre su dato (los pone el filtro `tablas`).
4. Agrega el título en `src/_data/articulos.json`, la tarjeta en `src/blog.html` y la URL en `src/sitemap.xml`.
5. Cita fuentes reales para cada cifra. No inventes estadísticas.

## Comandos

- `npm install` — instala dependencias (una vez).
- `npm start` — compila y abre una vista previa en http://localhost:8080 que se actualiza al guardar.
- `npm run build` — compila todo en `_site/` (lo mismo que hace GitHub al publicar).

Antes de hacer push, ejecuta `npm run build` y confirma que termina sin errores.
