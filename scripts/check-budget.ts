/**
 * Presupuesto de JavaScript por página (sesión 0 del plan, 2026-12-07).
 *
 * Mide, en dist/, el JavaScript de cada página comprimido con gzip:
 *   - inicial: los scripts en línea y los archivos que carga el HTML, con sus import estáticos;
 *   - diferido: lo que llega después con import dinámico (por ejemplo GSAP con loadGsap()).
 * Falla si una página pasa del límite, para que una animación no vuelva lento el sitio.
 *
 *   node scripts/check-budget.ts
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const LIMITS = { initialKb: 30, deferredKb: 100 };
const dist = 'dist';

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const gz = (text: string | Buffer) => gzipSync(text).length;
// Vite escribe las rutas entre comillas o entre comillas invertidas.
const staticImport = /(?:import|export)\s*(?:[^'"`;]*?from\s*)?["'`](\.{1,2}\/[^"'`]+\.js)["'`]/g;
const dynamicImport = /import\(\s*["'`](\.{1,2}\/[^"'`]+\.js)["'`]\s*\)/g;

/** Archivo de dist/ al que apunta un import relativo desde otro archivo de dist/. */
function resolve(from: string, spec: string): string {
  return posix.normalize(posix.join(posix.dirname(from), spec));
}

function walk(entries: string[]) {
  const initial = new Set<string>();
  const deferred = new Set<string>();
  const queue = entries.map((file) => ({ file, lazy: false }));
  for (let next = queue.shift(); next; next = queue.shift()) {
    const { file, lazy } = next;
    const target = lazy ? deferred : initial;
    if (initial.has(file) || target.has(file)) continue;
    target.add(file);
    const code = readFileSync(join(dist, file), 'utf8');
    for (const [, spec = ''] of code.matchAll(staticImport)) {
      queue.push({ file: resolve(file, spec), lazy });
    }
    for (const [, spec = ''] of code.matchAll(dynamicImport)) {
      queue.push({ file: resolve(file, spec), lazy: true });
    }
  }
  for (const file of initial) deferred.delete(file);
  return { initial, deferred };
}

const size = (files: Set<string>) =>
  [...files].reduce((sum, file) => sum + gz(readFileSync(join(dist, file))), 0);

let failed = false;
const rows: string[] = [];
for (const page of htmlFiles(dist).sort()) {
  const html = readFileSync(page, 'utf8');
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .filter((m) => !/type="application\/ld\+json"/.test(m[0]))
    .reduce((sum, m) => sum + gz(m[1] ?? ''), 0);
  const entries = [...html.matchAll(/<script[^>]*\bsrc="\/(_astro\/[^"]+\.js)"/g)].map(
    (m) => m[1] ?? '',
  );
  const { initial, deferred } = walk(entries);
  const initialKb = (inline + size(initial)) / 1024;
  const deferredKb = size(deferred) / 1024;
  const over = initialKb > LIMITS.initialKb || deferredKb > LIMITS.deferredKb;
  if (over) failed = true;
  rows.push(
    `${over ? '✗' : ' '} ${relative(dist, page).padEnd(40)} inicial ${initialKb.toFixed(1).padStart(5)} KB · diferido ${deferredKb.toFixed(1).padStart(5)} KB`,
  );
}

console.log(
  `Presupuesto de JavaScript (gzip): inicial ≤ ${LIMITS.initialKb} KB, diferido ≤ ${LIMITS.deferredKb} KB`,
);
console.log(rows.join('\n'));
if (failed) {
  console.error('\nUna o más páginas pasan el presupuesto de JavaScript. Revisa qué se agregó.');
  process.exit(1);
}
