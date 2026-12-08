/**
 * Genera las imágenes Open Graph (1200×630): la general (public/og/xaska-og.png) y la de Aska
 * (public/og/aska-og.png), en el lenguaje premium del sitio.
 *
 *   pnpm og:image
 *
 * Usa los logos oficiales sin modificarlos (XASKA y Aska),
 * los colores de marca y Plus Jakarta Sans autoalojada (la letra de la marca). Se dibuja con el Chromium de Playwright,
 * así que necesita `pnpm test:install` una vez. El PNG resultante se versiona en el repositorio;
 * solo hay que volver a generarlo si cambia el diseño.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const WIDTH = 1200;
const HEIGHT = 630;

const logo = readFileSync('public/brand/svg/xaska-horizontal-blanco.svg').toString('base64');
const askaLogo = readFileSync('public/brand/xaska-ia/xaska-ia.svg').toString('base64');
const font = readFileSync(
  'src/assets/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2',
).toString('base64');

// Lenguaje premium del sitio (2026-12-08): fondo casi negro, aura índigo, letra enorme.
const base = `
  @font-face {
    font-family: 'Plus Jakarta Sans';
    font-weight: 400 800;
    src: url(data:font/woff2;base64,${font}) format('woff2');
  }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; }
  body {
    position: relative;
    overflow: hidden;
    background: #07090f;
    color: #f5f7ff;
    font-family: 'Plus Jakarta Sans', sans-serif;
    padding: 72px 80px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .aura {
    position: absolute;
    border-radius: 50%;
    filter: blur(10px);
  }
  .a1 { width: 900px; height: 700px; right: -260px; top: -360px;
    background: radial-gradient(closest-side, rgba(99,102,241,0.55), transparent); }
  .a2 { width: 700px; height: 600px; left: -280px; bottom: -380px;
    background: radial-gradient(closest-side, rgba(129,140,248,0.28), transparent); }
  .top, .bottom { position: relative; display: flex; align-items: center; justify-content: space-between; }
  .logo { width: 260px; height: auto; display: block; }
  .kicker { color: #a3abc7; font-size: 22px; font-weight: 600; }
  h1 { position: relative; font-size: 112px; font-weight: 800; line-height: 0.98; letter-spacing: -0.05em; }
  h1 .soft { color: #a3abc7; }
  .url { color: #a5b4fc; font-size: 26px; font-weight: 700; }
  .tags { color: #a3abc7; font-size: 24px; font-weight: 600; }
`;

const images = [
  {
    output: 'public/og/xaska-og.png',
    html: `<style>${base}</style>
      <div class="aura a1"></div><div class="aura a2"></div>
      <div class="top"><img class="logo" alt="XASKA" src="data:image/svg+xml;base64,${logo}" />
        <span class="kicker">Hecho en Ibagué</span></div>
      <h1>Tu negocio,<br /><span class="soft">al día.</span></h1>
      <div class="bottom"><span class="tags">XASKA POS · Páginas web · Software a la medida</span>
        <span class="url">xaska.co</span></div>`,
  },
  {
    output: 'public/og/aska-og.png',
    html: `<style>${base}
      .a1 { background: radial-gradient(closest-side, rgba(244,114,182,0.4), transparent); }
      .mark { width: 96px; height: 96px; }
      h1 { font-size: 86px; }
      .spark { background: linear-gradient(110deg, #a5b4fc, #f472b6); -webkit-background-clip: text; background-clip: text; color: transparent; }
    </style>
      <div class="aura a1"></div><div class="aura a2"></div>
      <div class="top"><img class="mark" alt="" src="data:image/svg+xml;base64,${askaLogo}" />
        <img class="logo" alt="XASKA" src="data:image/svg+xml;base64,${logo}" /></div>
      <h1>Pregúntale a <span class="spark">Aska.</span><br /><span class="soft">Tu negocio te responde.</span></h1>
      <div class="bottom"><span class="tags">La IA de XASKA POS</span>
        <span class="url">xaska.co/aska</span></div>`,
  },
];

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
  });
  for (const image of images) {
    await page.setContent(
      `<!doctype html><html lang="es-CO"><head><meta charset="utf-8" /></head><body>${image.html}</body></html>`,
      {
        waitUntil: 'load',
      },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: image.output, type: 'png' });
    console.log(`Imagen generada: ${image.output} (${WIDTH}×${HEIGHT})`);
  }
} finally {
  await browser.close();
}
