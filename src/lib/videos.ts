import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { videos, type VideoName } from '@/config/videos';

/**
 * Si el archivo del video ya está en public/videos/. Mientras no esté, VideoSlot muestra una
 * animación de muestra; las páginas usan esto para que el texto de al lado no hable de una
 * grabación que todavía no existe.
 */
export function videoExists(name: VideoName): boolean {
  return existsSync(join(process.cwd(), 'public', 'videos', videos[name].file));
}
