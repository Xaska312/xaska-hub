import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { videos, type VideoName } from '@/config/videos';
import { isProductionBuild } from '@/lib/pendientes';

/**
 * Si el espacio de un video se ve: cuando el archivo ya está en public/videos/ o, mientras no
 * exista, solo en la versión de prueba (VideoSlot muestra ahí un recuadro con lo que va). Sirve
 * para no dejar en producción una franja con título y sin video.
 */
export function videoSlotVisible(name: VideoName): boolean {
  return (
    existsSync(join(process.cwd(), 'public', 'videos', videos[name].file)) || !isProductionBuild()
  );
}
