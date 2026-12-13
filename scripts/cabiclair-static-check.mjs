import { chromium } from '/mnt/pid2/node_modules/playwright/index.mjs';
import { existsSync, globSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const url = 'http://127.0.0.1:8123/';
const output = 'generated-artifacts/cabiclair-static-check';
await mkdir(output, { recursive: true });
const html = await readFile('artifacts/cabiclair-premium/dist/public/index.html', 'utf8');
assert(!html.includes('noindex'));
assert(!html.includes('data:image/'));
assert(html.includes('rel="canonical" href="https://cabiclair.fr/"'));
assert(html.includes('"@type":"ProfessionalService"') || html.includes('"@type": "ProfessionalService"'));
const head = html.slice(0, html.indexOf('</head>'));
assert(head.includes('@font-face') && head.includes('instrument-sans-latin.woff2'));
assert(!head.includes('fonts.googleapis.com') && !head.includes('fonts.gstatic.com'));
assert(html.includes('au-coeur-de-soi.webp') && !html.includes('au-coeur-de-soi.png'));
const subRoutes = [
  { path: '/expertises/', file: 'expertises/index.html', canonical: 'https://cabiclair.fr/expertises/', needle: 'Essentiel' },
  { path: '/realisations/', file: 'realisations/index.html', canonical: 'https://cabiclair.fr/realisations/', needle: 'Sandrine' },
  { path: '/approche/', file: 'approche/index.html', canonical: 'https://cabiclair.fr/approche/', needle: 'Appel découverte' },
  { path: '/studio/', file: 'studio/index.html', canonical: 'https://cabiclair.fr/studio/', needle: 'Corentin' },
  { path: '/contact/', file: 'contact/index.html', canonical: 'https://cabiclair.fr/contact/', needle: 'Parlons de votre' },
];
for (const route of subRoutes) {
  const full = `artifacts/cabiclair-premium/dist/public/${route.file}`;
  assert(existsSync(full), `Missing pre-rendered route ${route.file}`);
  const content = await readFile(full, 'utf8');
  assert(!content.includes('noindex'), `Unexpected noindex in ${route.file}`);
  assert(content.includes(`rel="canonical" href="${route.canonical}"`), `Missing canonical in ${route.file}`);
  assert(content.includes('<h1'), `Missing h1 in ${route.file}`);
  assert(content.includes(route.needle), `Missing expected text in ${route.file}`);
}
assert(existsSync('artifacts/cabiclair-premium/dist/public/404.html'), 'Missing 404.html');
for (const asset of [
  'fonts/instrument-sans-latin.woff2',
  'fonts/instrument-sans-latin-ext.woff2',
  'au-coeur-de-soi.webp',
  'og-image.jpg',
]) assert(existsSync(`artifacts/cabiclair-premium/dist/public/${asset}`), `Missing built asset ${asset}`);
assert(!existsSync('artifacts/cabiclair-premium/dist/public/au-coeur-de-soi.png'));
assert(!existsSync('artifacts/cabiclair-premium/dist/public/index-reference.html'));
for (const id of ['top', 'offres', 'methode', 'questions', 'contact', 'apropos']) {
  assert(html.includes(`id="${id}"`), `Missing static section ${id}`);
}
assert(html.includes('Sandrine') && html.includes('Mentions légales'));
assert(!html.includes('JetBrains'));
assert(!html.includes('Trois galets, un équilibre. Défilez.'));
assert(html.includes('Dernier site livré :'));
assert(html.includes('Praticien en hypnose à Houilles'));
const browser = await chromium.launch({
  executablePath: globSync('/nix/store/*playwright-chromium*/chrome-linux*/chrome')[0],
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const results = [];
try {
  for (const mode of ['normal', 'offscreen', 'reduced', 'no-webgl', 'no-js']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      javaScriptEnabled: mode !== 'no-js',
      reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
    });
    if (mode === 'no-webgl') await context.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return String(type).startsWith('webgl') ? null : original.call(this, type, ...args);
      };
    });
    if (mode === 'offscreen') await context.addInitScript(() => {
      const NativeObserver = window.IntersectionObserver;
      window.IntersectionObserver = class extends NativeObserver {
        constructor(callback, options) {
          super(callback, options);
          this.isSculpture = options?.threshold === 0.01;
        }
        observe(el) {
          if (!this.isSculpture) super.observe(el);
        }
      };
    });
    const page = await context.newPage();
    const errors = [];
    const chunks = [];
    const missing = [];
    const fonts = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', r => { if (r.url().includes('/assets/') && r.url().endsWith('.js')) chunks.push(r.url()); });
    page.on('request', r => { if (r.url().includes('/fonts/instrument-sans-')) fonts.push(r.url()); });
    page.on('response', r => { if (r.url().startsWith(url) && r.status() >= 400) missing.push(r.url()); });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    assert(fonts.some(f => f.endsWith('/fonts/instrument-sans-latin.woff2')), 'Instrument Sans local font did not load');
    assert(await page.evaluate(() => document.fonts.check('16px "Instrument Sans"')), 'Instrument Sans is unavailable');
    const signature = page.getByTestId('hero-signature');
    assert.equal(await signature.locator('img').getAttribute('alt'), '');
    const portrait = await signature.locator('img').boundingBox();
    assert(Math.abs(portrait.width - 44) < 0.1);
    assert(Math.abs(portrait.height - 44) < 0.1);
    for (const line of await signature.locator('p').all()) {
      const metrics = await line.evaluate(el => {
        const style = getComputedStyle(el);
        return { height: el.getBoundingClientRect().height, line: parseFloat(style.lineHeight), right: el.getBoundingClientRect().right };
      });
      assert(metrics.height < metrics.line * 1.5, 'Signature wrapped onto extra lines');
      assert(metrics.right <= 390, 'Signature overflowed viewport');
    }
    if (mode === 'normal') {
      await page.screenshot({ path: `${output}/mobile-hero-labels.png` });
      const styles = await page.locator('.eyebrow, .mono').evaluateAll(els => els.map(el => {
        const s = getComputedStyle(el);
        return { font: s.fontFamily, transform: s.textTransform, size: parseFloat(s.fontSize), spacing: s.letterSpacing };
      }));
      assert(styles.every(s => s.font.includes('Instrument Sans') && s.transform === 'none' && s.size >= 14 && s.size <= 15 && ['normal', '0px'].includes(s.spacing)));
      const link = page.locator('.cab-hero-delivery a');
      assert.equal(await link.getAttribute('href'), 'https://aucoeurdesoi57.com');
      assert.equal(await link.getAttribute('target'), '_blank');
      assert.equal(await link.getAttribute('rel'), 'noopener');
    }
    if (mode === 'normal') {
      const figure = page.locator('.cab-hero figure');
      await figure.scrollIntoViewIfNeeded();
      await page.waitForSelector('canvas');
      await page.waitForFunction(() => {
        const canvas = document.querySelector('canvas');
        return canvas && canvas.width > 0 && canvas.height > 0;
      });
      await page.waitForTimeout(1200);
      await page.getByTestId('button-toggle-sculpture').click();
      assert.equal(await page.getByTestId('button-toggle-sculpture').getAttribute('aria-pressed'), 'true');
      const pauseStyle = await page.getByTestId('button-toggle-sculpture').evaluate(el => {
        const s = getComputedStyle(el);
        return { size: s.fontSize, transform: s.textTransform, spacing: s.letterSpacing };
      });
      assert.equal(pauseStyle.size, '13px');
      assert.equal(pauseStyle.transform, 'none');
      assert(['normal', '0px'].includes(pauseStyle.spacing));
      await page.screenshot({ path: `${output}/mobile-3d.png` });
      assert(chunks.some(c => c.includes('Sculpture3D')), '3D chunk never requested');
    } else {
      assert.equal(await page.locator('canvas').count(), 0, `${mode}: unexpected canvas`);
      assert(!chunks.some(c => c.includes('Sculpture3D')), `${mode}: unexpected 3D download`);
    }
    if (mode === 'no-js') {
      assert(await page.locator('h1').isVisible());
      await page.locator('#apropos').scrollIntoViewIfNeeded();
      assert(await page.locator('#founder-title').isVisible());
      await page.getByTestId('button-faq-0').click();
      assert(await page.getByTestId('button-faq-0').locator('..').locator('p').isVisible());
    }
    assert.equal(missing.length, 0, `Missing assets: ${missing}`);
    assert.equal(errors.length, 0, `Runtime errors: ${errors}`);
    results.push({ mode, engine: 'Chromium (not Safari)', chunks, errors, missing });
    await context.close();
  }
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 790 } });
  const desktopErrors = [];
  desktop.on('pageerror', e => desktopErrors.push(e.message));
  await desktop.goto(url, { waitUntil: 'networkidle' });
  const buttons = await Promise.all([
    desktop.getByTestId('link-hero-book').boundingBox(),
    desktop.getByTestId('link-hero-offers').boundingBox(),
  ]);
  assert(buttons.every(b => b && b.y + b.height <= 790), `Hero buttons below fold: ${JSON.stringify(buttons)}`);
  assert.equal(await desktop.locator('#offres article .mono.opacity-60').count(), 0, 'Offer letter badges remain');
  await desktop.screenshot({ path: `${output}/desktop-1440x790.png` });
  assert.equal(desktopErrors.length, 0, `Desktop errors: ${desktopErrors}`);
  results.push({ mode: 'desktop-1440x790', buttons, errors: desktopErrors });

  // Client-side navigation across all routes
  const navMissing = [];
  desktop.on('response', r => { if (r.url().startsWith(url) && r.status() >= 400) navMissing.push(r.url()); });
  for (const [id, expectedPath, titlePart] of [
    ['expertises', '/expertises', 'Expertises'],
    ['realisations', '/realisations', 'Réalisations'],
    ['approche', '/approche', 'approche'],
    ['studio', '/studio', 'studio'],
    ['contact', '/contact', 'Contact'],
  ]) {
    await desktop.getByTestId(`link-nav-${id}`).click();
    await desktop.waitForFunction(p => window.location.pathname.replace(/\/+$/, '') === p, expectedPath);
    assert(await desktop.locator('h1').isVisible(), `h1 not visible after navigating to ${expectedPath}`);
    const t = await desktop.title();
    assert(t.toLowerCase().includes(titlePart.toLowerCase()), `Unexpected title "${t}" on ${expectedPath}`);
  }
  assert.equal(navMissing.length, 0, `Missing assets during navigation: ${navMissing}`);

  // Direct URL visits on pre-rendered sub-routes (with JS and without JS)
  for (const jsEnabled of [true, false]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: jsEnabled });
    const p = await ctx.newPage();
    const routeErrors = [];
    const routeMissing = [];
    p.on('pageerror', e => routeErrors.push(e.message));
    p.on('console', m => { if (m.type() === 'error') routeErrors.push(m.text()); });
    p.on('response', r => { if (r.url().startsWith(url) && r.status() >= 400) routeMissing.push(r.url()); });
    for (const route of subRoutes) {
      await p.goto(`http://127.0.0.1:8123${route.path}`, { waitUntil: 'networkidle' });
      assert(await p.locator('h1').isVisible(), `Direct visit h1 not visible on ${route.path} (js=${jsEnabled})`);
    }
    assert.equal(routeErrors.length, 0, `Direct route errors (js=${jsEnabled}): ${routeErrors}`);
    assert.equal(routeMissing.length, 0, `Direct route missing assets (js=${jsEnabled}): ${routeMissing}`);
    results.push({ mode: `direct-subroutes-js-${jsEnabled}`, count: subRoutes.length, errors: routeErrors, missing: routeMissing });
    await ctx.close();
  }

  await desktop.close();
} finally {
  await browser.close();
}
await writeFile(`${output}/report.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
