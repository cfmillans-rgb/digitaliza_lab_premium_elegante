# Mapa SEO

Páginas indexables (las del sitemap). Las legales, `pedido.html`, `404.html` y `onboarding.html` quedan `noindex` y fuera del sitemap.

## Páginas actuales

| URL | Intención | Palabra clave principal | Title | Meta description |
| --- | --- | --- | --- | --- |
| `/` | Diseño web en Chile (marca + servicios) | diseño web Chile | Diseño Web en Chile y Soluciones Digitales \| Digitaliza Lab | Diseño web, tiendas online, automatización y desarrollo a medida para empresas en Chile. Sitio web informativo desde $99.990 + IVA. Conoce nuestros proyectos. |
| `/auditoria-web.html` | Auditoría web y SEO | auditoría web | Auditoría Web Integral para pymes en Chile \| Digitaliza Lab | (sin cambios) Revisamos tu sitio web y te decimos qué mejorar… $54.990 + IVA, pago único. |
| `/sercotec` | Página web para beneficiarios Sercotec | página web Sercotec | Página Web para Beneficiarios Sercotec \| Pack Web Sercotec | Página web para beneficiarias y beneficiarios de Capital Abeja, Capital Semilla y Crece: cotización formal en 24 h hábiles y documentos para tu rendición. |
| `/pagina-web-psicologos.html` | Página web para psicólogos | página web psicólogos | (sin cambios) Página Web para Psicólogos y Terapeutas en Chile \| Digitaliza Lab | (sin cambios) |
| `/blog.html` | Recursos | blog diseño web Chile | (sin cambios) Blog de Diseño Web y SEO Local \| Digitaliza Lab | Guías prácticas con fuentes citadas sobre diseño web, landing pages, SEO local y seguridad para negocios en Chile. Recursos de Digitaliza Lab. |
| `/blog/diseno-web-chile.html` | Informativa | diseño web Chile 2026 | Diseño Web en Chile: Lo Que Realmente Importa en 2026 | (sin cambios) |
| `/blog/landing-page-chile.html` | Informativa (desarrollo de landing pages) | landing page Chile | Landing Page en Chile: Anatomía de una Página que Convierte | (sin cambios) |
| `/blog/webs-abogados-medicos.html` | Informativa por rubro | página web abogados / médicos | Página Web para Abogados y Médicos en Chile \| Digitaliza Lab | Cómo diseñar la web de un abogado o profesional de la salud en Chile: qué permiten los códigos de ética, qué datos no pedir y qué estructura usar. |
| `/blog/agencia-digital-santiago.html` | Investigación antes de contratar | agencia digital Santiago | Agencia Digital en Santiago: Qué Preguntar Antes de Contratar | (sin cambios) |
| `/blog/seo-local-chile.html` | Informativa | SEO local Chile | SEO Local en Chile: Aparecer Primero Cuando Más Importa | (sin cambios) |
| `/blog/ciberseguridad-pymes.html` | Informativa | ciberseguridad pymes | Ciberseguridad para Pymes: Protege los Datos de tus Clientes | (sin cambios) |
| `/blog/certificado-ssl.html` | Informativa | certificado SSL | SSL y HTTPS en 2026: Por Qué Ya No Son Opcionales | (sin cambios) |
| `/blog/prevencion-ddos.html` | Informativa | ataques DDoS | Ataques DDoS y Bots: Cómo Prevenir Caídas de tu Sitio | (sin cambios) |

### Por qué el title de la portada no es el propuesto en el brief

La propuesta «Agencia Digital en Chile | Diseño Web y Soluciones Digitales» deja la marca fuera y pone primero «agencia digital», que compite con el artículo `agencia-digital-santiago`. Se eligió **«Diseño Web en Chile y Soluciones Digitales | Digitaliza Lab»** (58 caracteres): la intención asignada a la portada («diseño web en Chile») va primero, mantiene la marca y cabe sin cortarse. La descripción suma el precio de entrada con «+ IVA», que distingue el resultado en Google.

## Páginas propuestas (no creadas)

| URL sugerida | Intención | Estado | Motivo |
| --- | --- | --- | --- |
| `/diseno-web.html` | Diseño web para empresas | Pendiente | Hoy la portada ya cubre esta intención; una página aparte sería casi idéntica. Crear cuando haya contenido propio (proceso, más casos, sitios de varias páginas). |
| `/tiendas-online.html` | Tiendas online en Chile | Pendiente | Solo hay un caso real (menú QR). Conviene esperar al menos uno o dos casos más y definir precios o rangos. |
| `/automatizacion.html` | Automatización de procesos | Pendiente | No hay casos publicados. Una página sin ejemplos reales sería contenido delgado. |
| `/desarrollo-a-medida.html` | Desarrollo de software | Pendiente | Igual que la anterior. |

Si se crean, cada una debe enlazar a sus proyectos, a los artículos relacionados y a `#contacto`, y sumarse al sitemap. No se proponen páginas por comuna.

## Enlaces internos

- Portada → Auditoría (menú, sección y pie), Sercotec, psicólogos, blog, legales.
- Artículos → CTA según tema (Auditoría o Sitio Web Informativo) + «Sigue leyendo».
- Auditoría → artículos de diseño web, SEO local y SSL, y proyectos reales.
- Blog → Sitio Web Informativo, Auditoría y contacto.

## Datos estructurados

| Página | Tipos |
| --- | --- |
| Portada | WebSite, WebPage, Organization (con `OfferCatalog`: Sitio Web Informativo, Pack Web Sercotec, Auditoría), FAQPage (13 preguntas, las mismas que se ven). |
| Auditoría | BreadcrumbList, Service con Offer, FAQPage. |
| Artículos | BreadcrumbList, BlogPosting (autor: Equipo Digitaliza Lab). |
| Blog | WebSite, WebPage, Blog, BreadcrumbList. |

Sin reseñas, estrellas ni valoraciones. La dirección del JSON-LD es la de `empresa.json`, la misma que se muestra en el pie; es un domicilio de empresa (oficina virtual) sin atención de público, por eso no se declara `LocalBusiness`, ni horario, ni rango de precios.
