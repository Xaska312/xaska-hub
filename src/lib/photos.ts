/**
 * ¿Ya está la foto real en src/assets/fotos/? Sirve para mostrar un bloque solo cuando su foto
 * existe, en lugar del recuadro de placeholder (por ejemplo, Daniel en el inicio).
 */
import { photos, type PhotoName } from '@/config/photos';

const files = import.meta.glob('/src/assets/fotos/*.{jpg,jpeg,png,webp}');

export function photoExists(name: PhotoName): boolean {
  return `/src/assets/fotos/${photos[name].file}` in files;
}
