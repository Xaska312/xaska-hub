# Decisiones

Registro de decisiones del hub de XASKA: fecha, decisión, motivo y alternativa descartada.

## 2026-10-24 — Fase 0

### Hosting: Cloudflare Workers con assets estáticos (no Pages)

- **Decisión:** desplegar en Cloudflare Workers con assets estáticos (`wrangler.jsonc`).
- **Motivo:** la guía oficial de Astro para Cloudflare dice hoy que "Cloudflare recomienda usar Cloudflare Workers para proyectos nuevos" y deja Pages para proyectos existentes. Workers con assets soporta igual `_headers`, `_redirects` y una página 404 propia (`not_found_handling: "404-page"`). En la fase 2 el formulario será un Worker en el mismo proyecto.
- **Descartado:** Cloudflare Pages con Pages Functions (sigue funcionando, pero ya no es lo recomendado para proyectos nuevos).

### Versiones (fijadas exactas, sin `^` ni `~`)

| Paquete                         | Versión | Nota                                                     |
| ------------------------------- | ------- | -------------------------------------------------------- |
| Node                            | 24.22.1 | `.nvmrc` y `engines`                                     |
| pnpm                            | 12.15.0 | `packageManager`                                         |
| astro                           | 7.4.2   | estable actual; exige Node ≥ 22.23.4                     |
| tailwindcss / @tailwindcss/vite | 4.3.3   | configuración v4 por plugin de Vite y `@theme` en CSS    |
| typescript                      | 6.0.3   | `@astrojs/check` 0.9.12 aún no admite TypeScript 7       |
| @astrojs/check                  | 0.9.12  |                                                          |
| eslint                          | 10.13.0 | con typescript-eslint 8.72.0 y eslint-plugin-astro 3.2.1 |
| prettier                        | 3.9.10  | con prettier-plugin-astro 1.1.2                          |
| @playwright/test                | 1.64.1  |                                                          |
| wrangler                        | 4.152.0 | servidor local y despliegue                              |

### Node 24 (LTS) y no 26

- **Decisión:** Node 24.22.1.
- **Motivo:** el 24-10-2026 ninguna versión figura como "Active LTS": la 24 pasó a mantenimiento el 20-10-2026 y la 26 todavía figura como "próxima LTS". Se elige la 24 por ser LTS ya probada y compatible con Astro 7 (mínimo 22.23.4). Cuando la 26 sea LTS activa, se puede subir cambiando `.nvmrc` y `engines`.
- **Descartado:** Node 22 (Astro 7 exige 22.23.4; tu equipo tiene 22.18.0, así que igual hay que actualizar) y Node 26 (aún no es LTS).

### Fuente: IBM Plex Sans autoalojada con la API de fuentes de Astro (reemplazada el 2026-10-31 por Plus Jakarta Sans)

- **Decisión:** archivos `woff2` del subconjunto latino (incluye tildes y ñ), pesos 400, 500 y 600, guardados en `src/assets/fonts/ibm-plex-sans/` y servidos con el proveedor `local` de la API de fuentes de Astro. Precarga solo del peso 400. `font-display: swap`. Licencia OFL incluida.
- **Motivo:** el build no depende de internet ni de Google Fonts, y Astro genera las fuentes de respaldo ajustadas para evitar saltos de diseño.
- **Descartado:** proveedor de Google o Fontsource en el build (dependen de la red) y el paquete `@fontsource` como dependencia (traería pesos y alfabetos que no se usan).

### CSP: `<meta>` generado por Astro + cabecera para `frame-ancestors`

- **Decisión:** se activa `security.csp` de Astro, que calcula los hashes de cada script y estilo en línea y los pone en un `<meta http-equiv="content-security-policy">` por página. `frame-ancestors 'none'` va en la cabecera de `public/_headers`, porque un `<meta>` no puede expresarla.
- **Motivo:** los hashes se recalculan solos en cada build; no hay `unsafe-inline` en scripts. El script del tema queda permitido por su hash.
- **Consecuencias:** el resaltado de código de Markdown (Shiki) queda desactivado porque usa estilos en línea; este sitio no muestra código. En la fase 2 se agregará `https://challenges.cloudflare.com` a `script-src` y `frame-src` para Turnstile.
- **Descartado:** escribir la CSP completa a mano en `_headers` (habría que actualizar los hashes manualmente cada vez que cambie un script).

### HSTS sin `includeSubDomains` ni `preload`

- `Strict-Transport-Security: max-age=31536000`. Solo la envía el hub. Agregar `includeSubDomains` o `preload` lo decide Daniel más adelante.

### Tema claro / oscuro sin parpadeo

- Un script mínimo en el `<head>` pone `data-theme` en `<html>` antes de pintar: usa la elección guardada o, si no hay, la del sistema. Sin JavaScript, el CSS respeta `prefers-color-scheme`.
- El logo tiene las dos versiones en el HTML (normal y `-blanco`) y el CSS muestra una según el tema, así que no cambia después de cargar.

### Páginas provisionales en la fase 0

- Productos, Servicios, Nosotros y Contacto existen con un texto honesto ("Estamos preparando esta página") y contacto, para que el menú no tenga enlaces rotos. Se reemplazan en la fase 1.

### Motivo gráfico

- Rombo y "convergencia" (cuatro trazos que llegan a un rombo) como recurso propio, derivado de la geometría del logo, sin redibujar el logo. Animación de una sola vez en la portada, desactivada con `prefers-reduced-motion`.
- Colores derivados para `hover`: mezcla del Índigo con Noche (tema claro) y del Índigo claro con blanco (tema oscuro), con `color-mix`. No se agregaron tonos nuevos.

### Archivos del logo

- Copiados a `public/brand/` sin modificar ni renombrar. Diferencias con la lista del prompt: el zip venía con dos carpetas `xaska-logo/` anidadas; trae además `xaska-nombre-blanco` y `xaska-simbolo-blanco` (SVG y PNG) y `LEEME.txt`; las imágenes para redes son `xaska-perfil.png` (1080×1080) y `xaska-portada-facebook.png` (1640×624).

## 2026-10-24 — Fase 1

### Contenido en colecciones con esquema

- **Decisión:** los textos viven en `src/content/` (YAML y Markdown) y se validan con esquemas en `src/content.config.ts`: `home`, `about`, `services` (un archivo por servicio), `servicesPage`, `products`, `pos`, `faq` y `hardwareLine`.
- **Motivo:** se cambian textos sin tocar componentes, y si falta un campo el build falla con un mensaje claro.
- **Descartado:** textos dentro de las páginas `.astro` (mezcla contenido y diseño) y un CMS (innecesario por ahora).

### Marcadores y `check:pendientes`

- Cada archivo de contenido empieza con un comentario `[BORRADOR]`. Se quita al aprobar el texto. Los datos que faltan van como `PENDIENTE:` y se ven en la página de prueba.
- `scripts/check-pendientes.ts` (Node 24 ejecuta TypeScript sin compilar) recorre `src/content`, `src/config`, `src/pages` y `src/components` con archivo y línea, y las páginas de `dist/`. Corre al final de `pnpm build`. `pnpm pendientes` además actualiza `docs/PENDIENTES.md`.
- **Producción** = `WORKERS_CI_BRANCH=main` (Cloudflare Workers Builds), `GITHUB_REF=refs/heads/main` (GitHub Actions) o `XASKA_ENV=production`. Ahí el build falla si queda algún marcador o si la misión o la visión no están elegidas. `XASKA_ENV=preview` fuerza el modo de prueba.
- **Todo lo demás es versión de prueba:** franja "Versión de prueba — hay N pendientes" y `noindex` en todas las páginas.
- Consecuencia: mientras haya borradores, la CI de la rama `main` falla. Es lo que pide el prompt (no publicar con pendientes). Se trabaja en otra rama hasta aprobar los textos.

### Misión y visión

- Las tres opciones de cada una están en `src/content/about/index.md`. Se elige poniendo `selected: 0`, `1` o `2`. Mientras sea `null`, la página muestra las tres para compararlas en contexto.

### Línea de hardware

- `src/pages/[linea].astro` con `getStaticPaths` que devuelve una lista vacía si `SHOW_HARDWARE` es `false`: la página no se genera. El menú y las opciones del formulario (`interestOptions` en `site.ts`) la incluyen solo con la bandera en `true`.

### Contacto en la fase 1

- `/contacto` ofrece WhatsApp y correo. El formulario llega en la fase 2.

### Diseño de las páginas

- Se evitan las tarjetas idénticas en fila de tres: los pilares de la portada son columnas separadas por líneas; las tarjetas (`Card`) se usan solo para servicios en 2×2, planes y productos.
- Los pasos numerados (`Steps`) se usan solo para procesos reales en orden (cómo trabajamos, cómo empezar).
- Preguntas frecuentes con `<details>`: funcionan sin JavaScript y con teclado; el rombo se rellena al abrir.

## 2026-10-24 — Ajustes de la fase 1 (decisiones de Daniel)

- **Botón principal = "Pedir una demo" por WhatsApp** (`POS_LAUNCHED: false`). Motivo: en producción el registro de XASKA POS exige un código de activación (`SUBSCRIPTION_TRIAL_WITHOUT_CODE=false`), que se entrega en la demo. Si un día se abre la prueba sin código, se pone `true` y el botón lleva a `https://app.xaska.co/registro`. Donde el botón principal ya es WhatsApp, las páginas no ponen un segundo botón de WhatsApp al lado.
- **Planes publicados:** Básico $49.900 al mes (1 sucursal, hasta 3 usuarios) y Pro $99.900 al mes (hasta 5 sucursales, usuarios sin límite; desde el 2026-10-31, hasta 15 usuarios). Los límites salen del repositorio del POS (`V8__subscriptions.sql`). Los dos planes tienen las mismas funciones.
- **Funciones publicadas:** todas las que están en `main` del repositorio del POS, incluidos fiado, pedidos por encargo y cotizaciones.
- **Prueba gratis:** un mes, sin tarjeta (no hay pasarela de pagos). Al vencer, el negocio queda en solo consulta hasta pagar un plan, y el sistema avisa por correo antes. Fuente: módulo `subscription` del POS.
- **Textos legales del POS:** existen `app.xaska.co/terminos` y `app.xaska.co/privacidad` (rutas en `app.routes.ts`). Se enlazarán desde las páginas legales del hub en la fase 2.
- **Pie de página:** enlace "Entrar a XASKA POS" (`app.xaska.co/login`) para los clientes que ya lo usan.

## 2026-10-26 — Fase 2: contacto y legal

### Misión y visión elegidas

- Misión: opción 2 (ambiciosa). Visión: opción 1 (corta). Elección de Daniel.

### Formulario de contacto

- **Worker en el mismo proyecto** (`worker/index.ts`, `main` en `wrangler.jsonc`), que solo atiende `/api/*` (`assets.run_worker_first`). El resto del sitio sigue siendo estático.
- **Orden de defensas:** tamaño máximo (20 kB) → campo trampa (`sitio_web`; si llega lleno se responde "enviado" sin enviar nada) → límite por IP (binding `ratelimits`, 5 por minuto) → validación en el servidor (`src/lib/contact.ts`, la misma que usa el navegador) → Turnstile en el servidor (`siteverify` con `remoteip` e `idempotency_key`) → correo con Resend.
- **Respuestas genéricas:** nunca se muestran detalles técnicos. Solo se devuelven los errores por campo (cuáles faltan o están mal) para poder marcarlos.
- **Correo:** HTML con todo el contenido escapado y versión de texto; `Reply-To` = correo del visitante; remitente `formulario@envios.xaska.co`; `Idempotency-Key` en cada envío. El registro del Worker no guarda datos personales.
- **Sin base de datos:** los datos solo viajan en el correo.
- **Sin JavaScript:** Turnstile no funciona, así que el formulario muestra WhatsApp y correo. El Worker igual sabe responder a un envío normal, redirigiendo a `/contacto/enviado` o `/contacto/no-enviado`.
- **Claves de prueba:** con las claves secretas de prueba de Cloudflare (`1x…`, `2x…`, `3x…`), el Worker responde como Cloudflare sin llamar a la red. Así las pruebas no dependen de internet. Una clave real nunca coincide con esas.
- **Correo simulado:** `MAIL_TRANSPORT=log` no envía nada; se usa en las pruebas y en `.dev.vars.example`. En producción el valor es `resend` y, si falta la API key, el envío falla con el mensaje genérico (no finge que se envió).
- **Site key:** `PUBLIC_TURNSTILE_SITE_KEY` en el build. Si falta en producción, el build falla; en prueba se usa la clave de prueba de Cloudflare.
- **Accesibilidad:** cada campo tiene su error asociado con `aria-describedby` y `aria-invalid`; el foco va al primer campo con error; el resultado se anuncia en una región `aria-live`; la casilla de autorización empieza sin marcar.
- **Descartado:** Pages Functions (ya se eligió Workers) y guardar los mensajes en una base de datos (lo prohíbe el prompt).

### CSP con Turnstile

- Solo `/contacto` permite `https://challenges.cloudflare.com` en `script-src` y `frame-src` (API `Astro.csp` en la página). Al agregar un origen, Astro reemplaza las fuentes por defecto, por eso se vuelve a incluir `'self'`.
- Se quitó `frame-src 'none'` global: sin esa directiva rige `default-src 'self'`.
- Las respuestas del Worker llevan sus propias cabeceras de seguridad (`_headers` aplica a los archivos estáticos).
- En las pruebas automáticas, el script de Turnstile se reemplaza por uno de prueba servido desde la misma dirección. Así se comprueba que la CSP lo deja cargar. La prueba con el Turnstile real se hace en el navegador de Daniel (`docs/GUIA-CUENTAS.md`, paso 1).

### Páginas legales

- `src/content/legal/` (colección `legal`), servidas en `/legal/privacidad` y `/legal/terminos`. Con `reviewed: false` se ve "Borrador pendiente de revisión legal", y el build de producción falla.
- La política se basa en la Ley 1581 de 2012 y el Decreto 1377 de 2013 (compilado en el 1074 de 2015). Plazos de consultas (10 + 5 días hábiles) y reclamos (15 + 8, subsanar en 5, desistimiento a los 2 meses). Encargados: Cloudflare y Resend (transmisión a EE. UU.).
- Propuesta a revisar con el abogado: conservar los mensajes hasta dos años después del último contacto.
- Enlazan a los textos de XASKA POS (`app.xaska.co/terminos` y `/privacidad`).

## 2026-10-30 — Fase 3: SEO, rendimiento y accesibilidad

### Lighthouse con las versiones de prueba (`noindex`)

- **Decisión:** Lighthouse mide el build de prueba y omite solo la regla `is-crawlable` (página indexable). Las demás reglas de SEO cuentan. Con `LIGHTHOUSE_STRICT=1` se mide sin la excepción; se usará con el build de producción en la fase 4. Elección de Daniel (opción a).
- **Motivo:** mientras haya borradores, todas las páginas llevan `noindex` a propósito, y esa regla bajaría la nota de SEO aunque el sitio esté bien.
- **Descartado:** un modo `XASKA_ENV=audit` que quite el `noindex` y la franja solo para medir (otro modo de build que mantener).

### Lighthouse directo y no `@lhci/cli`

- **Decisión:** `scripts/lighthouse.ts` usa `lighthouse` 13.6.0 (estable actual) con su API de Node. Levanta Wrangler, abre el Chromium de Playwright, mide cada página publicada con el perfil móvil por defecto y falla si alguna categoría queda por debajo de 95. Los informes HTML quedan en `lighthouse-report/`. Corre en la CI después de las pruebas (`pnpm lighthouse`), no dentro de `pnpm verify`, porque tarda y en un portátil la medición de rendimiento varía.
- **Motivo:** la última versión de `@lhci/cli` (0.15.1, junio de 2025) trae Lighthouse 12.6; no necesitamos su servidor ni su subida de informes.
- **Descartado:** `@lhci/cli` (versión de Lighthouse atrasada) y PageSpeed Insights (solo funciona con el sitio publicado).
- **Resultado del 2026-10-30:** todas las páginas en 96–100 en las cuatro categorías. En `/contacto`, buenas prácticas puede marcar un error de consola si el navegador no alcanza `challenges.cloudflare.com` (pasó en el entorno de pruebas sin internet).

### Metadatos

- `BaseLayout` pone en todas las páginas: Open Graph (`og:type`, `og:site_name`, `og:locale=es_CO`, título, descripción, URL canónica, imagen con tipo, ancho, alto y texto alternativo), Twitter Card `summary_large_image` y `<link rel="sitemap">`. Los datos de la imagen están en `ogImage` de `site.ts`.
- **Corrección:** el canonical de la portada salía `https://xaska.co/index` (con `build.format: 'file'` la portada es `/index.html`). Ahora es `https://xaska.co/`.
- **Título de la portada:** "XASKA | Soluciones tecnológicas" en lugar de solo "XASKA", para que el título diga qué es la empresa. Las demás páginas siguen como "Página | XASKA".

### Imagen Open Graph

- **Decisión:** una sola imagen para todo el sitio (elección de Daniel): `public/og/xaska-og.png`, 1200×630. Fondo Noche, logo oficial `xaska-horizontal-blanco.svg` sin modificar, "Soluciones tecnológicas" en mayúsculas espaciadas (desde el 2026-10-31 en Plus Jakarta Sans), `xaska.co` en Índigo claro y dos contornos de rombo discretos.
- Se genera con `pnpm og:image` (`scripts/generate-og-image.ts`, Chromium de Playwright) y el PNG se versiona. Solo hay que regenerarla si cambia el diseño.
- **Descartado:** imágenes por página (por ahora no hacen falta) y generarla en cada build (añade una dependencia de imágenes y tiempo de build sin beneficio).

### Datos estructurados (JSON-LD)

- `src/lib/structured-data.ts`, con todos los datos tomados de `site.ts`.
- `Organization` en todas las páginas: nombre "XASKA", url, logo (`xaska-icono-1024.png`, la versión cuadrada del ícono oficial), correo, ciudad (Ibagué, Tolima, sin dirección física), `areaServed: CO` y `contactPoint` con correo y WhatsApp. Sin `legalName`.
- `SoftwareApplication` en `/productos/xaska-pos`: `BusinessApplication`, `operatingSystem: Web`, `publisher` = la organización. Sin `offers` ni `aggregateRating`. Consecuencia: Google no mostrará un resultado enriquecido de app (exige precio o calificaciones); los datos siguen sirviendo para entender la página.
- Va en `<script type="application/ld+json">`, que el navegador no ejecuta, así que no hace falta abrir la CSP. Se escapan los `<` para que un texto no pueda cerrar la etiqueta.

### Sitemap

- `@astrojs/sitemap` 3.7.4 con `filter`: quedan fuera `/contacto/enviado`, `/contacto/no-enviado` y la 404, y `/hardware` mientras `SHOW_HARDWARE=false` (además, esa página ni se genera). Genera `sitemap-index.xml` y `sitemap-0.xml`. `robots.txt` apunta a `https://xaska.co/sitemap-index.xml`.

### Cloudflare Web Analytics (lista y apagada)

- **Decisión:** bandera `ANALYTICS` en `site.ts` (hoy `false`) más la variable de build `PUBLIC_CF_ANALYTICS_TOKEN`. Solo con las dos se carga el script `beacon.min.js` (fragmento manual con `type="module"`, como indica Cloudflare) y solo entonces la CSP agrega `https://static.cloudflareinsights.com` en `script-src` y `https://cloudflareinsights.com` en `connect-src`. Si la bandera está en `true` y falta el token, el build de producción falla.
- **Motivo:** el fragmento manual funciona igual con el DNS en Cloudflare o fuera de él y deja la CSP bajo control. La inyección automática de Cloudflare debe quedar **desactivada** para no cargar el script dos veces.
- **Política de privacidad:** se agregó Cloudflare Web Analytics en la sección 5 (encargados) y un párrafo en la sección 9. Si al publicar se decide no activar la analítica, hay que quitar esos dos textos.
- **Descartado:** activarla ya (el sitio no está publicado) y la inyección automática (no se controla qué páginas la cargan).

### Accesibilidad

- `tests/a11y.spec.ts`: axe (`@axe-core/playwright` 4.14.0) con las reglas WCAG 2.0, 2.1 y 2.2 A y AA en todas las páginas (incluidas 404 y resultados del formulario), en tema claro y oscuro, en escritorio y móvil.
- **Corrección:** en `/nosotros`, la lista de valores (`<dl>`) tenía el rombo fuera de `dt`/`dd`, lo que el HTML no permite. El rombo pasó dentro del `dt`; se ve igual.
- La revisión manual con teclado la hace Daniel con la lista de `docs/ROADMAP-Y-TRASPASO.md`.

### Orden previo

- `docs/ROADMAP-Y-TRASPASO.md` ahora vive en el repositorio. Se corrigió el valor de `POS_LAUNCHED` en el README y la tabla de contrastes. `_to_delete/`, `xaska-logo.zip` y `lighthouse-report/` quedaron en `.gitignore`.

## 2026-10-31 — Tipografía de marca: Plus Jakarta Sans

- **Decisión:** todo el hub usa **Plus Jakarta Sans**, la misma letra de XASKA POS, de las tarjetas y de las redes. Reemplaza a IBM Plex Sans. Decisión de Daniel: una sola letra para toda la marca.
- **Archivo:** `src/assets/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2`, copiado sin cambios de `frontend/public/fonts/` del repositorio del POS. Es la versión variable recortada a caracteres latinos (tildes, ñ, ¿, ¡), y se declara con pesos 400 a 800, como en el POS. Pesa 27 kB y es un solo archivo, que se precarga.
- **Licencia:** SIL Open Font License 1.1, que permite el uso comercial. El `OFL.txt` del POS es solo un aviso de dos líneas, así que en el hub va el texto completo de la licencia con el copyright de Plus Jakarta Sans (la OFL pide distribuir la licencia junto a la fuente). Conviene hacer lo mismo en el POS.
- **Cómo se carga:** con la API de fuentes de Astro (proveedor `local`), alojada en el mismo sitio. La CSP no permite fuentes externas (`font-src 'self'`).
- **Pesos, igual que en el POS:** 800 para los títulos (`h1`, `h2`) y las cifras grandes (precios de los planes); 700 para subtítulos (`h3`), nombres y títulos de elementos; 600 para botones, etiquetas y negrillas; 400 para el texto. El peso 500 ya no se usa.
- **El logo no cambia:** el nombre XASKA está dibujado a medida y siempre sale de los SVG oficiales. El `LEEME.txt` del paquete del logo todavía menciona IBM Plex Sans; no se edita porque es parte del paquete oficial.
- **Imagen Open Graph:** se regeneró con Plus Jakarta Sans.
- **Contraste:** la tabla no cambia, porque los colores son los mismos.
- **Descartado:** mantener IBM Plex Sans en el hub (habría dos letras en la marca) y cargarla desde Google Fonts (lo bloquea la CSP y depende de un tercero).

### Lighthouse en un equipo con antivirus

- En el PC de Daniel, Lighthouse dio 81 en buenas prácticas en todas las páginas porque Kaspersky inyecta un script por HTTP (`gc.kis.v2.scr.kaspersky-labs.com`) en cada página que abre el navegador, incluido `127.0.0.1`. No es un problema del sitio. Ese script también puede bajar el rendimiento y mover el contenido (CLS).
- Medido en su informe: el script de Kaspersky (184 kB, cargado por HTTP antes que el contenido) retrasa el primer pintado unos 1,5 s, y por eso el rendimiento baja a 92–96. En la medición sin antivirus la portada da 100 y CLS 0.
- `scripts/lighthouse.ts` ahora avisa al final cuando la medición incluyó recursos de orígenes que el sitio no carga. Las notas válidas son las de la CI de GitHub, que corre sin antivirus.
- `tsconfig.json`, ESLint y Prettier ignoran `_to_delete/`, que tenía un componente viejo que rompía `astro check`.
- `pnpm pendientes` ahora formatea `docs/PENDIENTES.md` con Prettier al escribirlo. Antes la tabla quedaba sin alinear y `pnpm format:check` fallaba.

### Servicios oficiales

- La lista oficial de servicios es la del hub: desarrollo a medida, automatización, páginas web y consultoría (decisión de Daniel, 2026-10-31). Las tarjetas impresas dicen "Software a medida" y "Tiendas en línea", que son lo mismo con otras palabras. Para próximas piezas conviene usar los nombres del hub.

### Lema de XASKA POS

- **Decisión:** la página `/productos/xaska-pos` muestra bajo el título el lema de las tarjetas impresas, "Vende. Fía. Cobra. Controla.", en 800 y con la última palabra en el color de acento (Índigo en tema claro e Índigo claro en oscuro, los dos cumplen AA). Idea aprobada por Daniel el 2026-10-31.
- Vive en `src/content/pos/index.yaml` (campo `slogan`, una palabra por línea), y `PageHeader` lo pinta si la página lo trae. La entrada se ajustó a "Ventas, caja, fiados e inventario…", como en la tarjeta, para no repetir "Vende". El archivo sigue en `[BORRADOR]` hasta que apruebes todos sus textos.

### Textos y datos del 2026-10-31 (revisión de la portada)

- **Prueba gratis de 14 días** en todo el sitio (antes "1 mes"): portada, página de XASKA POS, planes, pasos para empezar, preguntas frecuentes y el botón "Probar gratis 14 días". La promoción de 1 mes para los primeros clientes no se publica; Daniel la ofrece en la demo. **Hay que ajustar la duración de la prueba en XASKA POS para que coincida.**
- **Nombre completo:** Daniel Felipe Mejía Martínez (con tildes) en `site.ts`, Nosotros y los documentos legales.
- **Tono:** se quitaron las frases que presentaban a XASKA como "pequeña" o "que está empezando". Sin inflar trayectoria: no se dicen años, cifras ni clientes.
- **Foto del fundador:** la entregó Daniel. Va en `src/assets/team/daniel-mejia.jpg` (reducida a 800 px) y Astro la publica en WebP en tres tamaños, con carga diferida. Se recorta en círculo con CSS porque el archivo original ya viene en círculo sobre negro. Más adelante conviene cambiarla por una sin gafas de sol.

### Factura electrónica (2026-10-31)

- XASKA POS todavía no emite factura electrónica; Daniel quiere incluirla lo antes posible. Mientras no exista, el sitio no la ofrece ni la insinúa. La pregunta frecuente lo dice tal cual y avisa que se anunciará cuando esté lista.
- **Cuando salga:** agregarla a las capacidades de XASKA POS, cambiar esa respuesta y revisar la regla de no usar la palabra "facturación" (y la prueba automática que la vigila), porque ya sería una función real.

### Revisión de XASKA POS (2026-10-31)

- **Plan Pro:** hasta 15 usuarios (antes "sin límite"). Cambio de Daniel en el POS.
- **Horario de atención:** lunes a sábado, de 8:00 a. m. a 6:00 p. m. (`contact.hours` en `site.ts`). Sale en el pie de página, en Contacto y en la pregunta sobre el soporte.
- **Respaldos:** confirmado en el repositorio del POS (`deploy/backup`): respaldo diario y prueba semanal de restauración. La pregunta frecuente lo dice así.
- **Restaurantes:** el POS ya tiene el tipo de negocio Restaurante abierto al público (fases 12a y 12b): mesas por zona, comandas con pantalla de cocina, adiciones, cobro por partes, propina e INC. Se agregó el grupo "Restaurantes" en las funciones y se mencionan en "Para quién es". También la opción de prender o apagar módulos.
- **Factura electrónica detrás de la bandera `E_INVOICING`** (hoy `false`). Daniel la publicará en los próximos días y quiere que el hub y las tarjetas salgan al mismo tiempo. Con la bandera apagada, la pregunta frecuente dice "Todavía no". Con la bandera encendida, se agrega el grupo "Factura electrónica" a las funciones y cambia la respuesta (textos en `eInvoicing`, en `src/content/pos/index.yaml`). Esos textos llevan `PENDIENTE:` hasta conocer los detalles reales, así que el build de producción no deja publicar sin completarlos.
- **Descartado:** escribir desde ya que XASKA POS emite factura electrónica (sería falso hasta que salga).

### Política de datos sin número de cédula (2026-10-31)

- Se quitó la línea del documento de identidad. El Decreto 1377 de 2013 (art. 13, compilado en el 1074 de 2015) pide en la política el nombre, el domicilio, la dirección, el correo y el teléfono del responsable, pero no el número de documento. Así la cédula de Daniel no queda publicada en internet. Debe confirmarlo el abogado en su revisión.
- Siguen pendientes la dirección para notificaciones y la fecha de vigencia.
- Productos y Servicios aprobados por Daniel. Confirmó que entrega sistemas en la nube y en los equipos del cliente, y que ya ofrece tiendas en línea.

### Textos legales revisados (2026-10-31)

- Daniel informa que el abogado revisó la política de datos y los términos y que, por ahora, están bien. Ambos quedan con `reviewed: true` y sin el aviso de borrador. Si el abogado pide cambios, se actualizan y se cambia la fecha.
- Dirección para notificaciones: Carrera 10 # 122-39, Ibagué, Tolima. Solo falta la fecha de vigencia, que se pone el día que se publique.
- **Fase 3 aprobada:** Daniel hizo la revisión con teclado y todo funciona en orden.

### Concepto del abogado sobre los textos legales (2026-10-31)

- **Cédula:** omitirla es legal y suficiente (art. 13 del Decreto 1377 de 2013).
- **Conservar 2 años:** plazo razonable bajo el principio de proporcionalidad (art. 4 de la Ley 1581 de 2012).
- **Cloudflare Web Analytics sin cookies:** la redacción es correcta y no hace falta banner de consentimiento.
- **Transmisión a EE. UU.:** basta con el aviso de la política y la casilla obligatoria del formulario (Circular 005 de 2017 de la SIC).
- Resultado: los textos del hub no cambian.
- **Fuera de este proyecto:** las cláusulas que propuso para los términos de XASKA POS (roles de habeas data, exención por la DIAN y el proveedor tecnológico, SLA y límite de responsabilidad, licencia SaaS y propiedad intelectual) van en `app.xaska.co/terminos`, que es donde las pymes se registran; el hub no tiene registro. También sus alertas: Registro Nacional de Bases de Datos (desde 100.000 UVT en activos), formalizar como S.A.S. y derecho de retracto si algún día se cobra en línea.
- **Cuando exista la S.A.S.:** actualizar `site.legal` en `site.ts`, la política, los términos y el JSON-LD (`legalName`).

### Capturas de XASKA POS (2026-10-31)

- Capturas tomadas por Daniel en negocios de prueba (Minimercado La Esquina, demo); los datos son de prueba, no de clientes. Van en `src/assets/pos/` (recortadas para quitar la barra inferior y los bordes vacíos), y Astro las publica en WebP en varios tamaños, con carga diferida.
- Sección "Así se ve" en `/productos/xaska-pos`: la pantalla de ventas en grande y seis miniaturas en dos columnas (cobro, tiquete, reportes, informe de caja, productos y mesa). Cada miniatura abre la imagen completa en otra pestaña. Los textos y el orden están en `screens`, en `src/content/pos/index.yaml`.
- Para cambiar una captura, se reemplaza el archivo con el mismo nombre.

### Servicio "Equipos y computadores" (2026-10-31)

- **Decisión de Daniel:** los equipos no van como una línea aparte con otra marca. Son el quinto servicio, "Equipos y computadores": puntos de venta completos (computador, lector, impresora térmica, cajón monedero, UPS y papel), computadores de oficina y computadores de alto rendimiento para diseño, video o juegos. La garantía es la del fabricante más la de XASKA por el ensamble.
- Se agregó la opción "Equipos y computadores" en el formulario de contacto, y en XASKA POS, debajo de los planes, una invitación con enlace al servicio. Los dos textos van en `[BORRADOR]` hasta que Daniel los apruebe.
- La línea aparte (`/hardware`, `SHOW_HARDWARE`) queda sin uso y sin marcadores pendientes. Solo volvería si se abre una marca propia, por ejemplo gaming.

### Portada con más presencia (2026-10-31)

- **Pedido de Daniel:** el diseño se sentía plano.
- **Decisión:** la entrada de la portada pasa a una banda en Noche, como las tarjetas impresas, con el título en 800 y, al lado, pantallas reales de XASKA POS: el inicio con las ventas del día, que sale por el borde inferior de la banda, y la ventana de cobro superpuesta. El cierre ("¿Hablamos de tu negocio?") usa la misma banda para cerrar la página. Es el único lugar con fondo oscuro en el tema claro.
- **Cómo:** `Section` tiene el tono `night` (clase `.on-night`), que redefine los tokens con los del tema oscuro, así que los contrastes son los mismos de la tabla. En el tema oscuro la banda es un poco más oscura (`#0b111e`) y lleva borde, para que se distinga.
- Los servicios de la portada pasan a tres columnas, y la sexta casilla es el enlace a todos los servicios.
- **Descartado:** un degradado morado (lo prohíbe el prompt y es un recurso genérico), animaciones al hacer scroll en cada sección y fotos de banco de imágenes. Se reemplazó la ilustración de convergencia de la entrada por las pantallas reales, que muestran el producto.
- **Lighthouse:** se mantiene en 100 en rendimiento en la portada (3 pasadas).

### Encabezados de todas las páginas (2026-10-31)

- **Pedido de Daniel:** le gustó la portada nueva, pero la vio algo borrosa, y pidió mejorar el inicio de Inicio, Productos, Servicios, Nosotros y Contacto. El resto de las secciones le gustaron.
- **Por qué se veía borrosa:** la captura completa se reducía a menos de la mitad y el texto quedaba diminuto. Ahora `ScreenShowcase` muestra la captura a unos 1040 px de ancho (cerca de su tamaño real) y deja que se corte por la derecha y por abajo, en WebP con calidad 90. Se quitó la ventana de cobro superpuesta, que tapaba las cifras.
- **`PageHeader` es ahora la banda en Noche en todas las páginas**, con un espacio (`visual`) para lo propio de cada una:
  - **Inicio:** pantalla de inicio de XASKA POS (ventas, gráfica y más vendidos).
  - **Productos:** "POS" en letra gigante con el degradado Índigo → lavanda, cortado por el borde, como en la tarjeta impresa. Es decorativo (`aria-hidden`).
  - **XASKA POS:** el lema y la pantalla de ventas. En "Así se ve" la imagen grande pasa a ser la de reportes, para no repetir la de ventas.
  - **Servicios:** el motivo de convergencia (cuatro trazos hacia el rombo) y los cinco servicios como botones dentro de la banda.
  - **Nosotros:** la foto de Daniel, grande, con su nombre y su cargo. Abajo, en "Quién está detrás", queda el texto sin repetir la foto.
  - **Contacto:** los canales directos en la banda (WhatsApp grande con su botón, correo, ciudad y horario). El formulario queda abajo, a una columna.
- **Accesibilidad y rendimiento:** axe sin infracciones en los dos temas; Lighthouse 99–100 en rendimiento (3 pasadas).

### Preparación de la publicación (2026-10-31)

- **Ramas:** se trabaja en `desarrollo`. Hasta publicar, `desarrollo` es la rama de producción de Cloudflare: así se crea el Worker y queda en su dirección `*.workers.dev`, siempre como versión de prueba, porque el modo producción del build solo se activa con `WORKERS_CI_BRANCH=main`. El día de publicación se crea `main` y pasa a ser la rama de producción. La CI corre en `desarrollo`, en `main` y en los pull requests.
- **Descartado:** `wrangler versions upload` para las ramas que no son de producción, porque exige que el Worker ya exista; y `wrangler preview`, que sigue en beta abierta y maneja sus propios secretos.
- **DNS:** pasa de Spaceship a Cloudflare (Spaceship sigue como registrador). `app.xaska.co` y todo el correo quedan en "DNS only" (nube gris), para que XASKA POS y Spacemail no pasen por Cloudflare. El hub se conecta como dominio propio del Worker. `www` se resuelve con un registro `AAAA 100::` con proxy y una regla de redirección 301 a la raíz. Pasos en `docs/GUIA-PUBLICACION.md`.
- **Capturas del encabezado al doble de resolución:** Daniel las tomó con device pixel ratio 2 (2880 px de ancho) para la portada (`header-reportes.png`) y XASKA POS (`header-vender.png`). `ScreenShowcase` ofrece hasta 2080 px, así que se ven nítidas también en pantallas de alta densidad.

### Publicación (2026-11-02)

- **Fecha de lanzamiento:** 2026-11-02. La política de privacidad rige desde ese día y las dos páginas legales llevan esa fecha de actualización.
- **Factura electrónica:** se publica sin ella (la página dice "Todavía no"). Los textos de `eInvoicing` quedan provisionales, sin `PENDIENTE:`, y solo se ven con `E_INVOICING: true`. Alternativa descartada: esperar al contador para publicar.
- **Soporte:** XASKA POS menciona WhatsApp y correo (`soporte@xaska.co`).
- **CI en `main`:** el build de producción exige el token de analítica, que solo está en Cloudflare. La CI hace dos builds: uno de producción estricto con las claves públicas (Turnstile y Analytics no son secretas) y otro de prueba (`XASKA_ENV=preview`) sobre el que corren las pruebas. Alternativa descartada: que el build no exija el token (se perdería el freno contra publicar sin medir).
- **Prueba del límite de envíos:** cada prueba usa una IP aleatoria, porque un contador por proceso repetía IPs con las pruebas en paralelo.
- **Analítica:** Cloudflare Web Analytics con instalación manual. La inyección automática se apagó porque la CSP con hashes bloquearía el script inyectado.
- **`www`:** AAAA `100::` con proxy y una Redirect Rule 301 (plantilla "Redirect from WWW to root", conservando la query string). "Always Use HTTPS" activado. El HSTS de Cloudflare **no** se activa: el sitio ya manda HSTS sin `includeSubDomains`, y el de Cloudflare podría alcanzar a `app.xaska.co`.
- **DNSSEC:** se apagó en Spaceship antes de cambiar los nameservers (el DS desapareció del registro de `.co` el 2026-10-31) y se vuelve a activar con Cloudflare.

### Rediseño en estilo bento (2026-11-04)

- **Decisión:** todo el sitio pasa al estilo de XASKA POS (boceto 1, "Bento", elegido por Daniel entre seis): bloques en tarjetas redondeadas con borde fino, una tarjeta destacada en degradado índigo claro (como "Vender" en el inicio del POS) y paneles en índigo profundo con "POS" gigante cortado (como el ingreso al POS).
- **Colores:** en tema oscuro el fondo es el del POS (`#0b1215`, tarjetas `#121b1f`) en lugar de Noche; Noche sigue siendo el color del texto en tema claro, y los dos índigos de marca no cambian. Tema claro: fondo `#f3f5f7` y tarjetas blancas. La tarjeta destacada y el panel profundo son iguales en los dos temas y redefinen los tokens (`.on-feature`, `.on-deep` en `global.css`).
- **Encabezados:** ya no hay banda en Noche ni capturas que se salen del borde. El título va en la tarjeta grande y, al lado, tarjetas propias de cada página. Las capturas van dentro de tarjetas: completas (`fit="full"`) o con acercamiento recortado a propósito (`fit="zoom"`), así se ven bien en el celular.
- **Firma al pie:** el nombre oficial (`public/brand/svg/xaska-nombre*.svg`, sin modificar) en grande y translúcido, cortado por el borde. No se escribe "XASKA" con la fuente: el logo no se reescribe con texto. Las palabras gigantes en texto son solo "POS", "Hola" y "404".
- **Componentes:** `Card` (tonos default, feature y deep), `PageHeader` (tarjeta grande + slot `visual`), `ScreenCard` (reemplaza a `ScreenShowcase`), `Icon` (íconos de trazo), `Steps` y `Faq` en tarjetas. Se eliminaron `ScreenShowcase` y `Convergence`.
- **Alternativa descartada:** dejar el oscuro por defecto aunque el sistema esté en claro. Se mantiene la preferencia del sistema y el selector de tema.

### Planes por nivel de XASKA POS (2026-11-05)

- **Decisión:** la página de XASKA POS muestra los planes nuevos del POS (decisión 288 de su repositorio, `docs/DECISIONES.md`): **Emprende** $34.900 al mes o $349.000 al año (1 sede, 1 caja, 2 usuarios), **Negocio** $69.900 o $699.000 (1 sede, 3 cajas, 6 usuarios; pedidos, cotizaciones, tallas y colores, báscula, compras y cuentas por pagar, impresión directa y cajón, y el módulo del sector) y **Empresa** $129.900 o $1.299.000 (5 sedes, cajas y usuarios sin límite; además auditoría, caja por zona y traslados). El año vale 10 meses. Sin mención de IVA. Básico y Pro dejan de aparecer: en el POS quedan como planes anteriores solo para los clientes de antes.
- **Cómo se ve:** tres tarjetas (Negocio en índigo profundo, sin decir "el más vendido" porque no hay datos) y una tabla para comparar, con ✓ y — que los lectores de pantalla leen como "Incluido" y "No incluido".
- **También se agregó:** el módulo de **Droguerías** (ficha del medicamento con el catálogo CUM, lotes y vencimientos, venta con fórmula, temperatura y humedad, eventos adversos e informe, roles de director técnico y auxiliar), compras y cuentas por pagar, traslados entre sedes, impresión directa y cajón, mapa de mesas y caja por zona. La pregunta de varias sucursales ahora dice que el plan Empresa permite hasta 5 sedes.
- **Fuente:** el repositorio de XASKA POS (hoy privado; copia local en `Documentos\GitHub\Pos-Hibrid-Dan`, rama `docs-al-dia`, commit `ed3ce4c`): README y decisiones 279 a 288. La prueba gratis sigue en 14 días (`SUBSCRIPTION_TRIAL_DAYS`).
- **Regla:** los precios y lo que incluye cada plan se copian del POS, no se inventan. Si cambian allá, se cambian en `src/content/pos/index.yaml` (`plans`).

### Atajos de la página de Servicios (2026-11-05)

- **Problema:** en las tarjetas pequeñas, con nombres de dos líneas ("Automatización de procesos", "Equipos y computadores"), la flecha se salía de la tarjeta.
- **Arreglo:** cada atajo es una tarjeta vertical, como las del inicio: ícono y flecha arriba, nombre abajo.

### Precio fundador y planes anteriores (2026-11-06)

- **Decisión:** el sitio **no** menciona el "precio fundador" (30 % de descuento de por vida para los primeros 10 clientes). Daniel lo dio por cerrado y no se volverá a ofrecer; tampoco se publica cuántos cupos se usaron.
- **Planes en el sitio:** solo Emprende, Negocio y Empresa. Los clientes con planes anteriores (Básico o Pro) o con precio fundador conservan sus condiciones dentro de XASKA POS, pero eso no se anuncia en el sitio.
- **Alternativa descartada:** una franja o tarjeta con el precio fundador y los cupos restantes. Se descartó porque la promoción ya terminó y porque un contador de cupos habría que actualizarlo a mano.

### Texto de traspaso desactualizado (2026-11-06)

- **Qué pasó:** una conversación nueva arrancó con un texto de traspaso viejo (fases 2 a 4 sin hacer, planes Básico/Pro, IBM Plex Sans y DNS en Spaceship). Se revisó la carpeta, no se cambió nada y Daniel confirmó que mandan los documentos del proyecto.
- **Regla:** el estado real es el de `docs/ROADMAP-Y-TRASPASO.md`; para seguir en otra conversación se usa el texto de su Parte 2.

### ASKA, la IA de XASKA POS (2026-11-09)

- **Qué es:** en XASKA POS se vende como el adicional **XASKA IA** ($39.900 al mes, con cualquier plan, 14 días de prueba gratis) y habla con el nombre **ASKA** (juego con _ask_, "preguntar", dentro de XASKA). En el sitio se escribe **ASKA**, en mayúsculas, por decisión de Daniel. Fuente: decisiones 295 a 306 del POS y la pantalla Planes y pagos.
- **Diseño:** se hicieron 3 bocetos en un lienzo de diseño ("Pregúntale a ASKA", "Tómale foto" y "Un día con ASKA") y Daniel eligió el 1: portada en índigo profundo con una conversación de ejemplo, funciones en tarjetas bento, confianza y precio, "próximamente" y preguntas frecuentes.
- **Dirección:** `/aska`, no `/productos/aska`. Es corta para la campaña y el menú marca solo "ASKA" como página actual (con `/productos/aska` se marcarían "Productos" y "ASKA" a la vez). La ruta muestra "Productos / ASKA".
- **Menú:** "ASKA" va entre Productos y Servicios. El bloque `AskaBand` invita a conocerla desde Inicio, Productos y XASKA POS.
- **Logo:** el monograma oficial de XASKA IA, copiado sin cambios de XASKA POS (`frontend/public/xaska-ia.svg`) a `public/brand/xaska-ia/xaska-ia.svg`.
- **Color:** el ámbar de la chispa (`#FCD34D`) solo sobre el índigo profundo (clase `.on-deep .aska-spark`, de 6,9:1 a 11,2:1). Sobre fondo claro no cumple AA y no se usa.
- **Contenido:** sin cifras inventadas. La conversación de ejemplo no tiene montos, y los topes de uso no se publican porque se cambian en la consola del POS. Se dice que ASKA funciona con Claude, de Anthropic, como en la política de datos 1.3 del POS.
- **ASKA Te Atiende:** el vendedor por WhatsApp va como "próximamente", con un enlace de WhatsApp para pedir aviso. Nombre elegido por Daniel entre cuatro opciones.
- **Formulario:** el campo "interés" suma "ASKA (XASKA IA)".
- **Textos aprobados** por Daniel el 2026-11-09, incluidas la mención de Claude, de Anthropic, y la explicación de los cupos de uso sin números.
- **Alternativas descartadas:** los bocetos 2 y 3; poner ASKA dentro de la página de XASKA POS (se perdía para la campaña); publicar los topes de uso.

### Registro abierto: `POS_LAUNCHED` en `true` (2026-11-09)

- **Decisión:** el POS ya deja registrarse sin código (decisión 303 del POS), así que el botón principal pasa a "Probar gratis 14 días" hacia `app.xaska.co/registro`. Se ajustaron los textos que hablaban del código por WhatsApp: entrada de XASKA POS en la portada, pasos de "Cómo empezar" y la primera pregunta frecuente (aprobados el 2026-11-09).
- **Precios:** el botón "Ver todos los precios" de `/aska` lleva a `app.xaska.co/precios`, la página pública del POS.
- **Cuándo se publica:** con la página de ASKA, cuando la actualización del POS y su política de datos 1.3 estén en producción.

### Portada viva, "Mostrador vivo" (2026-11-14)

- **Por qué:** XASKA POS avanzó mucho (venta sin internet, Finanzas, recibo como imagen, la dirección "Orgánica" de su decisión 341) y la portada se había quedado con capturas viejas, borrosas en el celular, y con una respuesta falsa sobre el internet.
- **Diseño:** se hicieron 3 bocetos en un lienzo de diseño (A "Bento orgánico", B "Mostrador vivo" y C "Conversación") y Daniel eligió el B: la entrada es la caja de XASKA POS funcionando. Se tocan productos, sube el total y se cobra.
- **Caja de prueba** (`LiveRegister`): dibujada en HTML y CSS con los colores claros del POS (siempre claros, dentro de un marco índigo profundo, también en tema oscuro), sin imágenes, nítida en cualquier pantalla. JavaScript propio sin dependencias, compatible con la CSP; no guarda nada ni llama a ningún servidor. Cada cambio se anuncia en una región `aria-live` y el foco pasa a "Nueva venta" al cobrar. Productos y precios de ejemplo en `src/content/home/index.yaml` (`register`), con el aviso "Productos de ejemplo".
- **Pestañas Vende / Fía / Cobra / Controla** (`ChapterTabs`): el lema de las tarjetas, con renglones de ejemplo ("Datos de ejemplo."). Patrón de pestañas WAI-ARIA (flechas, Inicio y Fin). Sin JavaScript no salen las pestañas y se ven los cuatro paneles. No se usa el atributo `hidden` porque Tailwind lo oculta con `!important`.
- **Movimiento orgánico** (como XASKA POS): botones que se hunden al presionar (escala 0,95) y rebotan al soltar (`--ease-bounce`, 220 ms), los rellenos con sombra de su color y 1 px hacia arriba al pasar el mouse (`.press`, `.press-solid`), tarjetas enlace que suben 3 px, y foco con borde de 2 px más un halo de 4 px. Con movimiento reducido no se mueve nada.
- **Orden de la portada:** caja → pestañas → XASKA POS con "Lo que trae" → Aska → quiénes somos (los tres pilares, con el título que antes tenía la portada) → servicios → por qué → cómo trabajamos → cierre. Sale la captura del inicio del POS.
- **Textos corregidos:** la pregunta "¿Necesito internet todo el tiempo?" ahora dice que se sigue vendiendo sin conexión en el equipo de la caja (decisiones 332 y 333 del POS) y lo que sí necesita conexión. Se agregaron la venta sin internet, el recibo como imagen y el grupo Finanzas (gastos, gastos fijos, retenciones, estado de resultados y tablero; decisiones 315, 320 a 324 y 326 del POS).
- **Pendiente (segunda parte):** llevar el estilo a XASKA POS, Aska y las demás páginas, cambiar las capturas por pantallas dibujadas o capturas nuevas a 2x de un negocio de prueba, y nuevas imágenes para redes.
- **Alternativas descartadas:** los bocetos A y C.

### XASKA POS con pantallas vivas (2026-11-14)

- **Entrada:** la captura de Vender se cambia por la **ventana de cobro** que se puede tocar (`LiveCheckout`): medio de pago (efectivo, transferencia o mixto) y, en efectivo, el billete; el cambio sale al instante. Son botones de opción nativos y lo que se muestra cambia solo con CSS (`:has`), así que funciona sin JavaScript; el cambio de cada billete va también en su nombre accesible.
- **"Así se ve":** las seis capturas del 31 de octubre se cambian por siete **pantallas dibujadas en código** (`PosScreen`): inicio, tiquete con "Enviar ▾", cierre de caja con arqueo, fiado, venta sin internet, Finanzas y mesas con sus estados (decisión 284 del POS). Datos de ejemplo de un minimercado de prueba, con el aviso en la página. Cada pantalla es una imagen para lectores de pantalla (`role="img"`) con su descripción, que vive en `src/content/pos/index.yaml`.
- **Productos:** la captura de Vender se cambia por la pantalla de inicio dibujada.
- **Colores de pantalla:** `.pos-frame` y `.pos-screen` en `global.css`, con los tokens claros del POS, iguales en los dos temas del sitio.
- Las capturas de `src/assets/pos/` ya no se usan en ninguna página; se pueden borrar más adelante.

### ASKA que responde y campos rellenos (2026-11-14)

- **ASKA:** las preguntas para seguir de la conversación de ejemplo son botones. Al tocar una, sale la pregunta, ASKA "escribe" (tres puntos) y responde con su fuente. Cada pregunta se usa una vez y el foco pasa a la siguiente. Respuestas sin montos ni cifras, en `src/content/aska/index.yaml` (`chat.followUps`); son textos nuevos, para que Daniel los revise. Sin JavaScript no salen los botones.
- **Formulario de contacto:** campos rellenos como en XASKA POS (fondo hundido, esquinas de 12 px, borde de 1,5 px con contraste de control y fondo de tarjeta al enfocar, con el halo de foco).
- Servicios, Nosotros y Contacto ya tenían el estilo bento y ganan el movimiento nuevo de botones y tarjetas sin más cambios.

### Búsqueda: títulos, negocio local, preguntas y llms.txt (2026-11-15)

- **Por qué:** una auditoría SEO marcó títulos cortos, poco texto en la portada, sin esquema de negocio local y sin `llms.txt`, y en algunos computadores no aparecía XASKA al buscarla (ver `docs/PENDIENTES.md`, sección de buscadores).
- **Títulos:** si el título de una página ya empieza con "XASKA" va tal cual. Portada: "XASKA | Software POS para tiendas y pymes en Ibagué"; XASKA POS: "XASKA POS: punto de venta para tiendas y negocios". La descripción de la portada nombra el punto de venta.
- **Negocio local:** nodo `ProfessionalService` (`localBusiness()`) en la portada y en Contacto: Ibagué, Tolima, sin dirección de calle, teléfono, correo, horario y `parentOrganization`. La organización suma `founder` y `sameAs` con los perfiles de `socialProfiles` (`src/config/site.ts`): Instagram, Facebook y LinkedIn, que también salen en el pie de página como enlaces (`rel="me"`). No se ponen perfiles que no se usen.
- **Preguntas frecuentes en la portada** (`src/content/faq/inicio.yaml`), con las palabras que la gente busca, y `FAQPage` en la portada, XASKA POS y ASKA. Una prueba revisa que los precios de la pregunta "¿Cuánto cuesta?" sean los de los planes.
- **`/llms.txt`:** resumen del sitio en Markdown para buscadores con IA, armado con el mismo contenido (`src/pages/llms.txt.ts`), así que no se mantiene aparte.
- **Descartado de la auditoría:** píxel de Facebook (solo sirve con anuncios en Meta y agrega rastreo), ocultar el correo (dificulta el contacto, el riesgo de spam es bajo), "recursos que bloquean el renderizado" (es la hoja de estilos; Lighthouse da 100) y "alt" en las imágenes señaladas (son el logo de la firma del pie y el monograma de ASKA, decorativos, con `alt=""` correcto).

### Logo nuevo de ASKA (2026-11-16)

- XASKA POS cambió el logo de ASKA (decisión 358 del POS): burbuja de chat con la A del nombre XASKA y el rombo ámbar, degradado índigo, sin halo ni brillo. Se copió sin cambios a `public/brand/xaska-ia/xaska-ia.svg`.
- `.aska-halo` deja el halo circular (no sigue la forma de burbuja) y queda con una sombra suave con `drop-shadow`, como el botón de ASKA en el POS.
- La tarjeta "Pregúntale a tu negocio" suma lo nuevo de ASKA (decisiones 356 y 357 del POS): ventas por hora y por día de la semana, margen de todo el catálogo, efectivo esperado en la caja y explicar cómo se usa XASKA con el manual.

### Landings por tipo de negocio (2026-11-17, reemplazadas el 2026-11-18, ver abajo)

- **Por qué:** recomendación de un asesor de páginas y anuncios ("landings enfocadas a la conversión") y los segmentos de la estrategia comercial del 2 de noviembre. Para el mes de campañas: cada anuncio lleva a la landing de su negocio y se compara cuál trae más conversaciones.
- **Páginas:** `/para/distribuidores` (fiado a tiendas, pedidos, venta en la ruta), `/para/papelerias` (precio libre, productos sin rotación, Excel, cotizaciones) y `/para/restaurantes` (mesas, comandas, cocina en tiempo real). Contenido en `src/content/landings/*.yaml`, plantilla `src/pages/para/[segmento].astro`. Se pueden agregar más con solo otro YAML.
- **Un solo objetivo:** el botón principal es WhatsApp con un mensaje prellenado distinto en cada landing ("vengo de la página para distribuidores…"), así se sabe de dónde llegó cada conversación sin instalar rastreo. "Probar gratis 14 días" queda como segunda opción.
- **Contenido:** entrada con una pantalla viva de ese negocio (fiado, caja con productos de papelería, mesas), 4 problemas que resuelve, 2 pantallas, "Así empiezas" (escribir, ver una demostración de 10 minutos, probar 14 días), el plan que necesita ese negocio (precio tomado de los planes de XASKA POS: pedidos, cotizaciones y restaurante empiezan en Negocio), preguntas frecuentes con `FAQPage` y enlaces a las otras landings. Todo verificado contra las decisiones del POS (cupo que no se pasa sin autorización, decisión 255; restaurante abierto al público, 273; cocina en tiempo real, 271; productos sin rotación, 254; Excel, 245; listas de precios, 44).
- **Enlaces:** XASKA POS las enlaza bajo "Para quién es", y van en el sitemap y en `/llms.txt`.
- **Pendiente:** el video de Daniel y testimonios reales (con permiso por escrito) en cada landing.

### Número nuevo con asistente de IA y arreglo del zoom en el celular (2026-11-18)

- **WhatsApp nuevo: +57 324 556 0729.** Lo responde primero un asistente de IA, las 24 horas, que pasa con Daniel cuando hace falta (decisión de Daniel). En el sitio se dice así: "Te responde nuestro asistente al instante, a cualquier hora, y si hace falta te pasa con Daniel" (`contact.assistant`). Se quitaron las frases que ya no son ciertas ("sin respuestas automáticas", "te respondemos nosotros mismos", "te responde Daniel"). El horario de lunes a sábado de 8 a 6 queda como horario de atención de personas.
- **Privacidad y términos:** número nuevo, fecha 2026-11-18, y en las finalidades que los mensajes de WhatsApp los atiende primero un asistente de IA con proveedores tecnológicos. Falta nombrar el proveedor del asistente en "encargados" cuando Daniel lo confirme.
- **Zoom en el celular:** en `/productos/xaska-pos` la página medía 514 px en un celular de 390 px y se podía alejar con zoom. La causa eran textos solo para lectores de pantalla (`.sr-only`, posición absoluta) sin un contenedor posicionado: los "Incluido" de la tabla de planes se escapaban de su caja con desplazamiento y los "cambio $…" de la ventana de cobro quedaban fuera de la pantalla. Se arregló con `relative` en esos contenedores. Además, `.bento`, `.on-deep` y `.on-feature` llevan `min-width: 0` y parten palabras largas (en 320 px, Aska y Servicios se salían 12 a 33 px). Una prueba revisa en cada página que nada sea más ancho que la pantalla, en 360 y en 320 px.

### Secciones ilustradas por tipo de negocio (2026-11-18)

- **Cinco secciones:** `/para/restaurantes`, `/para/tiendas` (tiendas, minimarkets y papelerías), `/para/servicios` (talleres, impresiones, instalaciones, mantenimiento), `/para/droguerias` y `/para/distribuidores`. `/para/papelerias` se unió a tiendas y redirige con 301 (`public/_redirects`). Bocetos elegidos con Daniel (estilo B con los colores separados del A).
- **Color propio por negocio** en `src/styles/segments.css` (rosa, índigo, ámbar, esmeralda, azul cielo), con variantes para el modo oscuro. Fondo de página, chip, botón principal, momentos del día y tarjeta del plan toman el color del negocio; el resto del sitio sigue en índigo XASKA. El ícono de cada negocio es el mismo de XASKA POS (`SegmentGlyph.astro`).
- **Ilustración interactiva** en `src/components/scenes/`: mesas que cambian de estado y cuenta dividida con propina del 10 % (decisiones 272 y 284 del POS), estantería que pasa productos a la caja con fiado dentro del cupo, tablero de pedidos de cotizado a entregado, lotes que salen por fecha de vencimiento (FEFO) con registro de temperatura, y ruta de tiendas con abonos. Todo con datos de ejemplo, JavaScript sin dependencias, sin estilos en línea (CSP), anuncios con `aria-live` y estado inicial visible sin JavaScript. El plano del restaurante usa una consulta de contenedor: con menos de 42rem las mesas pasan a cuadrícula.
- **Contenido** en `src/content/landings/*.yaml`: entrada (lado a lado o a lo ancho), tres momentos del día, plan, preguntas con `FAQPage`. Droguerías aclara que la factura electrónica y el control especial llegan después.
- Pruebas: cada sección lleva a WhatsApp con su mensaje y su plan, y cada ilustración responde al toque.

### Páginas propias de cada servicio y menú "Para tu negocio" (2026-11-18)

- **Cinco páginas:** `/servicios/desarrollo-a-medida` (violeta: piezas que arman un plano y el mensaje de WhatsApp), `/servicios/automatizacion` (verde azulado: el mismo caso "a mano" y "automático"), `/servicios/paginas-web` (fucsia: sitio de ejemplo que cambia de negocio, color y pantalla), `/servicios/consultoria` (azul: cuatro preguntas y una orientación, con las respuestas en el mensaje de WhatsApp) y `/servicios/equipos-y-computadores` (pizarra y lima: qué llega en cada tipo de equipo). Sin precios: cada trabajo se cotiza.
- **Contenido** en el mismo `src/content/services/<servicio>.md` (se sumaron `seo`, `hero`, `whatsapp` y `highlights`); plantilla `src/pages/servicios/[servicio].astro`; ilustraciones en `src/components/services/`; colores en `segments.css` con las mismas variables de los tipos de negocio.
- **Resto del sitio:** menú "Para tu negocio" después de Productos (un `<details>` en escritorio, que funciona sin JavaScript y se cierra con Escape, al tocar fuera o al salir con Tab; lista aparte en el menú del celular); pie de página con columnas "Para tu negocio" y "Servicios"; el inicio enlaza cada servicio a su página y muestra los cinco negocios en la tarjeta de XASKA POS; `/servicios` lleva a cada página con el color del servicio; `/llms.txt` enlaza las páginas.

### Chat de Aska en todas las páginas (2026-11-18)

- **Burbuja "Pregúntale a Aska"** abajo a la derecha (`src/components/AskaChat.astro`, en `BaseLayout`). Habla con el mismo asistente del WhatsApp de XASKA, servido por XASKA POS (`products.aska.chatApi`, decisión 364 del POS): responde de una vez y, si pasa la conversación a una persona, lo que ella responda desde la consola del POS aparece en el chat (se consulta cada 8 s solo con el chat abierto).
- Sin JavaScript no se muestra. La sesión es un UUID aleatorio en `localStorage` (`xaska.aska-chat`); no se piden datos para empezar. Aviso visible: "Aska es una IA y puede equivocarse", enlace a la política de privacidad del POS y a WhatsApp.
- Seguridad: lo que llega del servidor nunca se pinta como HTML (`src/lib/aska-chat.ts` lo parte en texto, negrita (`*así*`) y enlaces https). La CSP abre `connect-src` solo a https://app.xaska.co. Los topes contra el abuso (por IP y por día) están en el POS.
- Atributos `data-aska-*` para no chocar con los de otras secciones (`data-send` ya lo usaba "Desarrollo a medida").
- **Bandera `ASKA_CHAT`** (`src/config/site.ts`, 2026-11-20): la burbuja solo se genera con la bandera en `true`. Está en `false` hasta que la rama `aska-web` del POS esté desplegada en app.xaska.co, para poder publicar el resto del hub sin que el chat quede sin con quién hablar. Sus pruebas se saltan mientras esté apagada. Encendida el 2026-11-20, con el POS ya desplegado (el chat responde y permite el origen https://xaska.co).
- Pendiente: nombrar a Anthropic (Claude) como proveedor del asistente en la política de privacidad, y el tiempo que se guardan las conversaciones cuando Daniel lo decida.

### Política de datos: chat con Aska, encargados y 12 meses (2026-11-20)

- La política de xaska.co suma lo que se recoge por WhatsApp y por el chat con Aska (número o identificador de usuario de WhatsApp, nombre del perfil, mensajes y lo que cuentan del negocio, y el identificador aleatorio del chat en el navegador), que Aska es una IA que puede equivocarse, y los encargados Meta Platforms (WhatsApp Business), Anthropic (Claude) y Contabo (donde XASKA POS guarda las conversaciones). Las conversaciones de WhatsApp y del chat se borran a los 12 meses de su último mensaje (decisión 372 del POS); los mensajes del formulario y del correo siguen hasta dos años. Va en línea con la política 1.4 de XASKA POS (decisión 373).

### Aska pregunta el nombre y pide calificar (2026-11-20)

- Tras probar a Aska con clientes reales (decisión 375 del POS): el saludo del chat ya no pregunta el tipo de negocio sino "¿Con quién tengo el gusto?"; Aska saluda por el nombre y pregunta si ya usa XASKA POS o lo está conociendo (con clientes da soporte, sin ofrecer la prueba gratis).
- Cuando la conversación se cierra (Aska se despide, alguien de XASKA la cierra o pasan 30 minutos sin respuesta), el servidor manda `ratingPending: true` y el chat muestra 5 estrellas (botones de opción, accesibles con teclado) y un comentario opcional; se envían a `POST {chatApi}/{sesión}/rating`. Escribir otro mensaje oculta las estrellas y reabre la conversación.
- Con Aska, el chat abierto consulta cada minuto (antes solo con una persona, cada 8 s) para mostrar el cierre por inactividad.
- Prueba: "pregunta el nombre y, al despedirse, pide calificar con estrellas" en `tests/smoke.spec.ts`.

### Un solo nombre: Aska (2026-11-24)

- Decisión 376 del POS: la IA se llama **Aska** en todas partes. Antes era "ASKA" en este sitio y "XASKA IA" como adicional en XASKA POS. Cambian el menú, la página `/aska` (título, botones, conversación de ejemplo), las preguntas frecuentes, `llms.txt`, el bloque `AskaBand`, la opción "Aska" del formulario (antes "ASKA (XASKA IA)") y el próximo "Aska Te Atiende". La dirección `/aska` no cambia.

### Revisión del 23 de noviembre: burbuja de Aska y precios sin IVA (2026-11-26)

- **Celular:** la burbuja del chat muestra solo la "A" por debajo de 640 px, porque el texto "Pregúntale a Aska" tapaba la caja de demostración del inicio y de XASKA POS. El texto sigue para lectores de pantalla.
- **IVA:** XASKA no es responsable de IVA. Planes de XASKA POS, Aska y las secciones por negocio dicen "Precio final: no se cobra IVA." (`products.pos.taxNote` en `src/config/site.ts`). Reemplaza la regla anterior de no mencionar el IVA, porque la revisión encontró que la gente no sabía si el precio lo incluía.
- Quedan de esa revisión, por decidir: "tablet" (sitio) o "tableta" (app), la dirección para notificaciones (Carrera 10 # 122-39 en el sitio y 122-33 en la app) y acortar el inicio y XASKA POS en el celular.

### Documentación al día (2026-12-01)

- README, roadmap y pendientes revisados contra el código y Search Console. Se quitó lo que ya no aplica (capturas de XASKA POS en `src/assets/pos/`, que ya no usa ninguna página, y `ScreenCard`, sin uso) de las instrucciones; los archivos siguen en el repositorio hasta que se decida borrarlos.

### Plan por sesiones y sesión 0: bases de movimiento, fotos y medición (2026-12-07)

- **Plan:** el sitio se mejora por sesiones (`docs/PLAN-POR-SESIONES.md`), en el orden que aprobó Daniel: bases, inicio, equipos, páginas web y trabajos, XASKA POS, para tu negocio, servicios, Aska, nosotros y contacto, cierre. Meta: que el sitio sea la muestra de lo que XASKA sabe hacer, sin perder velocidad (Lighthouse 100). El prompt de la sesión de equipos está en `docs/PROMPT-EQUIPOS-Y-COMPUTADORES.md`.
- **Movimiento por capas** (`src/styles/global.css`, `src/lib/motion.ts`):
  1. CSS nativo: transición entre páginas con View Transitions (`@view-transition`, el encabezado queda quieto), `.reveal` para aparecer al entrar en pantalla y `.scroll-progress` (barra de avance, `ScrollProgress.astro`, prop `progress` de BaseLayout). Las animaciones ligadas al scroll están en Chrome, Safari y Firefox desde el 2026-10-27; sin soporte, todo se ve normal.
  2. GSAP 3.15.1 (licencia estándar gratuita, con ScrollTrigger y DrawSVG) solo con `loadGsap()`, que lo trae con import dinámico y no lo carga con movimiento reducido. GSAP escribe estilos por CSSOM, que la CSP permite.
  - Las animaciones con `animation-timeline` se escriben con propiedades sueltas: el minificador juntaba el atajo `animation` con la línea de tiempo en una forma que los navegadores rechazan.
  - Alternativa descartada: GSAP para todo. Pesa unos 46 KB comprimido y el sitio hoy carga menos de 5 KB de JavaScript por página.
- **Barra de avance** solo en XASKA POS por ahora (la página más larga); las demás la reciben en su sesión si siguen siendo largas.
- **Fotos reales:** lista en `src/config/photos.ts` (qué debe mostrar cada una y dónde se usa) y archivos en `src/assets/fotos/`. `Photo.astro` las publica en AVIF y WebP con ancho, alto y carga diferida; mientras falte el archivo dibuja un recuadro con la cuadrícula del sitio y lo que va a mostrar, sin `PENDIENTE:` (que detendría el build de producción). `pnpm pendientes` lista las fotos por subir.
- **Presupuesto de JavaScript** (`scripts/check-budget.ts`, `pnpm budget`, dentro de `pnpm verify`): por página, inicial ≤ 30 KB y diferido ≤ 100 KB comprimidos. Hoy: de 2,9 a 4,4 KB iniciales y 0 diferidos.
- "Aska Te Atiende" para negocios sigue en desarrollo (Daniel, 2026-12-07): la página de Aska mantiene "próximamente".

### Sesión 1: inicio "La cuadra conectada" (2026-12-07)

- **Elección:** de 9 bocetos (A–I, en el lienzo de diseño), Daniel eligió el **H**, que une la "cuadra" (G) con el "lienzo de conexiones" (B).
- **Entrada:** una cuadra al atardecer con los 5 tipos de negocio de `/para/` (tienda, restaurante, droguería, distribuidor, taller). Las ventanas se prenden al cargar, cae la noche al bajar (`animation-timeline: view()`) y de cada local baja un cable de luz hasta la caja. Sin GSAP: todo es CSS. El JavaScript inicial del inicio es de 7,0 KB (gzip), dentro del presupuesto de 30 KB.
- **La caja según el negocio:** la tienda usa la caja de prueba del inicio (`LiveRegister`); los demás, las escenas que ya existían en sus páginas. Sin JavaScript los locales son enlaces a `/para/...`; con JavaScript son pestañas (flechas, Inicio y Fin).
- **Texto sin inventar:** "Una caja para cada local de la cuadra" (no "toda la cuadra vende con XASKA", que daría a entender clientes que no hay). Se dice "sigue vendiendo aunque se vaya el internet", no "se fue la luz".
- **Lo que se quitó del inicio:** las pestañas Vende/Fía/Cobra/Controla, el bloque grande de XASKA POS, la banda de Aska, los pilares, la lista de servicios, "Por qué" y "Cómo trabajamos". Su lugar lo toman el mapa "Una caja, y todo lo que se conecta a ella" (XASKA POS al centro; Aska, Equipos, Páginas web y A la medida alrededor), "Lo que hemos hecho", la parte humana, las preguntas y el cierre "¿Prendemos tu local?".
- **Foto de Daniel:** el bloque humano la muestra solo cuando exista `src/assets/fotos/daniel-trabajando.jpg` (`photoExists`); mientras tanto va sin recuadro de placeholder, para no dejar un hueco visible en la portada.
- **Medido (390 px):** de 12.219 a 7.239 px de alto. Lighthouse local (sin gzip): celular 96–97, escritorio 100, accesibilidad 100. El inicio anterior daba 98 con la misma medición: el HTML y el CSS de las escenas suman unos 8 KB comprimidos.
- `ChapterTabs.astro` queda sin uso: se puede reutilizar en la sesión 4 (índice por capítulos de XASKA POS) o borrar en la 9.

### Sesión 3: Páginas web "Escribe tu nombre" y la página Trabajos (2026-12-07)

- **Elección:** de 11 bocetos (J–R), Daniel eligió **N** para Páginas web y **R** para Trabajos.
- **Páginas web** (`src/pages/servicios/paginas-web.astro`, ya no sale de `[servicio].astro`): el visitante escribe el nombre de su negocio, elige el tipo y un color, y ve su página en un celular con su dominio de ejemplo. Todo lo que dice el nombre en la página y el mensaje de WhatsApp para cotizar se actualizan (`YourSite.astro`, `WhatsAppButton live`). No se guarda ni se envía nada: el texto va con `textContent` y solo sale si el visitante manda el mensaje. Reemplaza a `WebPreview.astro` (borrado).
- **Trabajos** (`/trabajos`, casos en `src/content/trabajos/`): el cielo de noche sobre la cuadra del inicio. Cada trabajo es una estrella (enlace a su caso en la misma página) y las líneas muestran qué se conecta con qué; "Tu proyecto" es una estrella punteada que abre WhatsApp. Sin JavaScript el cielo es una lista de enlaces. Las posiciones van en `data-x`/`data-y` y se pasan con CSSOM por la CSP.
- **Casos publicados:** xaska.co, XASKA POS, Aska y Puntos de venta. Un caso de cliente (por ejemplo Farmalider) solo sale con su permiso (`publicado: false` lo deja fuera). Lo medido de xaska.co es real (accesibilidad 100 en Lighthouse, JavaScript inicial bajo 10 KB, más de 300 pruebas): actualizarlo si cambia.
- **Menú:** "Trabajos" entra al menú principal. Entre 1024 y 1280 px no cabía todo: ahí se ocultan "Inicio" y "Nosotros" (siguen en el menú del celular y en el pie de página).
- **Miniaturas:** `WorkShot.astro` dibuja la miniatura de cada trabajo (web, pos, ia, equipos) sin capturas de pantalla; la usan el inicio y Trabajos.
- **Líneas animadas:** las líneas con `vector-effect: non-scaling-stroke` no se pueden "dibujar" con `pathLength` (el trazo se queda a medias). Los cables del inicio aparecen con `clip-path`; las líneas del mapa y de Trabajos, con opacidad.
- **Medido (Lighthouse local, celular):** Páginas web 99 / 100 accesibilidad; Trabajos 99 / 100, sin saltos (el alto del cielo se reserva con `@media (scripting: enabled)`).

### Rediseño premium: P0 (sistema) y P1 (inicio) (2026-12-07)

- **Por qué:** Daniel revisó las sesiones 1 y 3 en `pnpm dev` y no tenían el nivel visual que buscaba. Revisamos reels de agencias (velvetica.studio, clyxemotion_) y armamos una entrada premium animada como prototipo; la aprobó ("está preciosa y se acerca mucho a lo que tenía pensado"). Plan nuevo en `docs/PLAN-POR-SESIONES.md` (v2).
- **Solo modo oscuro** (`flags.LIGHT_THEME = false`): `<html data-theme="dark">` desde el servidor, sin script de tema ni botón. Los tokens oscuros pasan a la noche premium (`#07090f`, superficies `#0f1322`, texto `#f5f7ff`, secundario `#a3abc7`); tabla de contrastes actualizada. Con `true` vuelve el tema claro. axe solo revisa el tema oscuro mientras la bandera esté apagada.
- **Componentes premium** (`src/components/premium/`): `Aura` (brillo índigo que respira, solo transform/opacity), `Device` (computador, tablet y celular con pantalla en `cqw`), `PosDemo` (la pantalla Vender de XASKA POS con el aspecto de app.xaska.co: vende sola y, al tocarla, queda en manos del visitante; recibo por WhatsApp en el celular), `StoryScroll` (palabra gigante y tablet fija), `Negocios` (5 negocios con su pantalla; sin JS son enlaces) y `VideoSlot` (videos de `src/config/videos.ts` en `public/videos/`; sin archivo, recuadro solo en la versión de prueba y nada en producción).
- **Inicio:** "Tu negocio, al día." palabra por palabra, frase que se escribe sola, la caja vendiendo, Vende/Fía/Cobra/Controla, Hecho para tu negocio, "Se fue el internet. La caja sigue." (las ventas se guardan y se envían al volver la conexión, como dice XASKA POS), Aska con su conversación real de ejemplo, "Y cuando necesitas más", la parte humana con el espacio del video "Por qué creé XASKA", preguntas y cierre "Abre mañana con XASKA.".
- **Reemplaza** la cuadra de la sesión 1 (`src/components/home/` se borró: nunca se subió). `LiveRegister.astro` y `ChapterTabs.astro` quedan sin uso (borrar en P8).
- **Capítulos fuera de foco:** se atenúan con color (`#565d7d` el título grande, 3,1:1; `#7c84a3` el texto, 5,4:1), no con opacidad, para cumplir AA.
- **Movimiento reducido: reducir, no quitar (revisión en el PC de Daniel, 2026-12-07).** Su Windows tiene apagados los "efectos de animación", así que veía el inicio quieto. Con `prefers-reduced-motion` se quitan los desplazamientos y escalas (las palabras y la caja solo aparecen con un fundido, el brillo queda quieto), pero los cambios de contenido sí corren: la caja vende sola, la frase se escribe y el aviso "Sin conexión" pasa a "enviadas". Para cumplir WCAG 2.2.2, la demostración tiene botón "Pausar demostración" (también pausa la frase), la frase recorre las opciones una sola vez y el aviso cambia una vez cada vez que se ve la sección.
- **Historia con el scroll:** `overflow: hidden` en las secciones rompía el sticky de la tablet; ahora es `overflow: clip`. En celular el segundo dispositivo (el celular con el recibo) no cabía y tapaba la caja: se oculta y la caja dice "Recibo enviado por WhatsApp".
- **Medido (local, sin gzip):** inicio celular 98, escritorio 100, accesibilidad 100; JavaScript inicial 4,6 KB. Alto en celular ~9.900 px: la historia con el scroll es larga a propósito (cada capítulo ocupa media pantalla).

### Rediseño premium: P2, XASKA POS (2026-12-07)

- **Página nueva** con el lenguaje premium: entrada "XASKA POS" con el lema grande (Controla. resaltado) y la caja vendiendo (`PosDemo`), **índice fijo** bajo el encabezado (Así funciona, Pantallas, Funciones, Planes, Preguntas; marca la sección que se lee), la historia Vende/Fía/Cobra/Controla (los mismos capítulos del inicio), "Lo que resuelve" en filas grandes, las pantallas dibujadas en un **carrusel** con botones y flechas del teclado, funciones, para quién (los 5 negocios), Aska en una franja, cómo empezar, **planes** con el Negocio destacado por borde (sin etiquetas inventadas tipo "el más elegido") y la **tabla completa plegada** en "Compara los planes", preguntas y cierre.
- Estilos premium compartidos movidos a `src/styles/premium.css` (`.pband`, `.pinner`, `.ptitle`, `.plead`, `.pbtn`, `.plink`, `.kicker`, `.grain`, `.ctas`).
- `LiveCheckout.astro` (ventana de cobro) y `AskaBand.astro` quedan sin uso en esta página (AskaBand sigue en /productos); se revisan en P8.
- Alto en celular: de 18.703 a unos 16.500 px. Lo largo son las funciones y la historia; en celular cada capítulo ocupa ahora 38 % de la pantalla.
- Pendiente de la página: mencionar Addi y Sistecrédito y decidir "tablet" o "tableta".

### Rediseño premium: P3, Páginas web y Trabajos (2026-12-07)

- **Páginas web**: se queda la idea "Escribe el nombre de tu negocio" (sesión 3) con el lenguaje premium: entrada con brillo, título enorme y la página del visitante en vivo; pasos con número grande, "Lo que siempre incluye" en filas, "Puede ser…", la prueba (esta misma página, dentro de un computador, enlaza a /trabajos) y un cierre que repite el nombre que escribió el visitante. La ruta (Servicios · Páginas web) usa la píldora `.trail`, ahora compartida en `premium.css`.
- **Trabajos**: arriba sigue el cielo de la cuadra (cada estrella lleva a su caso). Cada caso es ahora una pieza grande: el trabajo dentro de su aparato con **datos de demostración** (xaska.co en un computador, XASKA POS en una tablet con los productos de ejemplo del inicio, Aska en un celular con la conversación de ejemplo de `src/content/aska`, Puntos de venta en una tablet con la lista de instalación), el reto en letra grande, lo que hicimos, lo que se puede medir y con qué se conecta. Los casos alternan lado en escritorio.
- **Movimiento**: la pantalla de cada caso se enciende una vez al llegar (aparecen sus partes en orden; en Aska, "escribiendo…" y luego la respuesta) y el aparato sube con el scroll. Con movimiento reducido las partes solo aparecen (sin desplazarse) y las estrellas se encienden con un fundido.
- `WorkShot.astro` sigue en uso (inicio y la prueba de Páginas web).

### Rediseño premium: P4, Para tu negocio (2026-12-07)

- Las cinco páginas `/para/...` pasan al lenguaje premium: entrada centrada con el aura índigo y un brillo del color del negocio, título enorme, WhatsApp con el color del negocio (cada página conserva su mensaje propio) y "Probar gratis 14 días" como enlace.
- **Las ilustraciones interactivas se quedan** (mesas, estantería, tablero, lotes, ruta), pero con los **colores del modo oscuro de XASKA POS** (tarjetas #121b1f con borde #222e34, panel de cobro índigo) y **dentro de un aparato**: tablet para restaurantes, tiendas y droguerías; computador para servicios y distribuidores. Se quitaron las formas de color de fondo. `Device` tiene ahora `fit` (la pantalla toma el alto de su contenido; en celular el computador se ve sin base). El campo `hero.layout` (side/wide) ya no cambia nada.
- Los tres momentos del día son una **línea de tiempo** con la hora en grande (se dibuja con el scroll; en celular va vertical), "Así empiezas" con números grandes, el precio en grande con lo que incluye en una tarjeta con borde de color, preguntas, un cierre "Míralo con tu negocio." y los otros negocios en filas.
- Espacio para el video de un cliente real ("En un mostrador de verdad.", `clienteUsando` en `src/config/videos.ts`): en la versión de prueba se ve el recuadro; en producción la franja aparece solo cuando el video exista (`src/lib/videos.ts`).

### Rediseño premium: P5, Aska (2026-12-07)

- `/aska` pasa al lenguaje premium con los textos aprobados el 2026-11-09: entrada con el título enorme ("Aska." con degradado índigo a rosado), un brillo rosado de Aska y la **conversación de ejemplo dentro de un celular** con los colores oscuros de XASKA POS (las preguntas para seguir responden; sin JavaScript no se muestran, ahora con `.is-live` porque el sitio ya siempre tiene `data-theme`).
- **Lo que hace Aska se cuenta con el scroll** (`StoryScroll` con `size="md"` y `kicker`): una pantalla de ejemplo por función (pregunta, factura del proveedor con foto, cuaderno, pedido, resumen del día, lista de precios). Las pantallas van en `src/content/aska/index.yaml` (`features.items[].screen`), con datos de demostración.
- Confianza en filas grandes, espacio para el video `askaResponde` (solo en prueba hasta que exista), precio en grande centrado, "Aska Te Atiende" como próximamente (sin maqueta, para no dar a entender que ya existe) y preguntas.

### Títulos que suben palabra por palabra (2026-12-07)

- Pedido de Daniel: los títulos de sección se animan como el titular del inicio. `TitleReveal.astro` (en BaseLayout) parte en palabras los `.ptitle` y los títulos de entrada con `data-words` (XASKA POS, Páginas web, Trabajos, Para tu negocio, Aska) y las hace subir una tras otra cuando el título llega a la pantalla, una sola vez. Un texto con degradado se anima entero. Sin JavaScript no cambia nada; con movimiento reducido las palabras solo aparecen. Estilos en `premium.css` (`.tw-ready`, `.tw`).

### Rediseño premium: P6, Servicios (2026-12-07)

- **Servicios** (`/servicios`): entrada "Lo que no viene en una caja, lo construimos contigo." (frase del texto aprobado) con los cinco servicios en píldoras. Cada servicio es una pieza grande como en Trabajos: su **pantalla de ejemplo dentro de un aparato** (`ServiceScreen.astro`: el plano del programa, el flujo automático cuya línea se llena, una página de panadería en un celular, la pregunta del diagnóstico con su resultado y el kit del punto de venta), que **se enciende al llegar** y sube con el scroll. Se conservan las anclas (`#desarrollo-a-medida`, …, `#como-trabajamos`). El detalle largo de cada servicio queda en su página.
- **Páginas de cada servicio**: entrada centrada con brillo del color del servicio, título que sube por palabras, la ilustración interactiva que sube al cargar, "Lo que recibes." en filas grandes, "Para quién es." con los ejemplos numerados, cómo trabajamos con números grandes, cierre y otros servicios en filas. El constructor de desarrollo a medida y el flujo de automatización pasan a los colores oscuros (piezas oscuras con borde de color, mensaje como burbuja de WhatsApp, tablero "a mano" oscuro).
- **Equipos y computadores** solo cambia de forma: el contenido sigue igual hasta las 9 decisiones y las fotos de producto.

### Animación de muestra en los espacios de video (2026-12-07)

- Daniel quiere publicar ya y subir los videos después. Mientras un video no exista, su espacio muestra una **animación de muestra** (`VideoSample.astro`) hecha con piezas del sitio y datos de demostración: la marca con Vende/Fía/Cobra/Controla (video de Daniel), una venta en la caja (cliente usando XASKA POS) y una respuesta de Aska. Corre una vez (menos de 5 segundos) al llegar, queda en su último cuadro y tiene "Ver de nuevo"; el pie dice lo que se ve, no el título del video que vendrá.
- El texto de al lado cambia según exista o no el video (`videoExists` en `src/lib/videos.ts`): en Para tu negocio dice "Así se vende con XASKA POS." hasta que haya grabación de un cliente; antes decía "En un mostrador de verdad", que solo vale con el video real.
- En la versión de prueba sale debajo "Video pendiente · …" con el archivo esperado; en producción no. La lista para grabar está en `docs/VIDEOS.md`.

### Rediseño premium: P7, Nosotros, Contacto y páginas sencillas (2026-12-08)

- **Nosotros**: entrada con la foto de Daniel en un anillo con el degradado índigo, "Quiénes somos." con el espacio del video "Por qué creé XASKA" (animación de muestra mientras no exista), misión y visión en letra grande, valores en filas, quién está detrás y cierre "¿Trabajamos juntos?".
- **Contacto**: "Hablemos de tu negocio." con los tres canales en tarjetas (WhatsApp en grande con borde de color, correo, ciudad y horario) y el formulario con Turnstile al lado de una nota para quien prefiere WhatsApp.
- **Productos**: entrada "Software propio, hecho en Colombia.", XASKA POS como pieza grande con su pantalla de inicio y Aska con su precio.
- **PageHeader** pasó al lenguaje premium sin cambiar sus opciones, así que 404, mensaje enviado o no enviado y las líneas de equipos quedaron con el mismo estilo (la palabra gigante, como "404", va en contorno tenue). Las páginas legales también.

### P8: cierre y limpieza (2026-12-08)

- Se borraron los componentes que ya no usa ninguna página (`LiveRegister`, `LiveCheckout`, `ChapterTabs`, `ScreenCard`, `AskaBand`, `Section`, `Steps`, `Card`), sus estilos (`.on-feature`, `.on-deep`, `.giant-word`, `.bento-link`, `.icon-tile`, `.seg-blob`, `.seg-moment`, `.seg-panel`) y las capturas viejas de `src/assets/pos/` (1,3 MB). Quedan en el historial de git.
- **Imágenes para redes nuevas** en el lenguaje premium (`pnpm og:image`): la general ("Tu negocio, al día.") y una propia de Aska ("Pregúntale a Aska."), que BaseLayout recibe con `og`.
- Revisión de seguridad antes de pasar a `main`: todos los enlaces externos con `rel="noopener"`, sin secretos en el repositorio, JSON-LD escapado, `set:html` solo con íconos propios, cabeceras (`frame-ancestors`, HSTS, nosniff, permisos) y CSP con hashes intactas.
- **Decisiones de Daniel (2026-12-08):** se queda el texto en primera persona del inicio ("Soy Daniel…"); se dice **"tablet"**; la dirección para notificaciones es **Carrera 10 # 122-39** (la app ya la usa desde la decisión 376 del POS); en Droguerías se quitó "La factura electrónica y el control especial llegan después" (la pregunta frecuente sigue diciendo que todavía no hay factura electrónica, sin prometer fecha); XASKA POS menciona Addi y Sistecrédito entre los medios de pago (decisión 366 del POS).

## Tabla de contrastes (WCAG 2.2 AA)

Texto normal ≥ 4,5:1. Texto grande y componentes de interfaz ≥ 3:1.

| Tema      | Uso                          | Colores                   | Contraste | Mínimo | Resultado |
| --------- | ---------------------------- | ------------------------- | --------- | ------ | --------- |
| Claro     | Texto                        | `#111827` sobre `#f3f5f7` | 16.23:1   | 4.5:1  | Cumple    |
| Claro     | Texto en tarjeta             | `#111827` sobre `#ffffff` | 17.74:1   | 4.5:1  | Cumple    |
| Claro     | Texto secundario             | `#4b5563` sobre `#f3f5f7` | 6.91:1    | 4.5:1  | Cumple    |
| Claro     | Texto secundario en tarjeta  | `#4b5563` sobre `#ffffff` | 7.56:1    | 4.5:1  | Cumple    |
| Claro     | Texto secundario en recuadro | `#4b5563` sobre `#eef1f4` | 6.67:1    | 4.5:1  | Cumple    |
| Claro     | Enlace / acento              | `#4f46e5` sobre `#f3f5f7` | 5.75:1    | 4.5:1  | Cumple    |
| Claro     | Enlace / acento en tarjeta   | `#4f46e5` sobre `#ffffff` | 6.29:1    | 4.5:1  | Cumple    |
| Claro     | Etiqueta (chip) y número     | `#4f46e5` sobre `#e0e7ff` | 5.10:1    | 4.5:1  | Cumple    |
| Claro     | Texto de botón               | `#ffffff` sobre `#4f46e5` | 6.29:1    | 4.5:1  | Cumple    |
| Claro     | Texto de botón (hover)       | `#ffffff` sobre `#443ec3` | 7.71:1    | 4.5:1  | Cumple    |
| Claro     | Borde de control             | `#6b7280` sobre `#ffffff` | 4.83:1    | 3:1    | Cumple    |
| Claro     | Error de formulario          | `#b91c1c` sobre `#ffffff` | 6.47:1    | 4.5:1  | Cumple    |
| Oscuro    | Texto                        | `#f5f7ff` sobre `#07090f` | 18.61:1   | 4.5:1  | Cumple    |
| Oscuro    | Texto en tarjeta             | `#f5f7ff` sobre `#0f1322` | 17.27:1   | 4.5:1  | Cumple    |
| Oscuro    | Texto secundario             | `#a3abc7` sobre `#07090f` | 8.73:1    | 4.5:1  | Cumple    |
| Oscuro    | Texto secundario en tarjeta  | `#a3abc7` sobre `#0f1322` | 8.10:1    | 4.5:1  | Cumple    |
| Oscuro    | Texto secundario en recuadro | `#a3abc7` sobre `#0b0e1a` | 8.43:1    | 4.5:1  | Cumple    |
| Oscuro    | Enlace / acento              | `#818cf8` sobre `#07090f` | 6.67:1    | 4.5:1  | Cumple    |
| Oscuro    | Enlace / acento en tarjeta   | `#818cf8` sobre `#0f1322` | 6.19:1    | 4.5:1  | Cumple    |
| Oscuro    | Etiqueta (chip) y número     | `#818cf8` sobre `#1e2550` | 4.90:1    | 4.5:1  | Cumple    |
| Oscuro    | Texto de botón               | `#111827` sobre `#818cf8` | 5.95:1    | 4.5:1  | Cumple    |
| Oscuro    | Texto de botón (hover)       | `#111827` sobre `#9aa3f9` | 7.59:1    | 4.5:1  | Cumple    |
| Oscuro    | Borde de control             | `#6e7696` sobre `#0f1322` | 4.13:1    | 3:1    | Cumple    |
| Oscuro    | Error de formulario          | `#fca5a5` sobre `#0f1322` | 9.74:1    | 4.5:1  | Cumple    |
| Destacada | Texto (extremo más oscuro)   | `#1e1b4b` sobre `#7c83f7` | 4.91:1    | 4.5:1  | Cumple    |
| Destacada | Texto (extremo más claro)    | `#1e1b4b` sobre `#a5b4fc` | 8.02:1    | 4.5:1  | Cumple    |
| Destacada | Texto de botón               | `#ffffff` sobre `#1e1b4b` | 15.99:1   | 4.5:1  | Cumple    |
| Profunda  | Texto (extremo más claro)    | `#ffffff` sobre `#3730a3` | 9.93:1    | 4.5:1  | Cumple    |
| Profunda  | Texto secundario             | `#c7d2fe` sobre `#3730a3` | 6.66:1    | 4.5:1  | Cumple    |
| Profunda  | Acento                       | `#a5b4fc` sobre `#3730a3` | 4.98:1    | 4.5:1  | Cumple    |
| Profunda  | Texto de botón               | `#1e1b4b` sobre `#a5b4fc` | 8.02:1    | 4.5:1  | Cumple    |
| Profunda  | Borde de control             | `#9aa3f0` sobre `#3730a3` | 4.20:1    | 3:1    | Cumple    |

Comprobación: el Índigo `#4f46e5` sobre fondo oscuro no cumple (2,8:1 sobre Noche); por eso en tema oscuro el acento es el Índigo claro.
Los bordes `--c-line` (`#e2e6eb` / `#222e34`) son solo decorativos (contorno de tarjetas); los controles usan `--c-line-strong`.
