# Nueva imagen de digitalizalab.cl: «Afiche naranja»

Fecha: 28 de diciembre de 2026. Estado: **aprobado**. Se construye en una rama aparte; nada de esto está publicado.
Plan de construcción: `docs/superpowers/plans/2026-12-29-afiche-naranja.md`.

## Para qué

Llevar al sitio la identidad de las publicaciones de Instagram: naranjo, negro y blanco, letra gruesa y redonda, y una línea naranja que recorre la pieza. Quien llega desde una publicación debe reconocer la marca al instante y saber en la primera pantalla qué se hace, cuánto cuesta y cómo comprar.

## Objetivos

- La portada sigue la maqueta elegida, «Afiche naranja», en computador y en celular. Está en el lienzo privado del proyecto, que tiene también los textos y las medidas exactas.
- Todo el sitio se ve de la misma marca: misma letra, colores, barra, botones y pie.
- La portada se lee rápido: de unas 2.500 palabras a la vista a unas 900, y en celular, a menos de un tercio del largo actual.
- Pagar, escribir por WhatsApp, cotizar y medir funcionan igual que hoy.

**No es parte de este trabajo:** cambiar precios, servicios, textos legales o direcciones (URL); tocar los diseños de muestra de `/demos`; ni rehacer la estructura de las páginas interiores.

**Sería un fracaso, aunque se vea bien, si** un botón de pago lleva a otro monto, se pierde la medición de los anuncios, la portada carga más lento en celular, o al pasar de la portada a otra página parece otra empresa.

## Enfoques considerados

**Estilo.** Se hicieron tres maquetas navegables con el mismo contenido:

| Maqueta | A favor | En contra |
| --- | --- | --- |
| **Afiche naranja (elegida)** | La más reconocible desde Instagram; el precio y la oferta se entienden en una pantalla. | Exige disciplina con el color: el naranjo ya ocupa el inicio y el cierre. |
| Vitrina oscura | Luce más los trabajos. | Lejos de las publicaciones claras; muchos colores juntos. |
| Página blanca | La más sobria. | Se recuerda menos; el naranjo queda como detalle. |

**Alcance.**

1. **Portada nueva y piezas compartidas en todo el sitio (elegido).** La portada se rehace; las demás páginas conservan su contenido y su orden, y reciben la letra, los colores, la barra, los botones y el pie nuevos. Es posible con pocos archivos, porque las páginas ya comparten `partials/`.
2. Solo la portada. Es menos trabajo, pero al entrar a la auditoría, a Sercotec, al blog o a pagar se vería la marca anterior.
3. Rehacer cada página desde cero. Es lo más completo, pero alarga el trabajo y toca sin necesidad páginas legales y de pago. Se puede hacer después, página por página.

## Cómo queda la portada

Se mantienen todos los `id` que usan los anuncios, las otras páginas y las UTM. Cambia el orden.

| | Sección | `id` | Qué muestra |
| --- | --- | --- | --- |
| 1 | Barra | `mainNav` | Naranja y siempre visible. Logo; Proyectos, Precio, Servicios, Auditoría y Preguntas; botón negro «Quiero mi web, $99.990 + IVA». En celular: logo, botón con el precio y «Menú». |
| 2 | Inicio | `inicio` | Fondo naranja. «Hacemos la web de tu negocio.», qué incluye, precio con y sin IVA, «Quiero mi web», «Ver proyectos», la nota del plazo y tres trabajos en celular. |
| 3 | Proyectos reales | `portafolio`, `caso-menu-qr` | Un panel durazno con tres nombres grandes; al tocar uno cambian el texto y la captura. El abierto lleva una línea naranja; los otros dos, un «+». Enlace a `/portafolio`. |
| 4 | Sitio Web Informativo | `servicios`, `metodos-pago` | Precio en grande, qué recibes, qué incluye el primer año, plazo, garantía y las dos formas de pago. Al final, la renovación anual. |
| 5 | ¿Necesitas más que una página? | `soluciones`, `a-medida` | Bloque negro. Cuatro líneas de servicio que se abren, cada una con su enlace para cotizar. «Cotizar proyecto» y «Agendar asesoría gratuita». |
| 6 | Diseños de muestra por rubro | `disenos-muestra` | Nueve celulares en fila (eran ocho; «Luz Prendida» se sumó el 29 de diciembre); cada uno abre su diseño en otra pestaña. Aviso visible: no son sitios de clientes. |
| 7 | Cómo trabajamos | `proceso` | Cinco pasos sobre la línea naranja. «Ver plazos por servicio» abre los plazos y los enlaces a los Términos y a la Política de Entrega y Reembolso. |
| 8 | Auditoría y Sercotec | `auditoria` | Dos cuadros con precio y enlace a sus páginas. El de Sercotec mantiene el aviso de proveedor independiente. |
| 9 | Testimonios | | Uno grande a la vez; se elige por nombre. Textos sin editar. Marcas que han trabajado con nosotros. |
| 10 | Preguntas frecuentes | `faq` | Cinco a la vista y «Ver las 13 preguntas». |
| 11 | Contacto | `contacto`, `asesoria`, `formulario` | Fondo naranja. WhatsApp, teléfono, correo, asesoría gratuita (con el enlace al diagnóstico inicial) y el formulario actual. |
| 12 | Pie | | Negro, con el dominio en grande. Dirección, correo, teléfono y horario; servicios (incluida la página para psicólogos); guías; enlaces legales y «Configurar cookies». |

### Qué sale de la portada y dónde queda

| Sale | Dónde queda |
| --- | --- |
| Textos «Resuelve», listas y ejemplos de las cuatro soluciones | Resumidos dentro de cada línea que se abre |
| Rubro, necesidad y solución de cada proyecto; descripción de cada diseño de muestra | `/portafolio` |
| Las 8 áreas y el «No incluye» de la auditoría | `/auditoria-web.html`, donde se compra, y en las preguntas frecuentes |
| Franja «Ideal para» | El enlace a la página para psicólogos pasa al pie |
| Cuadro «Cómo se paga» | Notas bajo cada botón de pago y pregunta «¿Cómo puedo pagar?» |
| Tarjetas de guías | Tres guías en el pie y «Ver todas las guías» |
| «Recursos» y «Contacto» del menú | Pie («Guías» y los datos de contacto); en celular se suman al final del menú |
| Cuatro caminos de contacto y detalle de la asesoría | Un solo bloque de contacto |
| Barra inferior con el precio, «volver arriba» y barra de avance | No hacen falta: la barra de arriba siempre muestra el precio |

## Cómo funciona

- **Panel de proyectos.** El nombre abierto va en negro, con un tramo vertical de la línea naranja a su izquierda, del mismo alto que el nombre. Los otros dos van en gris (`--color-text-2`) con un «+» negro a la derecha, el mismo signo que ya usan servicios y preguntas. Al abrir uno, la línea crece de arriba hacia abajo y su «+» desaparece; el espacio del signo se reserva siempre, para que ningún nombre cambie de renglones. En computador la captura llega siempre hasta el borde inferior del panel.
- **Pago.** Se usa el mismo `partials/pago-webpay.njk`: mismos enlaces, orden (transferencia primero), casilla, avisos, textos y medición. Solo cambia su aspecto.
- **Renovación.** «Pagar mi renovación» abre ahí mismo las dos formas de pago, con el mismo bloque y la clave `renovacion`.
- **Menú.** Proyectos lleva a `#portafolio`, Precio a `#servicios`, Servicios a `#soluciones`, Preguntas a `#faq` y Auditoría a `/auditoria-web.html`, como hoy.
- **Cotizar.** Los enlaces de cotización llevan a `#formulario` y marcan el mensaje como proyecto a medida, como hoy. En celular el formulario empieza cerrado y se abre solo al llegar desde uno de esos enlaces.
- **Formulario.** Mismos campos, `id`, validación, mensaje de WhatsApp y respaldos por correo.
- **WhatsApp flotante.** Se mantiene, aunque la maqueta no lo dibuja: en negro con borde blanco. Se esconde cuando se ve el bloque de contacto o el pie.
- **Teclado y lectores de pantalla.** Proyectos y testimonios son botones que anuncian cuál está elegido; las líneas de servicio y las preguntas son `details`. El menú de celular se cierra con Escape y devuelve el foco. El foco siempre se ve.
- **Barra en las demás páginas.** Las que usan los enlaces generales (blog, artículos y legales) tienen el mismo «Menú» en celular; las que llevan enlaces propios muestran logo y botón, como hoy.
- **Sin JavaScript.** Los tres proyectos, los cinco testimonios y el formulario se ven completos, y los enlaces del menú quedan a la vista bajo la barra.

## Sistema visual

### Color

Los valores viven solo en `partials/tema.css`. Se conservan los nombres de las variables para que las páginas interiores cambien solas.

| Variable | Hoy | Nueva |
| --- | --- | --- |
| `--color-accent` | `#e07a3a` | `#fc5f02` (el de las publicaciones) |
| `--color-accent-hover` | `#c96a2c` | `#e85500` |
| `--color-text`, `--color-on-accent`, `--color-block` | `#111111` | `#12110a` |
| `--color-text-2` | `#4b5563` | `#55524a` |
| `--color-text-3` | `#6b7280` | `#6b675d` |
| `--color-bg-subtle` | `#f7f7f8` | `#f7f6f3` |
| `--color-surface-2` | `#f3f4f6` | `#f1f0ec` |
| `--color-border` | `#e5e7eb` | `#e3e1db` |
| `--color-border-strong` | `#d1d5db` | `#cfccc4` |
| `--color-border-input` | `#878d96` | `#8a867b` |
| `--color-focus` | `#c96a2c` | `#12110a` (blanco sobre negro) |
| `--color-tint` (nueva) | | `#ffebdd`, el durazno claro de las publicaciones |

- `.bloque-negro` cambia a la misma familia: textos `#cfcbc1` y `#a19d93`, bordes `#45433a`, naranjo al pasar el cursor `#ff7a2b`.
- `.bloque-naranjo` (nueva): fondo naranjo, texto negro, títulos y línea blancos; dentro, el botón principal es negro con letra blanca.
- El color de la barra del navegador en celular (`theme-color`) pasa a naranjo en todo el sitio.
- El verde de «Recomendado» y de los vistos pasa a negro. Queda verde solo el aviso de «copiado» en la página de pedido.
- El sitio usa naranjo, negro, blanco, grises y durazno. El panel de proyectos va en durazno; los colores de cada cliente quedan solo en `/portafolio`.
- Contraste medido: negro sobre naranjo 6,1:1; blanco sobre naranjo 3,1:1, así que el blanco va solo en títulos y en el logo (24 px o más, o 19 px en negrita); naranjo sobre blanco 3,1:1, solo en íconos, líneas y fondos de botón; gris sobre blanco 7,8:1 y sobre durazno 6,7:1. Naranjo sobre durazno da 2,7:1: la línea del proyecto abierto acompaña a otras señales (color del nombre, texto abierto y `aria-expanded`), nunca va sola.

### Letra

Figtree en todo el sitio (ya está en `src/assets/fonts`, con licencia; pesa 20 KB). Reemplaza a Inter y JetBrains Mono. Títulos en 800 y muy juntos, texto en 450, botones en 750. Título de inicio: 19 % del ancho en celular; 13 % en computador, con tope de 232 px. En las páginas interiores los títulos conservan su tamaño y toman el peso nuevo.

### La línea

Es el elemento que se recuerda; el resto se mantiene tranquilo. Empieza con un punto bajo el título, dobla a la derecha, baja junto a los proyectos, cruza hacia el precio, baja por la izquierda, une los cinco pasos, vuelve a la derecha y termina con un punto en «Conversemos sobre tu web». Es blanca sobre naranjo y naranja sobre blanco y negro. Mide 4 px en computador (curvas de 132 px) y 3 px en celular (curvas de 56 px).

Se arma por tramos, uno por sección. Las uniones van donde nace la curva y ningún tramo lleva bordes de ancho cero sobre la zona visible: en pantallas con zoom de 125 % o 150 % dejan una raya tenue.

### Formas y movimiento

- Botones en cápsula; paneles con esquinas de 36 a 48 px en computador y de 28 a 32 px en celular; íconos de línea. Sin sombras.
- Las imágenes son las que ya están en `src/assets/img`. Los tres celulares del inicio cargan de inmediato; el resto, al acercarse.
- Al cargar, la línea se dibuja una vez y los tres celulares suben. Después, solo responden a la persona: botones, signos «+», cambio de proyecto y de testimonio.
- Solo `transform` y `opacity`. Nada en bucle, y nada se mueve si la persona pidió reducir el movimiento. El título y las imágenes de inicio no cambian de opacidad.

### Tamaños de pantalla

Dos columnas desde 900 px; barra compacta entre 900 y 1.130 px; contenido con tope de 1.720 px. Se usan `vw` y `@media`, no unidades de contenedor (la maqueta sí las usa), para que también se vea bien en teléfonos que no se actualizan.

## Piezas compartidas

| Archivo | Cambio |
| --- | --- |
| `partials/tema.css` | Valores nuevos, `.bloque-naranjo`, `--color-tint`, botones y foco |
| `partials/fuentes.njk` | Figtree. Desaparece la variable `fuentes` de cada página |
| `partials/logo.njk` (nuevo) | El logo de las publicaciones: cuadro negro con borde naranjo, «DL» y punto. Sobre naranjo va sin borde y con el nombre en blanco. Hoy está copiado en nueve archivos |
| `partials/barra.njk` y `barra.css` (nuevos) | Una sola barra, naranja en todas las páginas. Reemplaza a `nav-simple`, `nav-legal` y las copias. Auditoría, Sercotec, psicólogos, portafolio y pedido conservan sus propios enlaces y su botón |
| `partials/pie.njk` y `pie.css` (nuevos) | Un solo pie, con los datos de `empresa.json`. Reemplaza a `footer-simple`, `footer-legal` y las copias |
| `partials/estilos-portada.css` (nuevo) | Estilos de la portada, con las variables del tema |
| `estilos-articulo.css`, `estilos-legal.css`, `pago-webpay.css` y estilos propios de cada página | Letra, peso de títulos, y espacio superior (la barra ya no flota sobre el contenido) |
| `consent.js.njk` | Letra, colores de respaldo y reglas de los botones que salen. La lógica de consentimiento no cambia |
| `tailwind.config.js`, `tailwind-blog.config.js` | Figtree. La compilación y la publicación siguen igual |
| `favicon.svg`, `logo.png`, `logo-512.png`, `og-image.png`, `og-portafolio.jpg` | Logo nuevo e imágenes nuevas para cuando se comparte un enlace, con otro número de versión para que las redes las actualicen |
| `AGENTS.md`, `README.md` | Reglas 11 y 12 y la estructura de carpetas |

Además de la portada, 20 páginas reciben las piezas nuevas sin cambiar su contenido: blog y sus ocho artículos, auditoría, Sercotec, psicólogos, portafolio, pedido, onboarding, 404, términos, privacidad, entrega y reembolso, y datos de la empresa. Onboarding sigue sin barra ni pie: recibe letra, colores y logo.

## Medición y buscadores

- Se mantienen los eventos y los eventos clave: `click_whatsapp`, `form_whatsapp_open`, `begin_checkout`, `aviso_pago`, `click_cta`, `click_email`, `book_consultation` y los demás del formulario.
- Los botones que siguen conservan su nombre: `hero_producto`, `a_medida_formulario`, `a_medida_asesoria`, `soluciones_web_medida`, `soluciones_ecommerce`, `soluciones_automatizacion`, `soluciones_desarrollo`, `portfolio_ver_completo`, `home_auditoria`, `home_pack_sercotec`, `asesoria_agendar`, `asesoria_diagnostico`, `cierre_whatsapp`, `footer_link` y `wa_float`.
- Nuevos: `nav_precio` (botón de la barra) y `hero_proyectos`. Los que salen dejan de registrar.
- Google: siguen iguales el título, la descripción, la dirección canónica, los datos estructurados y las 13 preguntas. Cambia el título visible; la frase «Diseño y desarrollo web para negocios en Chile» pasa al primer párrafo.
- **Riesgo:** con menos texto, la portada podría moverse en los resultados de Google. Se revisa Search Console durante las cuatro semanas siguientes; si bajan las búsquedas principales, se suma texto en las líneas que se abren y en las preguntas.

## Cómo se da por bueno

1. `npm run build` termina sin errores y publica las mismas 25 páginas (21 del sitio y 4 diseños de muestra), en las mismas direcciones.
2. La portada se compara con la maqueta a 360, 390, 412, 768, 1.024, 1.366, 1.440 y 1.920 px, y con zoom de 125 % y 150 %: sin desbordes, cortes ni rayas.
3. Las demás páginas se revisan una por una, en celular y en computador, con su texto comparado contra el actual.
4. Pago: transferencia y Webpay de `landing` y `renovacion` llevan a los mismos enlaces de hoy; Webpay no abre sin la casilla.
5. Con el mismo contenido, el formulario arma el mismo mensaje de WhatsApp que hoy.
6. Los eventos se envían con los mismos nombres y datos, y solo con consentimiento.
7. Precios con «+ IVA» y total, siempre desde `src/_data`. Testimonios idénticos. Plazos, correcciones y garantía coinciden con los Términos (regla 6 de `AGENTS.md`).
8. Se puede recorrer todo con teclado, con movimiento reducido y sin JavaScript. Contraste AA.
9. La portada no pesa más que hoy: 470 KB en la primera carga en celular (medidos sin comprimir), sin saltos de contenido, y el título sigue siendo lo primero grande que aparece.

## Entrega

1. Se construye en una rama aparte. El sitio publicado no cambia mientras tanto.
2. Se revisa una copia privada desde el computador y el celular.
3. Se publica solo con aprobación. Si algo sale mal, se revierte ese cambio y el sitio vuelve solo a la versión anterior.

## Decidido

- Panel de proyectos en durazno.
- Señal del proyecto abierto: línea naranja en el abierto y «+» en los otros dos. Se comparó con la línea sola, una flecha y una píldora.
- «Luz Prendida», el diseño de muestra que se publicó mientras se construía, entra a la portada nueva en el mismo orden del sitio publicado: primero en su fila.

## Decisiones tomadas al construir

No estaban en este diseño. Donde sirve, se indica qué hacer si alguna no convence.

**Contenido y apariencia**

- La imagen para compartir va sin precio, aunque el plan lo pedía: la usan páginas que cuestan otra cosa. Si se quiere con precio, se hace una segunda solo para la portada.
- `logo.png` trae su propio fondo negro; antes era transparente, con letras claras. Ninguna página lo usa. Si se usa fuera del sitio, se hace una versión sin fondo.
- El ícono de la pestaña y el del iPhone llevan las letras más grandes y sin borde: a 16 px, el borde se las comía.
- Los testimonios conservan cada palabra y van sin comillas, como en la maqueta.
- El pie suma «Portafolio completo» y «E-commerce y automatización», que ya estaban en el pie de la portada anterior.
- El recuadro final de los artículos pasa a durazno, sin franja lateral: la franja naranja queda para el proyecto abierto.
- Etiquetas y negritas a 700, preguntas a 650 y cuadros con esquinas de 24 px.

**Medidas**

- La línea tiene un tope de 1.720 px de ancho y sus tramos se montan 1 px: en pantallas grandes quedaba lejos del contenido, y con zoom se veía una raya clara en cada unión.
- Margen lateral con tope de 76 px y título con tope de 14,125 rem, para que no pase a tres renglones desde 1.920 px.
- Los tamaños grandes descuentan la barra de desplazamiento de Windows, y hay topes para quien agranda la letra del sistema (125, 150 y 200 %).
- En la portada, los dos medios de pago van lado a lado desde 1.200 px; entre 900 y 1.199, en una columna. El formulario va en una columna entre 900 y 1.151 px, y ahí los celulares del inicio se cortan abajo, igual que en ancho completo.
- Los botones tienen menos margen a los lados bajo 900 px, en las tarjetas de precio y en el portafolio: así el texto cabe en un renglón desde 360 px. Las listas desplegables llevan la flecha del sitio en todos los navegadores.

**Medición**

- Los enlaces internos los mueve el navegador: la dirección pasa a `/#servicios` y «atrás» vuelve al punto anterior. Según tres guías, GA4 no suma una visita por eso; no se comprobó en la cuenta. Si las visitas subieran sin motivo, se apaga en GA4 › Medición mejorada › cambios de historial.
- `cta_text` no incluye el aviso «(se abre en otra pestaña)». `hero_producto`, `soluciones_web_medida` y `asesoria_agendar` conservan su `cta_id`, pero cambia el texto que se envía: en GA4 conviene filtrar por `cta_id`.

**Código**

- Letras de respaldo en dos familias (Arial y Roboto necesitan ajustes distintos) y una sola variable, `--letra`.
- «Reducir movimiento» se resuelve una vez, en `tema.css`, para todo el sitio.
- Las dos columnas de pago se definen en `estilos-portada.css`: solo la portada las usa.
- `id="a-medida"` queda en el contenedor de los servicios a medida: al llegar por un enlace se ve el título.
- El WhatsApp del pie recibe su mensaje con JavaScript, como antes; sin él, abre igual.
- Se separaron palabras que quedaban pegadas para los lectores de pantalla y Google, los enlaces sueltos responden en una franja más alta y el foco del teclado deja espacio al botón de WhatsApp.
- `AGENTS.md` suma dos reglas: 14 (barra, pie y logo) y 15 (ícono e imágenes para compartir).

**Revisión**

- La revisión final la hizo quien construyó, sin una segunda mirada independiente.
- No se probó en un iPhone de verdad. Sí en el motor de Safari (WebKit 2.52.6) y en Firefox 153: miden lo mismo que Chrome, salvo cinco títulos que Safari reparte en un renglón más o menos.

## Detalles menores pendientes

- Diez imágenes que ya no se usan (`demo-*.webp` y `portfolio-vision.webp`): borrarlas solo si no se usan fuera del sitio.

Resueltos el 29 de diciembre de 2026: pantallas muy angostas y letra muy grande (regla 16 de `AGENTS.md`), los botones en dos renglones a 320 px, los 20 px que sobraban a 900 px sin Figtree, Arial ni Roboto, la clase `preguntas-l` y el comentario de `tema.css` sobre el naranjo. Con letra normal, desde 360 px, el sitio se ve igual que antes salvo tres mejoras: las tablas de los artículos se leen hacia abajo en el celular (hasta 416 px; la última columna quedaba cortada), el botón de WhatsApp de la portada ya no se monta sobre el aviso de cookies en tabletas, y el aviso crece con la letra elegida. El título de la portada quedó menos de 1 % más chico entre 360 y 384 px, para que quepa siempre en tres renglones. También los cinco diseños de muestra (`src/demos/`), que cortaban textos en pantallas angostas: en Cabañas Tres Tejuelas pasaba hasta en celulares de 375 px (el nombre «Arrayán» al elegir otra cabaña), y ahí los nombres de las cabañas cerradas quedaron un poco más chicos bajo 412 px; los otros cuatro se ven igual desde 320 px. Y la barra: bajo 290 px «Menú» quedaba a 5 px del borde y ahora respeta el mismo margen de la izquierda.
