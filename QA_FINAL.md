# QA final

18 de diciembre de 2026 · rama `claude/funny-volta-8ecof7` · sitio compilado servido en local. **No se hizo deploy.**

## Resultado de las pruebas obligatorias

| # | Prueba | Resultado | Cómo se comprobó |
| --- | --- | --- | --- |
| 1 | Build | **Pasa** | `npm run build`: 21 archivos, sin errores ni advertencias. |
| 2 | Errores de consola | **Pasa** | Playwright en portada (375 px y 1366 px), recorriendo toda la página: 0 errores. |
| 3 | Rutas | **Pasa** | Las 20 páginas HTML existen; ninguna URL cambió de nombre. `/sercotec` y `/onboarding` siguen resolviendo. |
| 4a | Enlaces internos y anclas | **Pasa** | Script sobre `_site/`: todos los `href` internos y sus `#ancla` existen. |
| 4b | Enlaces externos | **No se pudo ejecutar** | La red de este entorno bloquea los dominios externos (sitios de clientes, demos, Webpay, Google). Revisar a mano. La URL `https://blog.google/security/https-by-defau/` de `blog/certificado-ssl.html` parecía cortada, pero es la dirección real del anuncio de Google (28-10-2025): así la indexan los buscadores. |
| 5 | Formularios (sin envíos reales) | **Pasa** | `window.open` interceptado: con campos vacíos marca `aria-invalid`, muestra el error y lleva el foco; completo, arma el mensaje (incluye «¿Qué necesitas?») hacia `wa.me/56982867164` y muestra los respaldos de WhatsApp y correo. El formulario de Sercotec no se modificó. |
| 6 | WhatsApp | **Pasa** | Los enlaces `.js-wa-link` abren `wa.me` con su mensaje y envían `click_whatsapp`. |
| 7 | Flujo de compra sin pagar | **Pasa** | Sin marcar la casilla de Términos, Webpay no se abre, aparece el aviso y no se envía `begin_checkout`. Los links de Webpay (`438662`, `438665`, `452134`) no cambiaron. «Pagar por transferencia» lleva a `/pedido.html?servicio=landing&pago=transferencia`, que muestra la cuenta. No se abrió Webpay ni se hizo ningún pago. |
| 8 | Calendario | **Pasa (parcial)** | El enlace es el mismo (`calendar.app.google/HUd87pJ5Y78LyEiL7`), abre en otra pestaña y envía `book_consultation`. No se pudo abrir Google Calendar desde aquí. |
| 9 | Versión móvil | **Pasa** | 375 px: sin desborde horizontal; menú móvil con enlaces de 48 px; capturas revisadas. |
| 10 | Accesibilidad básica | **Pasa** | Lighthouse 100 en portada, auditoría, blog, artículo y Sercotec, sin auditorías fallidas. Teclado: el primer Tab es «Saltar al contenido», foco visible, Escape cierra el menú y devuelve el foco. Un solo H1 por página. |
| 11 | Metadatos | **Pasa** | Script sobre las 13 URL del sitemap: canonical igual a la URL, un H1, `og:title`, sin títulos ni descripciones duplicados, títulos ≤ 61 caracteres. |
| 12 | Datos estructurados | **Pasa (sintaxis)** | Todos los bloques JSON-LD de la portada se parsean; FAQPage con 13 preguntas, iguales a las visibles. No se pudo pasar por la Prueba de resultados enriquecidos de Google (sin acceso). |
| 13 | Sitemap y robots | **Pasa** | Ninguna página `noindex` en el sitemap; `robots.txt` apunta al sitemap. |
| 14 | Rendimiento | **Medido** | Ver tabla siguiente. |
| 15 | Funcionalidades existentes | **Pasa** | Siguen: pago por transferencia y Webpay, página de pedido, banner de cookies y «Configurar cookies», WhatsApp flotante, volver arriba, barra inferior con precio, asesoría, diagnóstico, enlaces a Sercotec y psicólogos, los `id` usados por UTM y anuncios. |
| — | Movimiento reducido | **Pasa** | Con `prefers-reduced-motion: reduce` no se activa ninguna animación y todo el contenido está visible sin hacer scroll. |

## Rendimiento (laboratorio)

Lighthouse 12, móvil simulado (4G lento, CPU ×4), dos corridas iguales. Servidor local **con gzip**, como GitHub Pages. Son datos de laboratorio: no reemplazan los datos de usuarios reales (CrUX), que hoy no se pueden consultar desde aquí.

| Portada | Rendimiento | FCP | LCP | TBT | CLS | Peso |
| --- | --- | --- | --- | --- | --- | --- |
| Antes | 98 | 1,5 s | 2,3 s | 0 ms | 0 | 250 KB |
| Después | 97 | 1,5 s | 2,4 s | 0 ms | 0 | 332 KB |

- Escritorio después: rendimiento 100, LCP 0,6 s, CLS 0.
- Sin gzip (servidor de Python), la portada da LCP 3,1 s porque el HTML viaja sin comprimir (145 KB). Por eso la comparación válida es la de arriba.
- Otras páginas (sin gzip, después): auditoría, blog, artículo y Sercotec con rendimiento 100 y LCP 1,4–1,5 s.
- El peso sube 82 KB porque las imágenes de ejemplo de «Soluciones» están cerca del primer bloque y el navegador las adelanta aunque tengan `loading="lazy"`. Animaciones: 0 KB de librerías.
- **INP no se mide en laboratorio.** TBT 0 ms es una buena señal, pero el INP real se ve en Search Console.

## Pendientes para revisión humana

1. ~~**Testimonio de Alex**~~ — confirmado por Cami (18-12-2026): es correcto.
2. ~~**Marcas**~~ — confirmadas por Cami (18-12-2026). Detalle original: confirmar «Visión Inspección · Mantenciones» (el portafolio dice «Video inspección de tuberías») y quién es «Nicolás Plaza · Fotografía» (el testimonio de Nicolás es de Visión Inspección; Johan Alegría no está en la fila).
3. ~~**Autorización** de testimonios y marcas~~ — Cami confirma que están ok (18-12-2026).
4. **Tecnologías de cada proyecto**: no se publicaron porque no hay información verificable. Si quieren mostrarlas, indicar cuáles se usaron.
5. ~~**Dirección en el JSON-LD**~~ — **resuelto**: es domicilio de empresa (oficina virtual), sin atención de público. La portada ahora declara solo `Organization`, con la dirección como domicilio (`PostalAddress`) y sin `openingHours` ni `priceRange`. Si se crea un Perfil de Empresa en Google, que sea de área de servicio y sin dirección visible.
6. ~~**URL de fuente cortada**~~ — **resuelto**: `https://blog.google/security/https-by-defau/` es la dirección real del anuncio (Google la publicó así). Se mantuvo y se agregó la fecha (28 de octubre de 2025) al título de la fuente. No se pudo abrir desde este entorno; conviene darle un clic.
7. ~~**Anuncios de Meta**~~ — Cami decide no cambiarlos. Detalle original: que llevan a la portada con mensaje de precio (`web-99990-dic2026`): el hero ya no muestra el precio en grande. Recomendación: que esos anuncios apunten a `https://digitalizalab.cl/?utm_…#servicios`.
8. **Páginas de servicio nuevas** (tiendas online, automatización, desarrollo a medida): propuestas en `MAPA_SEO.md`; se crean cuando haya casos reales.

## Requiere herramientas externas

- **Google Search Console**: Core Web Vitals reales (LCP, INP, CLS), cobertura e indexación, enlaces externos por URL antes de cualquier redirección, y volver a enviar el sitemap tras publicar.
- **Google Analytics 4**: marcar `click_email` y `book_consultation` como eventos clave si interesan; revisar en Tiempo real que lleguen tras aceptar cookies.
- **Prueba de resultados enriquecidos** de Google para el JSON-LD.
- **Revisión manual de enlaces externos**, del calendario y de un pago real de prueba en Webpay (no se hizo ninguno).
