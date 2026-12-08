/**
 * Videos reales del sitio (rediseño premium, 2026-12-07). Los graba Daniel.
 *
 * Cada video va en public/videos/ con el nombre de `file` (MP4 H.264, 1080p, idealmente menos de
 * 15 MB) y, si se puede, su póster (`poster`, JPG del primer cuadro bonito) y subtítulos
 * (`captions`, archivo .vtt en español). Mientras el archivo no exista, VideoSlot.astro muestra
 * una animación de muestra (VideoSample.astro) y, solo en la versión de prueba, qué video va ahí.
 * Lista para Daniel en docs/VIDEOS.md.
 *
 * Reglas: grabaciones de pantalla solo con el negocio de demostración de XASKA POS (nunca la
 * cuenta real), y permiso firmado de cualquier cliente o negocio que salga.
 */
export interface VideoSpec {
  file: string;
  poster: string;
  captions?: string;
  /** Qué debe mostrar, para quien lo graba. */
  brief: string;
  usedIn: string;
}

export const videos = {
  porQueXaska: {
    file: 'por-que-xaska.mp4',
    poster: 'por-que-xaska.jpg',
    captions: 'por-que-xaska.vtt',
    brief:
      'Daniel a cámara, 60 a 90 segundos: de dónde salió la idea de XASKA, para quién es y qué quiere lograr.',
    usedIn: 'Inicio, Nosotros',
  },
  posEn30: {
    file: 'xaska-pos-30s.mp4',
    poster: 'xaska-pos-30s.jpg',
    brief:
      'Grabación de pantalla con el negocio de demostración: una venta, un fiado y el cierre de caja.',
    usedIn: 'XASKA POS, Inicio',
  },
  clienteUsando: {
    file: 'cliente-usando-xaska.mp4',
    poster: 'cliente-usando-xaska.jpg',
    brief:
      'Un cliente vendiendo con XASKA POS en su mostrador, 20 a 40 segundos, con permiso y sin cifras visibles.',
    usedIn: 'Inicio, Para tu negocio',
  },
  instalacion: {
    file: 'instalacion-punto.mp4',
    poster: 'instalacion-punto.jpg',
    brief: 'Instalación de un punto de venta en cámara rápida: de las cajas al punto funcionando.',
    usedIn: 'Equipos y computadores',
  },
  askaResponde: {
    file: 'aska-responde.mp4',
    poster: 'aska-responde.jpg',
    brief:
      'Grabación de pantalla con datos de demostración: "¿Cómo me fue hoy?" y la factura con foto.',
    usedIn: 'Aska',
  },
} as const satisfies Record<string, VideoSpec>;

export type VideoName = keyof typeof videos;
