# Auditoría frontend y SEO: estado inicial

Fecha: 18 de diciembre de 2026 · Rama: `claude/funny-volta-8ecof7` · Base: commit `fb64741`.

Todo lo de esta tabla se comprobó en el código o en el sitio compilado (`_site/`). Lo que no se pudo comprobar está en la última sección.

## 1. Inventario técnico

| Elemento | Estado encontrado |
| --- | --- |
| Tecnología | Eleventy 3.1.7 (Nunjucks) + Tailwind CSS 3.4. Sin framework JS. Dependencias mínimas (3 de desarrollo). |
| Publicación | GitHub Actions (`.github/workflows/publicar.yml`) → GitHub Pages al hacer push a `main`. |
| Estructura | `src/` (páginas, `_data`, `_includes/partials`, `_includes/layouts/articulo.njk`), `_site/` generado. |
| Datos centralizados | `empresa.json`, `precios.json`, `pagos.json`, `articulos.json`. Filtros `clp` y `conIva`. |
| Navegación | Portada: cápsula negra fija con menú móvil propio. Blog: copia propia del menú. Artículos: `nav-simple.njk`. Legales y 404: `nav-legal.njk`. Auditoría, Sercotec, psicólogos y pedido: menú propio por página. |
| Formularios | Portada: formulario que arma un mensaje y abre WhatsApp (no envía a servidor). Sercotec: formulario de precalificación (abre WhatsApp). |
| WhatsApp | Enlaces `.js-wa-link` con mensaje predefinido y evento `click_whatsapp`; botón flotante. |
| Pagos | `partials/pago-webpay.njk`: transferencia (principal) → `/pedido.html`; Webpay (secundario) con casilla de Términos obligatoria; enlace «¿Ya pagaste en Webpay?». Evento `begin_checkout`. |
| Calendario | Asesoría gratuita con enlace a Google Calendar (`empresa.asesoriaUrl`) y formulario de diagnóstico (Google Forms). |
| Analítica | GA4 cargado solo con consentimiento desde `consent.js.njk` (Ley 21.719). **Meta Pixel ya no existe** (retirado en v2.0); no se reintrodujo. |
| Cookies | Banner propio con dos categorías (necesarias y analítica); se reabre con `data-cookie-settings`. |
| SEO | `robots.txt` permite todo y apunta al sitemap; `sitemap.xml` con 13 URL indexables; canonical en todas las páginas; JSON-LD en portada, blog, artículos, auditoría, Sercotec y psicólogos. |
| Imágenes | WebP con `width`/`height`; `loading="lazy"` fuera del primer bloque; la imagen del hero con `fetchpriority="high"`. Peso total de imágenes: ~380 KB (la mayor, 49 KB). |
| Fuentes | Inter y JetBrains Mono alojadas en el sitio, subconjunto latino, `font-display: swap`, precarga de Inter. Sin Google Fonts. |
| Legales | Términos (v2.6), Privacidad, Entrega y Reembolso, Datos de la empresa: `noindex` y fuera del sitemap. |

## 2. Medición inicial (laboratorio)

Lighthouse 12, móvil simulado (4G lento, CPU ×4), Chromium local, sitio compilado servido en local. **Son datos de laboratorio, no de usuarios reales.**

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Portada | 92 | 100 | 100 | 100 | 3,0 s | 0 | 0 ms |
| Auditoría | 100 | 100 | 100 | 100 | 1,4 s | 0 | 0 ms |
| Blog | 100 | 100 | 100 | 100 | 1,5 s | 0 | 0 ms |

Estas corridas usaron un servidor sin compresión. Repetida la portada con gzip (como GitHub Pages): rendimiento 98, FCP 1,5 s, LCP 2,3 s, TBT 0 ms, CLS 0.

Build inicial: `npm run build` sin errores (21 archivos).

## 3. Diagnóstico

| Área | Hallazgo | Gravedad | Solución propuesta |
| --- | --- | --- | --- |
| Frontend | El menú y el pie del blog son copias manuales del de la portada: se desactualizan (el del blog decía «Quiero mi web en 72 horas» y llevaba a `#contacto`). | Media | Mismas secciones y CTA en todas las cabeceras; documentar en AGENTS.md. |
| Frontend | El año del pie se calculaba con JS (`currentYear`) aunque existe el dato `anio`. | Baja | Usar `{{ anio }}`. |
| UI/UX | El hero comunicaba solo el producto de entrada (precio gigante, «Tu web profesional»); las otras tres líneas de negocio no aparecían hasta el bloque «a medida». | Alta | Hero de marca con acceso secundario al producto de precio fijo. |
| UI/UX | No existía una sección que presentara las cuatro líneas (web, e-commerce, automatización, a medida). | Alta | Sección «Soluciones» con problema, funcionalidades, ejemplo y CTA por línea. |
| UI/UX | La Auditoría Web Integral tenía página propia pero no aparecía en la portada ni en el menú. | Alta | Sección en portada, ítem «Auditoría Web» en el menú y en el pie. |
| UI/UX | Animación decorativa en bucle infinito (bloque «Cada semana sin web…»). | Baja | Retirarla: el brief pide no tener animaciones permanentes. |
| Responsive | Sin desbordes horizontales a 375 px ni a 1366 px (comprobado). | — | Mantener. |
| SEO técnico | `twitter:site` y `twitter:creator` con «@digitaliza.lab»: los nombres de X no admiten puntos, así que la etiqueta apuntaba a una cuenta inexistente. | Baja | Quitarlas hasta tener una cuenta real en X. |
| SEO técnico | `meta keywords` en portada y blog: Google no la usa. | Baja | Quitarla. |
| SEO técnico | JSON-LD de la portada con `foundingDate: 2024`, dato que no aparece en ninguna página. | Baja | Quitarlo (los datos estructurados deben reflejar información visible). |
| SEO técnico | La Auditoría no estaba en el `OfferCatalog` de la portada. | Baja | Agregarla con su precio neto. |
| SEO técnico | 8 títulos de artículos y el de Sercotec superan los 65 caracteres (Google los corta); la descripción de Sercotec tenía 208 caracteres. | Media | Acortarlos sin cambiar el tema. |
| SEO técnico | Fuente con URL aparentemente cortada en `blog/certificado-ssl.html`: `https://blog.google/security/https-by-defau/`. No se pudo abrir desde este entorno. | Media | Revisión humana: confirmar la URL correcta. |
| SEO técnico | Canonicals correctos, un solo H1 por página, sitemap sin páginas `noindex`, sin títulos ni descripciones duplicados (comprobado con script). | — | Mantener. |
| SEO on-page | El title de la portada apuntaba a «Diseño de Páginas y Sitios Web» y el H1 era «Tu web profesional» (sin palabra clave ni marca de lo que hace la empresa). | Media | Title, H1 y descripción orientados a «diseño web en Chile» y a las líneas de negocio. |
| Contenido | «Trabajos reales, resultados comprobables» y «Resultados que hablan solos»: no hay indicadores que lo respalden. | Alta | Reemplazar por títulos descriptivos. |
| Contenido | Tarjeta del blog: «Cómo duplicar tus leads con una landing…». El artículo no lo respalda (de hecho recomienda no prometer «Duplica tus ventas»). | Alta | Reescribir la bajada. |
| Contenido | El hero decía «Si nos atrasamos más de 5 días hábiles, te devolvemos el 100%», sin las condiciones de la Política de Entrega (causas atribuibles a Digitaliza Lab y que el cliente decida no continuar). | Alta | Mostrar la condición completa, igual que la política. |
| Contenido | Bloque «Mientras lo piensas, tu competencia ya tiene su sitio…» con urgencia sin dato que la respalde. | Media | Retirarlo; cierre comercial con opciones claras. |
| Contenido | Testimonio de Alex: «los clientes ahora me encuentran directo por Google». Es la opinión de un cliente y AGENTS.md prohíbe editar testimonios. | Media | Revisión humana (ver pendientes). |
| Contenido | Atribuciones de marcas por confirmar: «Visión Inspección · Mantenciones» (el portafolio dice «Video inspección de tuberías») y «Nicolás Plaza · Fotografía» (el testimonio de Nicolás es de Visión Inspección; Johan Alegría, el fotógrafo del portafolio, no está en la fila de marcas). | Media | Revisión humana. |
| Conversión | Todos los CTA del hero empujaban al producto de precio fijo; no había un camino claro para venta consultiva, auditoría ni Sercotec. | Alta | Separar los cuatro recorridos (compra directa, consultiva, auditoría, Sercotec). |
| Conversión | El formulario no preguntaba qué tipo de proyecto se necesita. | Baja | Campo opcional «¿Qué necesitas?». |
| Accesibilidad | Los enlaces del logo tienen `aria-label` distinto del texto visible (Lighthouse: `label-content-name-mismatch`) en todas las páginas. | Baja | Quitar el `aria-label`: el texto visible ya nombra el enlace. |
| Accesibilidad | El formulario no marcaba los campos con error ni movía el foco. | Media | `aria-invalid`, mensaje concreto y foco en el primer campo. |
| Accesibilidad | El menú móvil no se cerraba con Escape. | Baja | Cerrar con Escape y devolver el foco. |
| Rendimiento | En la portada, el elemento LCP del laboratorio era el texto del aviso de cookies (aparece tarde porque lo inyecta un script diferido). Es un efecto de la primera visita: quien ya decidió no lo ve. | Baja | Hero con un H1 grande, que pasa a ser el LCP. Medir con datos reales (ver pendientes). |
| Rendimiento | CSS de Tailwind compilado y minificado; sin JS de terceros antes del consentimiento; TBT 0 ms. | — | Mantener; no agregar librerías de animación. |
| Analítica | Sin eventos para clic en correo ni en la agenda de asesoría. No hay `purchase` (correcto: el sitio no puede confirmar pagos). | Media | `click_email` y `book_consultation`; documentar por qué no hay `purchase`. |

## 4. Lo que no se pudo comprobar

- **Enlaces externos** (sitios de clientes, demos, Webpay, Google Calendar, fuentes de artículos): la red de este entorno bloquea esos dominios. Quedan para revisión manual.
- **Datos reales de Core Web Vitals** (CrUX / Search Console): requiere acceso a Search Console o PageSpeed Insights públicos.
- **Tráfico, backlinks e indexación** de cada URL: requiere Search Console y GA4. Por eso no se eliminó ni renombró ninguna URL.
- **Autorización de testimonios y marcas**: no hay registro en el repositorio.
