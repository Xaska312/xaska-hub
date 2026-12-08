# Prompt: rediseñar "Equipos y computadores" en xaska.co (v2, 2026-12-07)

Versión revisada del prompt de Daniel, contrastada con el repositorio el 2026-12-07. Se trabaja en el chat del sitio (xaska-hub). Las decisiones abiertas están al final: hay que responderlas antes de programar.

## Objetivo

Rediseñar `/servicios/equipos-y-computadores` para que sea la sección más distinta y visual del sitio, y que sirva como pieza de portafolio para vender páginas web: que un cliente que la vea piense "quiero una página así".

## Antes de escribir código

- Leer: `docs/ROADMAP-Y-TRASPASO.md`, `docs/DECISIONES.md`, `docs/PENDIENTES.md`, `README.md`, `src/config/site.ts`, `src/content/services/equipos-y-computadores.md`, `src/components/services/KitChooser.astro`, `src/pages/servicios/[servicio].astro`, `src/styles/segments.css`, `src/styles/global.css` y `tests/smoke.spec.ts`.
- Revisar `git status`, la rama actual y `origin/desarrollo` (otro chat de Claude también toca este repositorio).
- Respetar: Astro 7 estático, Tailwind 4, TypeScript estricto, CSP sin `unsafe-inline` (ni estilos en línea en el HTML), versiones exactas, tokens de diseño, contraste AA, modo claro y oscuro.

## Qué vende XASKA (datos reales; nada más)

**Línea empresarial (la principal).** Paquete de punto de venta, con casi las mismas especificaciones en las ventas hechas hasta ahora:

- Computador: Lenovo ThinkCentre M715q **renovado** y revisado por XASKA (mini PC empresarial). AMD Ryzen 5 2400GE, 8 GB de RAM, SSD de 256 GB, Windows 11 Pro. Silencioso y de bajo consumo.
- Monitor Full HD de 21,5" a 120 Hz, con cable y adaptador DisplayPort a HDMI. `DECIDIR:` si el de restaurante es táctil (ver decisiones).
- Teclado y mouse USB, con teclado numérico.
- Lector de código de barras de mesa, omnidireccional y manos libres (solo tienda o supermercado).
- Impresora térmica de 80 mm, USB, con salida para el cajón (no usa tinta).
- Cajón monedero metálico con llave.
- UPS de 650 VA / 360 W, con regulador de voltaje y batería para varios minutos.

Marcas: XASKA no tiene convenios con fabricantes. Nunca "convenio", "aliado" ni "distribuidor autorizado". Los periféricos se describen por función, sin marca; el computador puede decir "Lenovo ThinkCentre renovado".

**Paquetes de referencia** (cotización del 30 de noviembre de 2026; los precios dependen del dólar):

| Paquete                                                                                  | Precio                                                             |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Punto de venta para restaurante (sin lector; los pedidos se toman en Mesas de XASKA POS) | desde COP 1.900.000                                                |
| Punto de venta para supermercado o tienda (con lector)                                   | desde COP 2.050.000                                                |
| Dos negocios en la misma cuenta de XASKA POS                                             | descuento de COP 400.000 (`DECIDIR:` sobre el total o por negocio) |

- Incluye: compra y prueba previa de los equipos juntos, instalación, configuración con XASKA POS (tiquete de 80 mm, apertura automática del cajón y lector), capacitación de 1 hora por negocio y soporte por WhatsApp.
- No incluye: papel térmico, la suscripción de XASKA POS (sigue su plan) ni trabajos eléctricos o de muebles.
- Pago: efectivo o transferencia. Anticipo: `DECIDIR:` (debe cubrir al menos el costo de los equipos).
- Entrega: 15 días hábiles desde el anticipo. Validez de la cotización: `DECIDIR:` 5 días calendario o hábiles (igual en todas las cotizaciones).
- Garantía de XASKA de 6 meses sobre todos los equipos de esta línea. Diagnóstico en máximo 2 días hábiles; XASKA gestiona la reparación o el cambio sin costo. No cubre golpes, caídas, líquidos ni mal uso; daños eléctricos en equipos que no estaban conectados a la UPS entregada; equipos abiertos o reparados por terceros; desgaste normal de la batería de la UPS.
- Si un equipo se agota, se reemplaza por uno igual o superior, avisando antes.
- Cobertura: `DECIDIR:` (por ejemplo, instalación presencial en Ibagué y envío a otros municipios del Tolima).

**Línea de alto rendimiento.** Solo bajo pedido, con cotización; sin catálogo ni precios. Piezas `DECIDIR:` nuevas. Si son nuevas, la garantía es la del fabricante de cada pieza más la de XASKA, 6 meses por el ensamble (así se cotizó el 2026-12-05). Foto de referencia: torre blanca de vidrio panorámico con refrigeración líquida.

## Correcciones al sitio actual (revisadas en el repo el 2026-12-07)

1. **Garantía:** "Garantía doble" y "garantía del fabricante" están en `src/content/services/equipos-y-computadores.md` (3 lugares). Para la línea empresarial renovada la garantía es solo la de XASKA (6 meses). "Fabricante + XASKA" queda solo para la línea de alto rendimiento con piezas nuevas. `pos/index.yaml` línea 191 dice "con garantía" y está bien.
2. **"A la medida":** el kit dice "Computador de oficina armado a la medida". Describir lo real (mini PC empresarial renovado) y dejar "a la medida" para alto rendimiento.
3. **Tiquete:** cambiar "58 u 80 mm" **solo en el kit de equipos** (`KitChooser.astro`). Las otras 4 menciones hablan de lo que imprime XASKA POS (58 u 80 mm) y son correctas: no se tocan.
4. **Precios:** quitar "sin precios" (comentarios de `KitChooser` y de `[servicio].astro`) y mostrar "desde" con la fecha de la cotización y la aclaración de que varían con el dólar. Precios y fecha en un solo archivo de `src/content/` con esquema; el build avisa si la fecha tiene más de 30 días.
5. **WhatsApp:** solo desde `src/config/site.ts` (+57 324 556 0729). El número anterior ya no está en el repo (verificado); mantener la verificación.
6. **"Renovado"** dicho claro y visible, sin letra pequeña. Validarlo con el abogado que revisó los textos legales.

## Diseño

- Identidad propia tipo "taller de armado": azul noche con cuadrícula de plano y verde lima. Los tokens de la sección ya existen en `segments.css` (`.seg-equipos-y-computadores`): ajustarlos, claro y oscuro, contraste AA. Marca intacta: rombo, Plus Jakarta Sans, logo oficial.
- Recorrido al hacer scroll:
  1. Entrada: foto real de un punto de venta instalado y el título.
  2. "Arma tu punto": selector Restaurante / Supermercado. Cada equipo entra y se conecta con cables dibujados en SVG hasta formar el punto completo. El restaurante no lleva lector.
  3. Qué recibes.
  4. Línea de tiempo: anticipo, compra y prueba, entrega en 15 días hábiles, instalación y capacitación, soporte por WhatsApp.
  5. Garantía de 6 meses en lenguaje claro, con lo que no cubre.
  6. Alto rendimiento bajo pedido, con la torre blanca.
  7. Precios "desde" con fecha.
  8. Preguntas frecuentes y botón para cotizar por WhatsApp.
- Enlaces cruzados: el paquete de restaurante lleva a `/para/restaurantes`; el de supermercado, a `/para/tiendas`.
- **Antes de programar:** 2 o 3 direcciones de diseño como bocetos, para que Daniel elija.

## Técnica

- **Animación por capas** (decisión 2026-12-07, ver la investigación):
  - Primero CSS nativo: animaciones ligadas al scroll (`animation-timeline: view()`/`scroll()`, hoy en Chrome, Safari y Firefox) y View Transitions para cambiar entre Restaurante y Supermercado.
  - GSAP 3.15.1 (licencia estándar gratuita, con ScrollTrigger y DrawSVG) solo si la secuencia de los cables lo necesita, cargado solo en esta página con import dinámico. Verificar versión y licencia en la documentación oficial al instalar.
  - Sin otras librerías (Lenis, Three.js y 3D quedan fuera de esta fase).
- Todo el contenido se ve sin JavaScript. Con `prefers-reduced-motion` no hay animación. Animar solo `transform` y `opacity`; sin saltos de diseño.
- CSP: sin estilos ni scripts en línea en el HTML (cambios de estilo por JavaScript con CSSOM o clases). Verificar con `pnpm preview`.
- **Página propia:** `src/pages/servicios/equipos-y-computadores.astro`, y quitar ese slug de `getStaticPaths` en `[servicio].astro`. Los otros 4 servicios, el índice de Servicios y el inicio no cambian.
- Imágenes con `Image` de Astro (AVIF o WebP, ancho y alto, carga diferida) y `alt` descriptivo. Sin fotos todavía: placeholders dibujados que **no** lleven `PENDIENTE:` (ese marcador bloquea el build de producción); las fotos faltantes se listan en `docs/PENDIENTES.md`. Ninguna foto puede mostrar un teléfono viejo ni datos de clientes.
- Lighthouse móvil ≥ 95 (hoy el sitio da 100: no bajarlo), axe sin errores, prueba a 360 y 375 px y con teclado. La burbuja de Aska no tapa contenido.
- Pruebas: reescribir las del selector actual en `tests/smoke.spec.ts` y agregar las del nuevo recorrido.

## Reglas

- No inventar clientes, testimonios, cifras, marcas aliadas, cobertura ni certificaciones. "3 equipos empresariales entregados" solo si Daniel lo confirma. Nada de nombres ni cédulas de clientes.
- Dato que falte: `PENDIENTE:`. Texto que Daniel deba aprobar: `[BORRADOR]`.
- Por fases, con aprobación entre una y otra: (1) bocetos y elección; (2) contenido y correcciones; (3) recorrido animado; (4) revisión final.
- Cambios sin commit en la carpeta de Daniel; al entregar, texto del commit y comandos. Daniel hace el push y el PR de `desarrollo` a `main`.
- Documentar en `docs/DECISIONES.md` y actualizar `ROADMAP-Y-TRASPASO.md` y `PENDIENTES.md`. `pnpm verify` en verde antes de entregar.

## Decisiones abiertas (responder antes de programar)

1. ¿El paquete de restaurante lleva monitor táctil o se usa con mouse?
2. ¿Qué anticipo se pide en los paquetes? (debe cubrir el costo de los equipos)
3. ¿Validez de 5 días calendario o hábiles?
4. ¿@xaska_ibague (equipos) va en el sitio junto a @xaskapos?
5. ¿El descuento de COP 400.000 es sobre el total o por negocio?
6. ¿Cobertura: dónde se instala presencialmente y a dónde se envía?
7. ¿Las piezas de la línea de alto rendimiento son nuevas?
8. ¿Se confirma "3 equipos empresariales entregados"?
9. ¿Hay fotos reales de un punto instalado y de la torre blanca, sin datos de clientes?
