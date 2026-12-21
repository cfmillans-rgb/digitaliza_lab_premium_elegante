# Cambios realizados

Rama `claude/funny-volta-8ecof7`. Sin deploy: nada se publicó en `main` ni en producción.

## Principios

- Mejorar lo existente: misma tecnología (Eleventy + Tailwind), mismos datos centralizados, mismas URL y mismos `id` de sección que usan los botones, las otras páginas, los anuncios y las UTM (`#servicios`, `#portafolio`, `#a-medida`, `#proceso`, `#faq`, `#asesoria`, `#contacto`).
- Sin cambios en precios, links de Webpay, datos bancarios, página de pedido, términos, privacidad ni entrega y reembolso.
- Sin clientes, testimonios, métricas ni tecnologías inventadas. Donde no había un proyecto real que mostrar (automatización, desarrollo a medida), se usa un esquema marcado como «ejemplo ilustrativo».
- Paleta intacta (naranja, negro, blanco, gris de `tema.css`) e Inter, como exige AGENTS.md.

## Portada (`src/index.html`)

| Cambio | Justificación |
| --- | --- |
| Nueva arquitectura: hero de marca → Soluciones → Proyectos reales (bloque negro) → Diseños conceptuales → Sitio Web Informativo (`#servicios`) → Auditoría → Sercotec → Cómo trabajamos → Testimonios → Preguntas frecuentes → Recursos → Contacto. | Pedido en las secciones 5 y 6 del brief: la marca y sus cuatro líneas primero, el producto de entrada como acceso claro. |
| Hero: H1 «Diseño y desarrollo web para negocios que quieren crecer.», texto de apoyo, botones «Cuéntanos tu proyecto» y «Explorar soluciones», y acceso secundario «Sitio Web Informativo desde $99.990 + IVA · total $118.988». Mockups de dos proyectos reales con pie de foto. | Comunica qué es la empresa sin llenar el hero de precios y sellos; el precio sigue con IVA visible (Ley 19.496, art. 30). |
| Menú: Inicio, Soluciones, Proyectos, Auditoría Web, Recursos, Contacto + «Cuéntanos tu proyecto». Menú móvil con enlaces de 48 px, Escape para cerrar y un segundo botón al producto de precio fijo. | Sección 6 del brief; uso con una mano. Se quitó la barra superior «Dominio + Hosting…», que ahora está en la ficha del producto. |
| Sección Soluciones: cuatro filas (no tarjetas iguales) con descripción, problema que resuelve, funcionalidades, ejemplo y CTA. Bloque `#a-medida` al final. | Las cuatro líneas del brief. Ejemplos reales: Johan Alegría (web) y menú QR (e-commerce). |
| Proyectos reales en bloque negro, con ficha por proyecto (rubro, necesidad, solución o funcionalidades, enlace). Diseños conceptuales en una sección aparte, en fondo claro, con «No son sitios de clientes». | Da protagonismo al portafolio y no mezcla categorías (AGENTS.md, regla 7). No se agregaron tecnologías ni resultados porque no hay información verificable. |
| Ficha del Sitio Web Informativo: neto, total con IVA, qué recibes, primer año incluido, renovación, plazo con su condición (pago confirmado + onboarding), ronda de correcciones, devolución por atraso con la condición completa de la política, botones de pago sin cambios. Medios de pago integrados en la misma sección. | Sección 4 del brief. El texto de la devolución ahora coincide con `entrega-y-reembolso.html`. |
| Sección Auditoría Web Integral: qué revisa (8 áreas), qué entrega, qué no incluye, precio neto y total, botón a `/auditoria-web.html`. | Sección 5 del brief. La compra se mantiene en su página, donde se avisa antes de pagar que no tiene derecho a retracto. |
| Sercotec: solo el acceso a `/sercotec`, con el aviso de proveedor independiente. | Sección 6 del brief y regla 9 de AGENTS.md. |
| Cómo trabajamos: cinco pasos (diagnóstico, propuesta, desarrollo, pruebas, entrega) y las condiciones de cada producto, con enlaces a Términos y Entrega. | Sección 7 del brief. |
| Testimonios sin cambios de texto; títulos «Resultados que hablan solos» y «resultados comprobables» reemplazados. «Marcas que confían» → «Marcas que han trabajado con nosotros». | Sección 8: no afirmar resultados sin indicadores. |
| Preguntas frecuentes agrupadas por intención (diseño web, pagos, plazos, renovaciones, a medida, auditoría, Sercotec), en una sola lista `faqGrupos` que arma la sección y el JSON-LD. | Sección 9; evita que el HTML y el JSON-LD digan cosas distintas. |
| Recursos: tarjetas generadas desde `articulos.json` (los títulos ya no se escriben dos veces). | Sección 10. |
| Contacto: cuatro caminos (cotizar, WhatsApp, asesoría, contratar), detalle de la asesoría, canales y formulario con campo opcional «¿Qué necesitas?». | Sección 11. El enlace a Google Calendar no cambió. |
| Pie negro con línea naranja, CTA final, navegación por soluciones y empresa, horario y dirección de `empresa.json`. | Sección 18F. |
| Retirados: animación en bucle del bloque de urgencia y ese bloque completo. | Brief: sin animaciones permanentes ni urgencia sin respaldo. |
| Metadatos: title, descripción, Open Graph y Twitter nuevos; fuera `meta keywords` y `twitter:site` inválido; JSON-LD sin `foundingDate` no visible y con la Auditoría en el catálogo. | Ver `MAPA_SEO.md`. |
| Medición: `click_email` y `book_consultation`. Sin `purchase` (el sitio no puede confirmar un pago). | Sección 12. |
| Formulario: `aria-invalid`, mensaje concreto y foco en el primer campo faltante. | Accesibilidad. |

### Motion (sección 18)

Solo CSS y `IntersectionObserver`, sin librerías (0 KB extra). Todo con `transform` y `opacity`.

| Dónde | Qué | Por qué aporta |
| --- | --- | --- |
| Hero | Entrada escalonada del texto y los botones; retícula con dos trazas naranjas que se dibujan una vez; mockups que siguen levemente al puntero (solo mouse). | Primera impresión de estudio tecnológico. El H1 y la imagen principal no cambian de opacidad, para no retrasar el LCP. |
| Títulos de sección | Línea naranja que se dibuja al aparecer. | Detalle de marca que ordena la lectura. Se usa en lugar de palabras en naranja: el naranja no alcanza el contraste mínimo en texto sobre blanco (AGENTS.md, regla 11). |
| Contenido | Aparición suave (una vez) de filas, proyectos, tarjetas, preguntas y caminos de contacto, escalonada entre hermanos. | Ritmo al hacer scroll sin bloquearlo. |
| Proyectos reales | Elevación y zoom suave al pasar el cursor; los celulares del menú QR se abren levemente. En táctil no hace falta hover: la información siempre está visible. | Lo más atractivo de la página, con equivalente táctil. |
| Microinteracciones | Subrayado que crece en el menú, presión en botones, flecha y borde en los caminos de contacto, foco visible en campos, acordeón con transición, menú móvil que entra suave. | Feedback claro de cada acción. |

Descartado a propósito: marquee de marcas (son 5 y en bucle distraerían), contadores animados (no hay datos reales que contar), cursor personalizado, parallax de scroll y transiciones entre categorías del portafolio (están en secciones separadas por la regla 7). Con `prefers-reduced-motion: reduce` o sin JS, todo se ve desde el principio y sin animación.

## Otras páginas

| Archivo | Cambio |
| --- | --- |
| `src/blog.html` | Menú con las mismas secciones de la portada; CTA «Cuéntanos tu proyecto» (antes «Quiero mi web en 72 horas» llevaba a cotizar, contra la regla 8); cierre con tres caminos (Sitio Web Informativo, Auditoría, proyecto); bajada sin «duplicar tus leads»; pie actualizado; sin `meta keywords` ni `twitter:site`; descripción nueva. |
| `src/_includes/partials/nav-simple.njk` | Menú de los artículos: Soluciones, Proyectos, Auditoría Web, Recursos y «Cuéntanos tu proyecto». |
| `src/_includes/layouts/articulo.njk` + `estilos-articulo.css` | CTA al final de cada artículo según el tema: seguridad y SEO → Auditoría; el resto → Sitio Web Informativo. Los enlaces del menú se ocultan bajo 900 px para que no se monten. |
| `src/blog/*.html` | Solo el `title` (acortado a ≤61 caracteres) y la descripción de `webs-abogados-medicos`. **No se tocaron fechas** de publicación ni de actualización ni el contenido. |
| `src/sercotec.html` | Title y descripción más cortos. |
| `src/auditoria-web.html` | Enlaces internos a guías relacionadas y a los proyectos reales. |
| Todas las páginas con logo | Sin `aria-label` en el enlace del logo (no coincidía con el texto visible). |
| `src/sitemap.xml` | `lastmod` de `/` y `/blog.html` al 18-12-2026. |
| `AGENTS.md` | Reglas 12 (estructura e `id` de la portada) y 13 (animaciones), y eventos nuevos de GA4. |

## Ajustes tras la revisión de Cami (18-12-2026)

| Archivo | Cambio |
| --- | --- |
| `src/index.html` | JSON-LD: la empresa pasa de `ProfessionalService`/`LocalBusiness`/`Organization` a solo `Organization`. La dirección queda como domicilio (`PostalAddress`); se quitan `openingHours` y `priceRange`, que son de negocio local. Motivo: es una oficina virtual sin atención de público. |
| `src/blog/certificado-ssl.html` | La fuente `https://blog.google/security/https-by-defau/` no estaba cortada: es la dirección con que Google publicó el anuncio. Se mantiene y se agrega la fecha (28 de octubre de 2025) a su título. Fechas y contenido del artículo sin cambios. |

## Formulario de cotización del Pack Web Sercotec (21-12-2026)

`src/sercotec.html` (`#cotizar`): el formulario pasa a una sola columna y seis preguntas: nombre, teléfono o correo, programa adjudicado, presupuesto estimado (lo escribe la persona; el sitio no sugiere montos), rubro y qué necesita. Los tres primeros son obligatorios. Se quitan la fecha límite, el dominio, el logo, los textos y fotos y la casilla del plan aprobado: se conversan después por WhatsApp. El mensaje de WhatsApp sigue el formato de la propuesta de Cami. El evento de GA4 (`form_whatsapp_open`, método `sercotec_precalificacion`) no cambia.
