import { expect, test, type Page } from '@playwright/test';
import { stubTurnstile } from './helpers';
import { publishedPages, unlistedPages } from './pages';

const SITE = 'https://xaska.co';
const OG_IMAGE = `${SITE}/og/xaska-og.png`;
// Páginas con imagen para redes propia.
const OG_BY_PAGE: Record<string, string> = { '/aska': `${SITE}/og/aska-og.png` };

test.beforeEach(async ({ page }) => {
  await stubTurnstile(page);
});

async function meta(page: Page, selector: string): Promise<string | null> {
  return page.locator(selector).first().getAttribute('content');
}

async function jsonLd(page: Page): Promise<Record<string, unknown>[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  // JSON.parse falla (y la prueba también) si algún bloque no es JSON válido.
  return blocks.map((text) => JSON.parse(text) as Record<string, unknown>);
}

test.describe('metadatos por página', () => {
  for (const path of publishedPages) {
    test(`${path} tiene canonical, Open Graph, Twitter Card y JSON-LD válido`, async ({ page }) => {
      await page.goto(path);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(path === '/' ? `${SITE}/` : `${SITE}${path}`);

      const title = await page.title();
      expect(await meta(page, 'meta[property="og:title"]')).toBe(title);
      expect(await meta(page, 'meta[property="og:description"]')).toBe(
        await meta(page, 'meta[name="description"]'),
      );
      expect(await meta(page, 'meta[property="og:url"]')).toBe(canonical);
      const ogImage = OG_BY_PAGE[path] ?? OG_IMAGE;
      expect(await meta(page, 'meta[property="og:image"]')).toBe(ogImage);
      expect(await meta(page, 'meta[property="og:image:width"]')).toBe('1200');
      expect(await meta(page, 'meta[property="og:image:height"]')).toBe('630');
      expect(await meta(page, 'meta[property="og:locale"]')).toBe('es_CO');
      expect(await meta(page, 'meta[name="twitter:card"]')).toBe('summary_large_image');
      expect(await meta(page, 'meta[name="twitter:image"]')).toBe(ogImage);

      const data = await jsonLd(page);
      const org = data.find((d) => d['@type'] === 'Organization');
      expect(org, 'Organization').toBeDefined();
      expect(org?.['name']).toBe('XASKA');
      expect(org?.['url']).toBe(SITE);
      expect(org?.['areaServed']).toBe('CO');
      expect(org).not.toHaveProperty('legalName');
      expect(org?.['contactPoint']).toBeDefined();
      for (const d of data) expect(d['@context']).toBe('https://schema.org');
    });
  }

  test('títulos y descripciones no se repiten', async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of publishedPages) {
      await page.goto(path);
      titles.add(await page.title());
      descriptions.add((await meta(page, 'meta[name="description"]')) ?? '');
    }
    expect(titles.size).toBe(publishedPages.length);
    expect(descriptions.size).toBe(publishedPages.length);
  });

  test('XASKA POS declara SoftwareApplication sin precios ni calificaciones', async ({ page }) => {
    await page.goto('/productos/xaska-pos');
    const app = (await jsonLd(page)).find((d) => d['@type'] === 'SoftwareApplication');
    expect(app, 'SoftwareApplication').toBeDefined();
    expect(app?.['name']).toBe('XASKA POS');
    expect(app?.['applicationCategory']).toBe('BusinessApplication');
    expect(app?.['operatingSystem']).toBe('Web');
    expect(app).not.toHaveProperty('offers');
    expect(app).not.toHaveProperty('aggregateRating');
    expect(JSON.stringify(app).toLowerCase()).not.toContain('facturación');
  });

  test('las imágenes Open Graph existen y son PNG', async ({ request }) => {
    for (const file of ['/og/xaska-og.png', '/og/aska-og.png']) {
      const res = await request.get(file);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/png');
    }
  });
});

test.describe('sitemap y robots.txt', () => {
  test('el sitemap tiene exactamente las páginas publicadas', async ({ request }) => {
    const index = await request.get('/sitemap-index.xml');
    expect(index.status()).toBe(200);
    expect(await index.text()).toContain(`${SITE}/sitemap-0.xml`);

    const res = await request.get('/sitemap-0.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expected = publishedPages.map((p) => (p === '/' ? `${SITE}/` : `${SITE}${p}`));
    expect(locs.sort()).toEqual([...expected].sort());
  });

  test('el sitemap no incluye /hardware, las páginas del formulario ni la 404', async ({
    request,
  }) => {
    const xml = await (await request.get('/sitemap-0.xml')).text();
    expect(xml).not.toContain('/hardware');
    expect(xml).not.toContain('404');
    for (const path of unlistedPages) expect(xml).not.toContain(`${SITE}${path}<`);
  });

  test('robots.txt apunta al sitemap', async ({ request }) => {
    const text = await (await request.get('/robots.txt')).text();
    expect(text).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  });

  test('las páginas del formulario no se indexan', async ({ page }) => {
    for (const path of unlistedPages) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    }
  });
});

test.describe('analítica', () => {
  test('sin PUBLIC_CF_ANALYTICS_TOKEN no se carga ni se abre la CSP', async ({ page }) => {
    for (const path of ['/', '/contacto']) {
      await page.goto(path);
      await expect(page.locator('script[src*="cloudflareinsights"]')).toHaveCount(0);
      const csp = await page
        .locator('meta[http-equiv="content-security-policy"]')
        .getAttribute('content');
      expect(csp).not.toContain('cloudflareinsights');
    }
  });
});

test.describe('búsqueda local y buscadores con IA', () => {
  test('la portada tiene el negocio local en Ibagué y sus preguntas frecuentes', async ({
    page,
  }) => {
    await page.goto('/');
    const data = await jsonLd(page);
    const local = data.find((d) => d['@type'] === 'ProfessionalService');
    expect(local, 'ProfessionalService').toBeDefined();
    expect(JSON.stringify(local?.['address'])).toContain('Ibagué');
    expect(local?.['sameAs']).toContain('https://www.linkedin.com/company/xaska/');
    const org = data.find((d) => d['@type'] === 'Organization');
    expect(org?.['sameAs']).toContain('https://www.instagram.com/xaskapos/');
    await expect(
      page.getByRole('contentinfo').getByRole('list', { name: 'XASKA en redes' }).getByRole('link'),
    ).toHaveCount(3);
    const faq = data.find((d) => d['@type'] === 'FAQPage');
    const questions = (faq?.['mainEntity'] as unknown[] | undefined) ?? [];
    await expect(page.locator('#preguntas-inicio ~ div details')).toHaveCount(questions.length);
    expect(await page.title()).toBe('XASKA | Software POS para tiendas y pymes en Ibagué');
  });

  test('los precios de las preguntas de la portada son los de los planes', async ({ page }) => {
    await page.goto('/productos/xaska-pos');
    const plans = (await page.locator('#planes-seccion').textContent()) ?? '';
    const prices = [...plans.matchAll(/(\$[\d.]+)\s*al mes/g)].map((match) => match[1] ?? '');
    await page.goto('/');
    const answer = await page
      .locator('details', { hasText: '¿Cuánto cuesta XASKA POS?' })
      .textContent();
    expect(prices.length).toBeGreaterThan(0);
    for (const price of prices) expect(answer).toContain(price);
  });

  test('llms.txt resume el sitio con los planes y el contacto', async ({ request }) => {
    const response = await request.get('/llms.txt');
    expect(response.ok()).toBe(true);
    const text = await response.text();
    expect(text.startsWith('# XASKA')).toBe(true);
    expect(text).toContain('Plan Emprende');
    expect(text).toContain('soporte@xaska.co');
    expect(text).not.toMatch(/PENDIENTE|BORRADOR/);
  });
});
