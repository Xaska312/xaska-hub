# Pendientes

Lo que falta aportar o decidir. La sección "Marcadores en el código" se regenera con `pnpm pendientes`.

## Ahora (revisado el 2026-12-01)

- [ ] **Subir la rama `revision-23nov`** (commit 402cf92: burbuja de Aska solo con la "A" en el celular y "Precio final: no se cobra IVA") y pasarla a `main`. Hoy solo está en tu PC.
- [ ] **Search Console → Sitemaps:** enviar `https://app.xaska.co/sitemap.xml` (con la dirección completa, porque la propiedad es de dominio).
- [ ] **Search Console → Inspección de URL:** `https://app.xaska.co/manual` → "Probar URL publicada" → "Solicitar indexación".
- [ ] **Decidir "tablet" o "tableta"** para que el sitio y la app digan lo mismo.
- [ ] **Confirmar la dirección para notificaciones:** el sitio y la política dicen Carrera 10 # 122-39; la app dice 122-33.
- [ ] Acortar la página de XASKA POS en el celular (mide unos 18.700 px; sesión 4). El inicio ya bajó a unos 7.200 px (sesión 1).
- [ ] Videos de `src/config/videos.ts` (empezar por "Por qué creé XASKA" para el inicio) y fotos de `src/config/photos.ts`. Grabar pantallas solo con un negocio de demostración en XASKA POS.
- [ ] Mencionar Addi y Sistecrédito (decisión 366 del POS) en la página de XASKA POS.
- [ ] Imágenes para redes nuevas (la general y la de Aska).
- [ ] Decidir si se borran las capturas viejas de `src/assets/pos/` y `ScreenCard.astro` (ya no las usa ninguna página).
- [ ] Videos de Daniel y testimonios reales de clientes, cuando estén listos.
- [ ] Permiso de Farmalider (y de cada cliente) para publicar su caso en /trabajos, con capturas sin datos privados.
- [ ] Precios "desde" de las páginas web, si se quieren mostrar.

## Que XASKA aparezca en los buscadores

Lo del código ya está hecho (títulos, negocio local, preguntas frecuentes, `llms.txt`, redes en `sameAs` y nombre alterno de XASKA). Al 2026-11-26 hay 24 páginas indexadas en Google y "xaska" lleva al sitio en el primer resultado.

- [x] **Perfil de empresa en Google** (2026-11-15).
- [x] **Redes:** Instagram, Facebook y LinkedIn en `socialProfiles` (pie de página y `sameAs`).
- [x] **Bing Webmaster Tools** (importado desde Search Console, 2026-11).
- [x] **Sitemap de xaska.co** reenviado el 2026-11-20 (19 páginas).
- [x] **Indexación pedida** de las páginas nuevas (`/para/...`, `/servicios/...`, `/productos`, `/nosotros`).
- [ ] **Cloudflare → Caching → Configuration → Crawler Hints: activado** (avisa a Bing y otros buscadores cuando cambia algo).
- [ ] Pasarle a Claude el enlace del perfil de Google ("Compartir perfil") y la dirección definitiva de la página de Facebook (`facebook.com/<usuario>`) para `socialProfiles`.
- [ ] **Enlaces desde lo que ya tienes:** `app.xaska.co` (pie de página y correos) y tu LinkedIn personal enlazando a `https://xaska.co`. Hoy hay 8 enlaces externos, todos de Facebook y LinkedIn.
- [ ] **Directorios de empresas** de Colombia y del Tolima, con el mismo nombre, teléfono y sitio.
- [ ] Compartir en las publicaciones los enlaces de las secciones (`/para/...`) y servicios (`/servicios/...`), que todavía no tienen impresiones.

## Aska

- [x] Textos aprobados, página `/aska` y registro abierto (2026-11-09).
- [x] Chat "Pregúntale a Aska" encendido (`ASKA_CHAT: true`, 2026-11-20), con nombre y calificación (2026-11-24).
- [x] Política de datos del sitio con Meta, Anthropic y Contabo como encargados, y las conversaciones se borran a los 12 meses (2026-11-20).
- [x] Un solo nombre, "Aska" (2026-11-24).

## Datos de la empresa y publicación

- [x] Horario de atención (lunes a sábado, 8:00 a. m. a 6:00 p. m.) y WhatsApp +57 324 556 0729 atendido primero por Aska.
- [x] Planes Emprende ($34.900), Negocio ($69.900) y Empresa ($129.900), según el POS.
- [x] Respuesta sobre DIAN en las preguntas frecuentes ("Todavía no").
- [x] Bio y foto de Daniel Mejía; misión (opción 2) y visión (opción 1).
- [x] Datos del responsable del tratamiento de datos y revisión del abogado.
- [x] Cuentas de Cloudflare (Turnstile), Resend y GitHub; DNS en Cloudflare; publicado en `xaska.co` con Search Console (2026-11-02); formulario probado en producción (2026-11-06).
- [ ] Activar DNSSEC con Cloudflare (`docs/GUIA-PUBLICACION.md`, D5).
- [ ] Apagar la dirección `workers.dev` (`docs/GUIA-PUBLICACION.md`, F, paso 7).
- [ ] Nombre definitivo de la línea de hardware y si se incluye (hoy "Xaska Tech", oculta).
- [ ] Factura electrónica en XASKA POS: cuando salga, completar `eInvoicing` en `src/content/pos/index.yaml` y poner `E_INVOICING: true`.

## Marcadores en el código

<!-- inicio:automatico -->

_Generado con `pnpm pendientes`. 0 datos pendientes y 0 borradores por aprobar._

| Tipo | Archivo | Línea | Texto |
| ---- | ------- | ----- | ----- |

**Fotos por subir** (7; no detienen el build, la lista está en `src/config/photos.ts`):

- `src/assets/fotos/punto-restaurante.jpg`: Punto de venta instalado en un restaurante: computador, monitor, impresora y cajón sobre el mostrador, con XASKA POS en Mesas. (Equipos y computadores, Para restaurantes)
- `src/assets/fotos/punto-tienda.jpg`: Punto de venta en una tienda o supermercado, con el lector de código de barras en uso. (Equipos y computadores, Para tiendas)
- `src/assets/fotos/kit-equipos.jpg`: Todos los equipos del paquete juntos sobre una mesa, antes de instalar (fondo limpio, luz de día). (Equipos y computadores)
- `src/assets/fotos/torre-alto-rendimiento.jpg`: La torre blanca de vidrio con refrigeración líquida, encendida. (Equipos y computadores (alto rendimiento))
- `src/assets/fotos/daniel-trabajando.jpg`: Daniel instalando o configurando un punto de venta, o programando. (Inicio, Nosotros)
- `src/assets/fotos/capacitacion.jpg`: Una capacitación con el dueño o el cajero de un negocio, con su permiso. (Equipos y computadores, Para tu negocio)
- `src/assets/fotos/negocio-usando-pos.jpg`: Alguien vendiendo con XASKA POS en un negocio real, con permiso y sin cifras de ventas visibles. (Inicio, XASKA POS)

<!-- fin:automatico -->
