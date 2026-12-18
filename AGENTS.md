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
4. **No agregues scripts de Google Analytics, Meta Pixel u otros rastreadores directamente en las páginas.** Se cargan solo con consentimiento desde `src/consent.js.njk` (Ley 21.719). Si necesitas otra herramienta de medición, agrégala ahí, en la categoría que corresponda. Tampoco cargues nada de terceros antes del consentimiento: las fuentes están alojadas en el sitio (`src/assets/fonts`, se cargan con `partials/fuentes.njk`); no agregues enlaces a Google Fonts.
5. **Mantén las URLs.** Cada archivo `src/x.html` se publica como `/x.html` y `src/blog/x.html` como `/blog/x.html`. No cambies nombres de archivo sin agregar una redirección. Para enlazar la portada usa `/` o `/#seccion`, nunca `index.html` (crea una dirección duplicada). El sitemap (`src/sitemap.xml`) lleva solo páginas indexables: no agregues las que tienen `noindex` (las legales, `pedido.html`, `404.html`, `onboarding.html`). Excepción: el Pack Web Sercotec se enlaza como **`/sercotec`** (sin .html), porque GitHub Pages sirve `sercotec.html` en esa dirección; los links internos, el canonical, el JSON-LD y el sitemap usan `/sercotec`. No le cambies el nombre al archivo. Lo mismo pasa con **`/onboarding`** (`onboarding.html`): lleva al formulario de inicio de Google y es el enlace que se manda por WhatsApp a quien compra el Sitio Web Informativo. Si se crea un formulario nuevo, cambia `formulario` en la ficha de ese archivo.
6. **Los textos deben coincidir con los Términos y Condiciones** (`src/terminos.html`, `src/entrega-y-reembolso.html`): plazos, correcciones, garantía y precios. Si cambias uno, revisa el otro.
7. **Diseños de muestra ≠ clientes.** En el portafolio, la sección "Trabajos reales" solo lleva clientes con permiso. Los demos van en "Diseños de muestra" y deben decir que no son clientes.
8. **"Cotizar" es solo para proyectos a medida y para actualizar o mantener sitios existentes, propios o de terceros** (tiendas con carrito, APIs, automatizaciones, SaaS…: bloque `#a-medida` y formulario de `#contacto`). Los servicios de precio fijo (sitio web informativo y renovación) se pagan directo con Webpay o transferencia: sus botones llevan a `#servicios` (o a `#precio` en las páginas por rubro), no a cotizar.
   **Excepción: Pack Web Sercotec** (`src/sercotec.html`). Tiene precio fijo (`precios.sercotec`), pero se vende con una cotización formal para el Agente Operador Sercotec y se paga por transferencia (compra asistida o reembolso), sin Webpay ni cuotas. Sus botones llevan al formulario de precalificación `#cotizar` de esa página. Sus condiciones están en el punto 19 de `terminos.html` y el punto 8 de `entrega-y-reembolso.html`: si cambias plazos, documentos o formas de pago, cambia los tres archivos.
9. **Nombre del servicio:** en los textos comerciales y legales el servicio se llama **Sitio Web Informativo** (de una sola página). "Landing page" queda solo como término técnico en el contenido educativo del blog y en las llaves internas (`precios.landing`). Los testimonios de clientes no se editan. El servicio para beneficiarias de Sercotec se llama **Pack Web Sercotec** (línea «Digitaliza Lab · Sercotec»): no uses el logo de Sercotec y mantén visible el aviso de que Digitaliza Lab es un proveedor independiente, que no forma parte de Sercotec ni de los Agentes Operadores.
10. **Sintaxis de plantillas:** las páginas se procesan con Nunjucks. Si necesitas escribir `{{`, `{%` o `{#` literalmente (por ejemplo en CSS o JS), envuélvelo en `{% raw %}…{% endraw %}`.
11. **Colores y tema (claro en todo el sitio).** Los colores están solo en `src/_includes/partials/tema.css`, como variables (`--color-bg`, `--color-text`, `--color-accent`…). En Tailwind se usan con las clases que apuntan a esas variables, definidas en `tailwind.config.js` (`bg-page`, `bg-subtle`, `bg-surface`, `border-line`, `text-fg`, `text-fg-2`, `text-fg-3`, `bg-brand`, `text-on-brand`…); en el CSS propio de una página, con `var(--color-…)`. No escribas colores hexadecimales ni `rgba()` en las páginas. Los bloques negros (barra superior, menú, franja de llamada a la acción, pie y aviso de cookies) llevan la clase `bloque-negro`, que da a esas mismas variables sus valores sobre negro: dentro se usan las mismas clases. Botones: `btn-primary` (naranja, uno por bloque, para la acción principal) y `btn-secondary` (contorno); enlaces dentro de un texto: `enlace`. El naranja no va en textos chicos sobre blanco, porque no alcanza el contraste mínimo: se usa en botones, subrayados y detalles. Todo el sitio usa Inter; JetBrains Mono queda solo en la franja «Ideal para» de la portada (sección `#servicios`).
12. **Portada (v3, diciembre 2026).** Orden: hero de marca (`#inicio`), `#soluciones` (las cuatro líneas y el bloque `#a-medida`), `#portafolio` (solo **Proyectos reales**, bloque negro), `#disenos-muestra` (diseños conceptuales), `#servicios` (Sitio Web Informativo y Renovación, con los botones de pago), `#auditoria`, acceso a Sercotec, `#proceso`, testimonios, `#faq`, recursos y `#contacto` (con `#asesoria` y `#formulario`). No cambies esos `id`: los usan los botones, las otras páginas, los anuncios y las UTM. Las preguntas frecuentes se editan solo en `faqGrupos`, arriba de `index.html` (arman la sección y el JSON-LD).
13. **Animaciones.** Solo CSS y `IntersectionObserver`, sin librerías. Usa `transform` y `opacity`, una sola vez (al cargar o al entrar en pantalla) o como respuesta a la persona; nada en bucle. Los estados ocultos dependen de la clase `motion` del `<html>`, que pone el script del `<head>` solo si la persona no pidió reducir el movimiento. No animes la opacidad del `<h1>` ni de la imagen principal (retrasa el LCP).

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

**Eventos de GA4 que envía el sitio.** Marca como eventos clave (GA4 › Administrar › Eventos clave): `click_whatsapp`, `form_whatsapp_open`, `begin_checkout`, `aviso_pago`. También se envían `click_cta`, `click_email` (enlaces de correo de la portada), `book_consultation` (clic hacia la agenda de asesoría; la reserva se confirma en Google Calendar, no en el sitio), `form_submit_incomplete`, `form_whatsapp_fallback` y `form_email_fallback`. No hay evento `purchase`: el sitio no puede confirmar un pago (Webpay se abre en otra pestaña y la transferencia se revisa a mano), y un clic en «Pagar» no es una compra. Si agregas un evento, usa la función `track()` de `index.html` (o `gtag` solo si existe: lo carga `consent.js`).

**Prueba:** abre `https://digitalizalab.cl/?utm_source=facebook&utm_medium=cpc&utm_campaign=test` en una ventana de incógnito, acepta las cookies y revisa GA4 › Informes › Tiempo real: fuente "facebook / cpc" y campaña "test".

## Estructura

```
src/
  _data/            datos compartidos (empresa.json, precios.json, pagos.json, articulos.json…)
  _includes/
    layouts/articulo.njk     plantilla de los artículos del blog (formato nuevo)
    partials/               piezas repetidas: pies de página, menú, banner de cookies, estilos (colores en tema.css)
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
```

## Cómo agregar un artículo al blog

1. Copia `src/blog/landing-page-chile.html` con un nombre nuevo, por ejemplo `src/blog/mi-articulo.html`.
2. Cambia la ficha de arriba (entre `---`): `title`, `description`, `h1`, `crumb`, `kicker`, `published`, `modified`, `lead`, `related` y `sources`.
3. Escribe el contenido en HTML. Usa `<h2 id="algo">` para las secciones: el índice se arma solo.
4. Agrega el título en `src/_data/articulos.json`, la tarjeta en `src/blog.html` y la URL en `src/sitemap.xml`.
5. Cita fuentes reales para cada cifra. No inventes estadísticas.

## Comandos

- `npm install` — instala dependencias (una vez).
- `npm start` — compila y abre una vista previa en http://localhost:8080 que se actualiza al guardar.
- `npm run build` — compila todo en `_site/` (lo mismo que hace GitHub al publicar).

Antes de hacer push, ejecuta `npm run build` y confirma que termina sin errores.
