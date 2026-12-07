# HUB de XASKA — roadmap y prompt de traspaso

Actualizado: 2026-12-07. **El sitio está publicado en https://xaska.co desde el 2026-11-02.**

Este documento sirve para seguir el proyecto desde otra conversación o cuenta de Claude. Tiene dos partes:

1. **Roadmap:** en qué va el proyecto y qué falta.
2. **Prompt de traspaso:** el texto que pegas en la conversación nueva, después de adjuntar los archivos.

---

## Parte 1 — Roadmap

### Estado por etapas

| Etapa                                | Qué incluye                                                                                                                                                                                                    | Estado                                                                                                                                                                                         |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 — Esqueleto y marca                | Astro + Tailwind, tokens de color y tipografía, Header/Footer, logo con tema claro/oscuro sin parpadeo, CSP, CI, pruebas                                                                                       | ✅ Cerrada                                                                                                                                                                                     |
| 1 — Páginas y contenido              | Inicio, Nosotros, Servicios, Productos, XASKA POS, Contacto, 404; textos en `src/content/`; `check:pendientes`                                                                                                 | ✅ Cerrada el 2026-10-31                                                                                                                                                                       |
| 2 — Contacto y legal                 | Formulario con Turnstile + Resend (Worker), campo trampa, límite por IP, `/legal/privacidad` y `/legal/terminos`                                                                                               | ✅ Cerrada el 2026-10-31; formulario probado en producción el 2026-11-06                                                                                                                       |
| 3 — SEO, rendimiento y accesibilidad | Metadatos, JSON-LD, imagen Open Graph, sitemap, analítica sin cookies, Lighthouse ≥ 95, revisión con teclado                                                                                                   | ✅ Cerrada el 2026-10-31                                                                                                                                                                       |
| 4 — Publicación                      | GitHub, Cloudflare, DNS a Cloudflare, dominio `xaska.co`, `www` → 301, Search Console                                                                                                                          | ✅ Publicado el 2026-11-02. Quedan DNSSEC (guía, D5) y apagar `workers.dev` (guía, F)                                                                                                          |
| Rediseño bento                       | Todo el sitio con el estilo de XASKA POS                                                                                                                                                                       | ✅ 2026-11-04                                                                                                                                                                                  |
| Planes por nivel                     | Emprende, Negocio y Empresa, tabla para comparar, módulo de droguerías                                                                                                                                         | ✅ 2026-11-05                                                                                                                                                                                  |
| Aska (IA de XASKA POS)               | Página `/aska`, bloque en Inicio, Productos y XASKA POS, registro abierto (`POS_LAUNCHED: true`)                                                                                                               | ✅ Publicada. Un solo nombre, "Aska", desde el 2026-11-24 (antes "ASKA" y "XASKA IA")                                                                                                          |
| Portada viva, "Mostrador vivo"       | Caja de XASKA POS que funciona en la portada, pestañas, pantallas del POS dibujadas en código, movimiento orgánico                                                                                             | ✅ 2026-11-14                                                                                                                                                                                  |
| Búsqueda                             | Títulos largos, negocio local, `FAQPage`, `llms.txt`, redes en `sameAs`, nombre alterno de XASKA                                                                                                               | ✅ 2026-11-15 y 2026-11-20                                                                                                                                                                     |
| Secciones por negocio y servicios    | 5 secciones `/para/...` y 5 páginas `/servicios/...`, ilustradas e interactivas, con color propio; menú "Para tu negocio"                                                                                      | ✅ 2026-11-18                                                                                                                                                                                  |
| Chat de Aska                         | Burbuja "Pregúntale a Aska" (bandera `ASKA_CHAT`), pide el nombre y calificar con estrellas; política de datos con los encargados                                                                              | ✅ Encendido el 2026-11-20; nombre y estrellas el 2026-11-24                                                                                                                                   |
| Revisión del 23 de noviembre         | En el celular la burbuja de Aska es solo la "A"; los precios dicen "Precio final: no se cobra IVA"                                                                                                             | 🔨 Commit 402cf92 en la rama local `revision-23nov` de Daniel, sin subir a GitHub (2026-12-01)                                                                                                 |
| Plan por sesiones (0 a 9)            | Mejorar todo el sitio para que sea la muestra de XASKA: bases, inicio, equipos, páginas web y trabajos, XASKA POS, para tu negocio, servicios, Aska, nosotros y contacto, cierre (`docs/PLAN-POR-SESIONES.md`) | 🔨 Sesiones 0 (bases), 1 (inicio "La cuadra conectada") y 3 (Páginas web "Escribe tu nombre" y /trabajos) hechas el 2026-12-07. La 2 (equipos) espera las 9 decisiones; sigue la 4 (XASKA POS) |
| Después                              | Blog, casos de éxito, estado del servicio, documentación, empleo, portal de clientes, inglés                                                                                                                   | ⏳                                                                                                                                                                                             |

El detalle y los motivos de cada etapa están en `docs/DECISIONES.md`; cómo se montó la publicación, en `docs/GUIA-PUBLICACION.md`.

### Cómo está publicado

- **Repositorio:** `Xaska312/xaska-hub`. Se trabaja en `desarrollo`; lo listo pasa a `main` (producción) con un pull request, con la CI en verde.
- **Cloudflare Workers (`xaska-hub`):** `main` sirve `xaska.co`; `desarrollo` se construye como versión de prueba (franja y `noindex`).
- **Variables de build (públicas):** `PUBLIC_TURNSTILE_SITE_KEY` y `PUBLIC_CF_ANALYTICS_TOKEN`. **Secretos del Worker:** `TURNSTILE_SECRET_KEY` y `RESEND_API_KEY`.
- **DNS en Cloudflare** (Spaceship sigue de registrador). `app` y todo el correo (Spacemail y Resend) en "DNS only". `www` → 301 a `xaska.co`. HSTS lo manda el sitio, sin `includeSubDomains`.
- **Chat de Aska:** la burbuja llama a `https://app.xaska.co/api/v1/public/aska/chat`, que el POS permite solo desde `xaska.co` y `www.xaska.co` (CORS). La CSP del sitio abre `connect-src` a `app.xaska.co`.

### Search Console (propiedad de dominio `xaska.co`, revisada el 2026-11-26)

- 24 páginas indexadas. Las 3 sin indexar son esperadas: `http://xaska.co/` (redirige a https), `app.xaska.co/recuperar-clave` (bloqueada a propósito por el POS) y `app.xaska.co/manual` (rastreada sin indexar; el POS ya la entrega en HTML con título y descripción).
- Sitemap `https://xaska.co/sitemap-index.xml` leído el 2026-11-20 con sus 19 páginas.
- Del 1 al 24 de noviembre: 18 clics, 53 impresiones, CTR 34 %, posición media 4,2; casi todo por la búsqueda "xaska". Las páginas `/para/` y `/servicios/` todavía sin impresiones.
- Enlaces externos: 8, desde Facebook y LinkedIn a la portada.

### Lo que falta

- [ ] Sesiones 1 a 9 del plan (`docs/PLAN-POR-SESIONES.md`). La 2 necesita las 9 decisiones de `docs/PROMPT-EQUIPOS-Y-COMPUTADORES.md`.
- [ ] Fotos reales: la lista y lo que debe mostrar cada una está en `src/config/photos.ts` (y en `docs/PENDIENTES.md`).
- [ ] Subir la rama `revision-23nov` (burbuja de Aska en el celular y precios sin IVA) y pasarla a `main`.
- [ ] Search Console: enviar `https://app.xaska.co/sitemap.xml` y volver a pedir la indexación de `app.xaska.co/manual`.
- [ ] Decidir "tablet" o "tableta" (el sitio dice "tablet", la app "tableta").
- [ ] Confirmar la dirección para notificaciones: el sitio dice Carrera 10 # 122-39 y la app 122-33.
- [ ] Opcional: acortar el inicio y XASKA POS en el celular (revisión del 23 de noviembre).
- [ ] Mencionar Addi y Sistecrédito (decisión 366 del POS) en la página de XASKA POS.
- [ ] Imágenes para redes nuevas (la general y la de Aska); la actual es de antes del rediseño.
- [ ] Decidir si se borran las capturas viejas de `src/assets/pos/` y `ScreenCard.astro`, que ya no usa ninguna página.
- [ ] Videos de Daniel y testimonios reales de clientes, cuando estén listos.
- [ ] Confirmar DNSSEC con Cloudflare (guía, D5) y que se apagó `workers.dev` (guía, F).
- [ ] **Factura electrónica:** cuando salga en XASKA POS, completar `eInvoicing` en `src/content/pos/index.yaml` y poner `E_INVOICING: true`.
- [ ] Nombre definitivo de la línea de hardware y si se incluye (hoy oculta).

---

## Parte 2 — Prompt de traspaso

### Antes de pegarlo

1. En la cuenta nueva, abre una conversación (mejor dentro de un Proyecto, para que el contexto quede guardado).
2. Adjunta:
   - **El proyecto comprimido**: un .zip de `C:\Users\danii\Documents\GitHub\Xaska-HUB` **sin** `node_modules`, `dist`, `.astro`, `.wrangler` ni `.dev.vars`. Si usas la app de escritorio con la carpeta conectada, basta con conectar la carpeta.
   - **`PROMPT-MAESTRO-HUB.md`** (el prompt original v3). Si no lo tienes a mano, este documento resume lo esencial.
   - **`xaska-logo.zip`** solo si no va dentro del proyecto (ya está copiado en `public/brand/`).
3. Pega el texto de abajo. Usa siempre esta versión: los textos de traspaso anteriores (con Básico/Pro, IBM Plex Sans o "1 mes" de prueba) ya no sirven.

### Texto para pegar

```text
Hola. Vamos a continuar el sitio corporativo de mi empresa, XASKA (xaska.co). Las fases 0 a 4 están cerradas: el sitio está publicado en https://xaska.co desde el 2026-11-02. Después vinieron el estilo bento y "Mostrador vivo" de XASKA POS, las secciones por tipo de negocio (/para/...), las páginas de cada servicio (/servicios/...) y el chat de Aska. Te adjunto el proyecto completo (o tienes la carpeta conectada) y el prompt maestro original (PROMPT-MAESTRO-HUB.md). Antes de escribir código, lee estos archivos del proyecto en este orden:

1. docs/ROADMAP-Y-TRASPASO.md (estado y lo que falta)
2. docs/DECISIONES.md (decisiones técnicas y de diseño ya tomadas; respétalas)
3. docs/PENDIENTES.md y README.md
4. src/config/site.ts, src/content.config.ts, astro.config.mjs, wrangler.jsonc

Contexto mío:
- Soy Daniel Mejía, de Ibagué (Colombia). Trabajo en Windows con PowerShell. XASKA está en proceso de formalización: hoy opero como persona natural. Nunca escribas "S.A.S.", NIT ni razón social.
- Nuestro producto es XASKA POS (https://app.xaska.co), un sistema de punto de venta en la web, en producción en un servidor de Contabo. Este proyecto NO toca app.xaska.co (ni su código, ni su DNS, ni sus cabeceras). El código del POS está en el repositorio privado `Xaska312/sistema-facturacion-pos` (copia local en `C:\Users\danii\Documents\GitHub\Pos-Hibrid-Dan`; pídeme acceso a esa carpeta). Su README y su `docs/DECISIONES.md` son la fuente de funciones, planes y precios: no inventes.
- El dominio está registrado en Spaceship y su DNS está en Cloudflare. `app` y los registros del correo (soporte@xaska.co en Spacemail, envios.xaska.co en Resend) van en "DNS only"; no los toques.
- Respondes en español de Colombia, claro y práctico. Tuteo.
- WhatsApp de XASKA: +57 324 556 0729. Lo atiende primero Aska (la IA, a cualquier hora) y pasa conmigo cuando hace falta.
- Otra conversación de Claude trabaja XASKA POS y también ha tocado este repositorio (el chat de Aska). Antes de cambiar archivos, mira git status y origin/desarrollo para no pisar lo que dejó.

Cómo está hecho el sitio (no lo cambies sin preguntarme):
- Astro 7.4.2 (salida estática) + Tailwind 4.3.3 + TypeScript 6.0.3 estricto, pnpm 12.15.0, Node 24.22.1 (.nvmrc). Versiones exactas, sin ^ ni ~; el lockfile se versiona. Antes de agregar una dependencia, verifica su versión estable actual y su configuración vigente en la documentación oficial.
- Hosting: Cloudflare Workers con assets estáticos. worker/index.ts solo atiende /api/contacto (run_worker_first ["/api/*"]). Redirecciones en public/_redirects. Se trabaja en la rama desarrollo (versión de prueba en Cloudflare) y se publica pasando los cambios a main.
- Textos en src/content/ (colecciones con esquema). Marcadores: "PENDIENTE:" = dato que debo aportar; "[BORRADOR]" = texto tuyo que debo aprobar. `pnpm pendientes` los lista; en producción (rama main o XASKA_ENV=production) el build falla si queda alguno; en prueba se ve la franja "Versión de prueba" y todas las páginas llevan noindex.
- CSP generada por Astro (security.csp) con hashes, sin unsafe-inline en scripts. Solo /contacto permite challenges.cloudflare.com (Astro.csp, volviendo a incluir 'self'). frame-ancestors y el resto de cabeceras van en public/_headers. HSTS sin includeSubDomains ni preload.
- Banderas en site.ts: POS_LAUNCHED=true (el botón principal es "Probar gratis 14 días" hacia el registro del POS, abierto sin código desde la decisión 303 del POS), SHOW_HARDWARE=false (no se genera /hardware), ANALYTICS=true (Cloudflare Web Analytics), E_INVOICING=false (la página dice que todavía no emite factura electrónica) y ASKA_CHAT=true (burbuja "Pregúntale a Aska", que habla con app.xaska.co/api/v1/public/aska/chat).
- Marca: Noche #111827, Índigo #4F46E5 (sobre claro), Índigo claro #818CF8 (sobre oscuro). Logo oficial en public/brand/ sin modificar; no se redibuja ni se reescribe con texto. Plus Jakarta Sans variable (400–800) autoalojada, la misma letra de XASKA POS; títulos en 800, subtítulos 700, botones 600, texto 400. El motivo gráfico es el rombo, con moderación. Estilo bento y "Mostrador vivo", el de XASKA POS: tarjetas redondeadas, tarjeta destacada en degradado índigo, paneles en índigo profundo, pantallas del POS dibujadas en código (PosScreen, LiveRegister) y movimiento orgánico (.press, .pop). Cada tipo de negocio y cada servicio tiene su color en src/styles/segments.css y su ilustración interactiva en src/components/scenes/ y src/components/services/. Sin estilos en línea (CSP). Contraste WCAG 2.2 AA (tabla en DECISIONES.md).
- Contenido aprobado: misión = opción 2, visión = opción 1. Planes Emprende $34.900/mes, Negocio $69.900/mes y Empresa $129.900/mes (el año vale 10 meses; detalle en DECISIONES.md, "Planes por nivel"); prueba gratis de 14 días sin tarjeta; Aska (la IA de XASKA POS; un solo nombre, "Aska", desde la decisión 376 del POS) vale $39.900/mes con cualquier plan y tiene su página en /aska. No soy responsable de IVA: los precios dicen "Precio final: no se cobra IVA." (products.pos.taxNote). No uses la palabra "facturación" para describir el producto, y no digas ni insinúes que emite factura electrónica DIAN.
- Prohibido inventar clientes, testimonios, cifras, calificaciones, equipo o años de experiencia.

Cómo trabajamos:
- Por fases. No pases a la siguiente sin que yo apruebe la actual.
- Los diseños nuevos me los muestras primero como opciones y los escogemos juntos.
- Dejas los cambios sin commit en mi carpeta; yo hago el commit y el push. Al entregar, dame el texto del commit y los comandos para subirlo (git add, git commit, git push y el PR de desarrollo a main en la web de GitHub).
- Para ver XASKA POS puedes usar el navegador integrado, solo mirando: es mi cuenta real, no cambies nada. Para capturas públicas usa solo datos de ejemplo.
- Todo debe pasar `pnpm verify` (formato, lint, astro check + tipos del Worker, build y pruebas Playwright) antes de entregarme algo.
- Si algo es ambiguo, pregúntame. Si asumes algo, déjalo escrito en docs/DECISIONES.md (fecha, decisión, motivo, alternativa descartada).
- Lo que solo yo puedo hacer (cuentas, DNS, claves, conectar el repo) no lo simules: dame los pasos exactos y espera mi confirmación. Nunca me pidas pegar claves secretas en el chat.
- Al terminar cada fase: actualiza docs/ROADMAP-Y-TRASPASO.md, docs/DECISIONES.md, docs/PENDIENTES.md (con `pnpm pendientes`) y el README, y dime cómo probarlo en mi PC.

Primera tarea: confirma en pocas líneas que entendiste el estado, dime si ves algo inconsistente en el proyecto y espera lo que te pida.
```

---

## Notas técnicas para quien continúe

- **Comandos:**
  - `pnpm dev` muestra las páginas, pero sin el Worker.
  - `pnpm preview` hace el build y lo sirve con Wrangler en http://localhost:8787, igual que en Cloudflare. El formulario solo funciona aquí.
  - `pnpm verify` corre todo lo de la CI menos Lighthouse, incluido el presupuesto de JavaScript por página (`pnpm budget`).
  - `pnpm lighthouse` mide el build con Lighthouse (perfil móvil, meta ≥ 95; hoy da 100 en todas las páginas). La CI lo corre después de las pruebas.
  - `pnpm test:install` descarga el navegador de Playwright (una sola vez).
- **Pruebas:**
  - Playwright levanta Wrangler con la clave secreta de prueba de Turnstile y `MAIL_TRANSPORT=log`. El script de Turnstile se reemplaza por uno de prueba (`tests/helpers.ts`).
  - `tests/seo.spec.ts` revisa metadatos, JSON-LD, sitemap y analítica; `tests/a11y.spec.ts` pasa axe en todas las páginas, en tema claro y oscuro.
  - Cada prueba de la API usa su propia `CF-Connecting-IP`, para no chocar con el límite de 5 envíos por minuto.
- **Tipos del Worker:** `worker/tsconfig.json` (aparte del de Astro). Si cambias `wrangler.jsonc`, ejecuta `pnpm types:worker`.
- **Validación del formulario:** `src/lib/contact.ts`, compartida por el navegador y el Worker.
- **CSP:** Astro inserta los scripts pequeños en línea y calcula su hash. Si una página agrega un origen con `Astro.csp.insertScriptResource`, hay que volver a incluir `'self'`.
- **Fuentes:** Plus Jakarta Sans variable, con el proveedor `local` de la API de fuentes de Astro (`astro.config.mjs`). El archivo está en `src/assets/fonts/plus-jakarta-sans/` y es el mismo que usa XASKA POS.
- **Ilustraciones interactivas** (`src/components/scenes/`, `src/components/services/`): JavaScript sin dependencias, estado inicial visible sin JavaScript y anuncios con `aria-live`. Lo que se crea con JavaScript no lleva la clase de Astro: sus estilos van con `:global(...)` dentro del componente.
- **pnpm 12** bloquea los scripts de instalación: `pnpm-workspace.yaml` permite `esbuild` y `workerd` (`allowBuilds`).
