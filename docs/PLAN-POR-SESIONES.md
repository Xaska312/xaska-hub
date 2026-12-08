# Plan de xaska.co por sesiones — v2, rediseño premium (2026-12-07)

**Meta:** que xaska.co sea la mejor muestra de lo que XASKA sabe hacer: premium, profesional y rápido, y que quien lo vea quiera cotizar. Sigue siendo el portafolio para vender páginas web.

## Historia

- **v1 (2026-12-07, mañana):** sesiones 0 a 9. Se hicieron la 0 (bases, subida en 1059521), la 1 (inicio "La cuadra conectada") y la 3 (Páginas web "Escribe tu nombre" y /trabajos), sin commit.
- **v2 (2026-12-07, noche):** Daniel vio la 1 y la 3 en `pnpm dev` y no tenían el nivel visual que busca. Revisamos reels de agencias (velvetica.studio, clyxemotion_, brainyron, garv_fx) y un prototipo de entrada premium que aprobó. Desde aquí todo el sitio va con ese lenguaje.

## El lenguaje premium

- Fondo casi negro (`#07090f`) con brillo índigo que respira y grano muy suave. Solo modo oscuro (`flags.LIGHT_THEME`).
- Letra enorme y poco texto: Plus Jakarta Sans 800, titulares de 2 a 5 palabras, palabras que suben una por una, frases que se escriben solas.
- XASKA POS como protagonista, en computador, tablet y celular realistas, con el aspecto de app.xaska.co (modo oscuro bento, panel de cobro índigo) y siempre con datos de demostración.
- Historias con el scroll: palabra gigante y dispositivo fijo cuya pantalla cambia.
- Un solo botón por pantalla, paleta contenida.
- Espacios para lo humano: videos (`src/config/videos.ts`) y fotos (`src/config/photos.ts`) que aparecen cuando Daniel sube los archivos.
- Se mantiene: Lighthouse móvil ≥ 95, axe sin errores, `prefers-reduced-motion`, todo legible sin JavaScript, nada inventado.

## Sesiones

| Sesión | Qué                                                                                                                        | Estado                                                |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| P0     | Sistema premium: tokens oscuros, `Aura`, `Device`, `PosDemo`, `StoryScroll`, `Negocios`, `VideoSlot`                       | ✅ 2026-12-07, sin commit                             |
| P1     | Inicio premium (reemplaza la cuadra de la sesión 1)                                                                        | ✅ 2026-12-07, sin commit                             |
| P2     | XASKA POS: historia por capítulos, planes compactos, Addi y Sistecrédito, "tablet" o "tableta"                             | ✅ 2026-12-07, sin commit (falta Addi y Sistecrédito) |
| P3     | Páginas web y Trabajos en el lenguaje premium (reutiliza la sesión 3)                                                      |                                                       |
| P4     | Para tu negocio (5 páginas) con su historia y espacio para el cliente real                                                 |                                                       |
| P5     | Aska: demostración tipo video; "Aska Te Atiende" sigue como próximamente                                                   |                                                       |
| P6     | Servicios y Equipos                                                                                                        | Equipos espera las 9 decisiones y fotos de producto   |
| P7     | Nosotros y Contacto con el video "Por qué creé XASKA"                                                                      |                                                       |
| P8     | Cierre: imágenes para redes, títulos, `llms.txt`, borrar lo que no se usa (`LiveRegister`, `ChapterTabs`, capturas viejas) |                                                       |

## Videos y fotos para Daniel

Antes de grabar pantallas: crear un negocio de demostración en XASKA POS (productos y clientes inventados). La cuenta real tiene datos reales y no puede salir en el sitio.

Videos (lista y archivos en `src/config/videos.ts`, van en `public/videos/`): "Por qué creé XASKA", XASKA POS en 30 segundos, un cliente usando XASKA (con permiso), instalación de un punto de venta, Aska respondiendo, y un testimonio solo si un cliente quiere.

Fotos (lista en `src/config/photos.ts`): retrato de Daniel sobre fondo oscuro, Daniel trabajando, manos escaneando y el tiquete saliendo, equipos sobre mesa oscura, un punto instalado en un negocio real, la torre blanca.
