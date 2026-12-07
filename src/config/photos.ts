/**
 * Fotos reales que el sitio va a usar (sesión 0 del plan, 2026-12-07).
 *
 * Cada foto se guarda en src/assets/fotos/ con el nombre de `file`. Mientras no exista, el
 * componente Photo.astro dibuja un recuadro con la cuadrícula del sitio en su lugar (no bloquea
 * la publicación) y `pnpm pendientes` la lista como foto por subir.
 *
 * Reglas para todas: sin teléfonos viejos, sin datos de clientes (nombres, cédulas, cifras de
 * ventas, pantallas con cuentas reales) y con permiso de quien aparezca o del negocio.
 */
export interface PhotoSpec {
  /** Archivo en src/assets/fotos/ (JPG, PNG o WebP, idealmente de 2000 px de ancho o más). */
  file: string;
  /** Qué debe mostrar, para quien la toma. */
  brief: string;
  /** Dónde se usa. */
  usedIn: string;
  /** Proporción del recuadro mientras no hay foto (ancho / alto). */
  ratio: number;
}

export const photos = {
  puntoRestaurante: {
    file: 'punto-restaurante.jpg',
    brief:
      'Punto de venta instalado en un restaurante: computador, monitor, impresora y cajón sobre el mostrador, con XASKA POS en Mesas.',
    usedIn: 'Equipos y computadores, Para restaurantes',
    ratio: 3 / 2,
  },
  puntoTienda: {
    file: 'punto-tienda.jpg',
    brief: 'Punto de venta en una tienda o supermercado, con el lector de código de barras en uso.',
    usedIn: 'Equipos y computadores, Para tiendas',
    ratio: 3 / 2,
  },
  kitEquipos: {
    file: 'kit-equipos.jpg',
    brief:
      'Todos los equipos del paquete juntos sobre una mesa, antes de instalar (fondo limpio, luz de día).',
    usedIn: 'Equipos y computadores',
    ratio: 16 / 9,
  },
  torreAltoRendimiento: {
    file: 'torre-alto-rendimiento.jpg',
    brief: 'La torre blanca de vidrio con refrigeración líquida, encendida.',
    usedIn: 'Equipos y computadores (alto rendimiento)',
    ratio: 4 / 5,
  },
  danielTrabajando: {
    file: 'daniel-trabajando.jpg',
    brief: 'Daniel instalando o configurando un punto de venta, o programando.',
    usedIn: 'Inicio, Nosotros',
    ratio: 3 / 2,
  },
  capacitacion: {
    file: 'capacitacion.jpg',
    brief: 'Una capacitación con el dueño o el cajero de un negocio, con su permiso.',
    usedIn: 'Equipos y computadores, Para tu negocio',
    ratio: 3 / 2,
  },
  negocioUsandoPos: {
    file: 'negocio-usando-pos.jpg',
    brief:
      'Alguien vendiendo con XASKA POS en un negocio real, con permiso y sin cifras de ventas visibles.',
    usedIn: 'Inicio, XASKA POS',
    ratio: 3 / 2,
  },
} as const satisfies Record<string, PhotoSpec>;

export type PhotoName = keyof typeof photos;
