# Plan de mejora de xaska.co por sesiones (2026-12-07)

**Meta:** que xaska.co sea la mejor muestra de lo que XASKA sabe hacer. Cada página debe verse bien hecha, moverse con intención y seguir siendo rápida (hoy Lighthouse da 100). Así, el sitio es también el portafolio para vender páginas web.

## Lo que encontramos (medido en xaska.co, celular de 390 px, 2026-12-07)

| Página                       | Alto en celular  | Qué pasa                                                                                                   |
| ---------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------- |
| Inicio                       | 12.219 px        | Muy larga; XASKA POS aparece dos veces; el bloque de Aska se repite en 3 páginas; sin fotos reales         |
| XASKA POS                    | 18.703 px        | La más larga del sitio; difícil llegar a Planes                                                            |
| Servicios (índice)           | 11.852 px        | Repite completo cada servicio, aunque cada uno ya tiene su página                                          |
| Aska                         | 8.062 px         | "Aska Te Atiende" para negocios sigue en desarrollo (confirmado 2026-12-07): el "próximamente" es correcto |
| Páginas web                  | 6.509 px         | Debería ser la vitrina del portafolio y hoy es una página de servicio más                                  |
| Equipos y computadores       | 6.735 px         | Textos que no corresponden a lo que se vende (ver su prompt)                                               |
| Para tiendas (y las otras 4) | ~6.500 px        | Bien; les falta la parte humana y casos reales                                                             |
| Nosotros / Contacto          | 6.463 / 4.420 px | Sin video ni fotos del trabajo; dirección por confirmar                                                    |

En todo el sitio hay **una sola foto real**. Lo demás son dibujos en código. Funcionan, pero lo que más confianza da es ver gente, negocios y equipos de verdad.

## Principios para todas las sesiones

1. **Diseño primero:** cada sesión empieza con 2 o 3 bocetos y Daniel elige.
2. **Movimiento con propósito:** guiar la mirada o mostrar un cambio, nunca adorno. Por capas: CSS nativo (animaciones con el scroll y transiciones entre páginas, hoy en todos los navegadores) y GSAP solo donde haga la diferencia, cargado en esa página.
3. **Rápido y accesible:** Lighthouse móvil ≥ 95 (meta 100), axe sin errores, teclado, `prefers-reduced-motion` y todo legible sin JavaScript.
4. **Real:** nada inventado (clientes, cifras, testimonios, marcas). Las fotos y videos los pone Daniel.
5. **Corto:** cada página dice lo esencial arriba (resumen rápido) y deja el detalle para quien lo busque.
6. **Flujo:** cambios sin commit en la carpeta de Daniel, `pnpm verify` en verde, texto del commit y comandos; documentar en DECISIONES, ROADMAP y PENDIENTES.

## Sesiones (en orden de impacto)

### Sesión 0 — Bases del sitio (movimiento, fotos y medición) — hecha el 2026-12-07, sin commit

Lo que usan todas las demás sesiones.

- Sistema de movimiento: utilidades CSS para aparecer al hacer scroll y barra de avance; transiciones suaves entre páginas (View Transitions, sin librerías); un cargador de GSAP para usarlo solo en la página que lo necesite.
- Fotos: carpeta y componente para fotos reales optimizadas (AVIF/WebP, tamaños definidos) y placeholders dibujados que no bloquean la publicación.
- Medición: prueba que avise si una página pesa más de lo permitido en JavaScript o baja de 95 en Lighthouse.
- **Daniel:** lista de fotos y videos a tomar (te la doy en esta sesión).

### Sesión 1 — Inicio — hecha el 2026-12-07, sin commit (boceto H, "La cuadra conectada")

- Bajar de ~12.000 a ~7.000 px en celular: un resumen rápido arriba (qué hace XASKA en una mirada), XASKA POS una sola vez, Aska en un bloque.
- Entrada con texto animado y la caja viva de XASKA POS como protagonista.
- Adelanto del portafolio (sesión 3) y espacio para el video de Daniel.

### Sesión 2 — Equipos y computadores

- Según `xaska-hub/PROMPT-EQUIPOS-Y-COMPUTADORES.md`: "Arma tu punto" con cables que se conectan, garantía clara, precios "desde" con fecha, línea de alto rendimiento.
- **Daniel:** responder las 9 decisiones de ese prompt y las fotos.

### Sesión 3 — Páginas web como portafolio (nueva página "Trabajos") — hecha el 2026-12-07, sin commit (bocetos N y R)

- `/servicios/paginas-web` pasa a ser la vitrina: qué hacemos, cómo trabajamos y pruebas medibles (velocidad, accesibilidad).
- Nueva página **Trabajos** con casos reales: xaska.co (cómo se hizo), XASKA POS y, si el cliente autoriza, la tienda de Farmalider.
- **Daniel:** permiso de cada cliente y capturas sin datos privados.

### Sesión 4 — XASKA POS

- Bajar de ~18.700 px: índice fijo por capítulos (Vende, Fía, Cobra, Controla, Planes) y recorrido del producto con el scroll.
- Planes más compactos y fáciles de comparar; mencionar Addi y Sistecrédito; unificar "tablet"/"tableta".

### Sesión 5 — Para tu negocio (5 secciones)

- Escena principal con avance por scroll (la noche del restaurante, el día de la tienda…).
- Unir con los paquetes de equipos (sesión 2) y con Aska; espacio para testimonios reales cuando existan.

### Sesión 6 — Servicios y sus páginas

- Índice de Servicios en tarjetas (de ~11.800 a ~4.000 px), cada una lleva a su página.
- Desarrollo a medida, Automatización y Consultoría: mejorar su ilustración con movimiento y un caso o ejemplo real por servicio.

### Sesión 7 — Aska

- "Aska Te Atiende" para negocios sigue en desarrollo (2026-12-07): mantener "próximamente" hasta que salga.
- Demostración animada de lo que hace (preguntar por ventas, factura con foto, cuaderno a XASKA) y enlace al chat de la página.

### Sesión 8 — Nosotros y Contacto (la parte humana)

- Video y fotos de Daniel y del trabajo; historia de XASKA contada con una línea de tiempo real.
- Contacto más directo (WhatsApp con Aska, formulario, horario) y la dirección confirmada.
- **Daniel:** video, fotos y la dirección definitiva.

### Sesión 9 — Cierre y buscadores

- Imágenes para redes nuevas por página, títulos y descripciones según lo que muestra Search Console, `llms.txt`.
- Borrar lo que ya no se usa (capturas viejas, componentes sin uso), revisión completa con Lighthouse y axe, documentación.

## Lo que necesito de Daniel para empezar

- Orden aprobado por Daniel el 2026-12-07: 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9.
- Las 9 decisiones del prompt de Equipos.
- Ir tomando fotos y videos según la lista de la sesión 0.
