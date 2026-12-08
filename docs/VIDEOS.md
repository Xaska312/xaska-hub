# Videos de xaska.co

Lista de los videos que graba Daniel. Mientras un video no exista, en su espacio sale una
animación de muestra (`src/components/premium/VideoSample.astro`) y, solo en la versión de prueba
(`pnpm dev` o la rama `desarrollo`), una nota "Video pendiente" con lo que va ahí. Cuando el
archivo está en `public/videos/` con el nombre de la tabla, el video reemplaza la animación solo
y el texto de al lado cambia al de la grabación real. La configuración está en
`src/config/videos.ts`.

## Cómo entregarlos

- **Formato:** MP4 (H.264), 1080p, horizontal 16:9, idealmente menos de 15 MB.
- **Póster (opcional):** un JPG con el primer cuadro bonito, mismo nombre con `.jpg`.
- **Subtítulos (opcional, recomendado en el de Daniel):** archivo `.vtt` en español.
- **Reglas:** grabaciones de pantalla solo con el **negocio de demostración** de XASKA POS (nunca
  la cuenta real), y **permiso firmado** de cualquier cliente o negocio que salga. Sin cifras
  reales visibles.

## Los videos

| #   | Video                       | Archivo en `public/videos/`                                      | Dónde sale                                                                    | Qué debe mostrar                                                                                         |
| --- | --------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1   | Por qué creé XASKA          | `por-que-xaska.mp4` (+ `por-que-xaska.jpg`, `por-que-xaska.vtt`) | Inicio ("Detrás de XASKA hay una persona"); en P7 también Nosotros            | Daniel a cámara, 60 a 90 segundos: de dónde salió la idea de XASKA, para quién es y qué quiere lograr.   |
| 2   | Un cliente usando XASKA POS | `cliente-usando-xaska.mp4` (+ `cliente-usando-xaska.jpg`)        | Las 5 páginas de Para tu negocio ("Así se vende con XASKA POS")               | Un cliente vendiendo con XASKA POS en su mostrador, 20 a 40 segundos, con permiso y sin cifras visibles. |
| 3   | Aska responde               | `aska-responde.mp4` (+ `aska-responde.jpg`)                      | Aska ("Mírala responder")                                                     | Grabación de pantalla con datos de demostración: "¿Cómo me fue hoy?" y la factura con foto.              |
| 4   | XASKA POS en 30 segundos    | `xaska-pos-30s.mp4` (+ `xaska-pos-30s.jpg`)                      | Todavía sin espacio en una página; se pondrá en XASKA POS o el inicio         | Grabación de pantalla con el negocio de demostración: una venta, un fiado y el cierre de caja.           |
| 5   | Instalación de un punto     | `instalacion-punto.mp4` (+ `instalacion-punto.jpg`)              | Todavía sin espacio; irá en Equipos y computadores cuando se decida su página | Instalación de un punto de venta en cámara rápida: de las cajas al punto funcionando.                    |

## Fotos

Las fotos pendientes (Daniel trabajando, un negocio usando el POS, capacitación, equipos) están
en `src/config/photos.ts`; el build las lista cuando faltan.
