import { chromium } from '/mnt/pid2/node_modules/playwright/index.mjs';
import { globSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const out = 'generated-artifacts/cabiclair-premium';
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: globSync('/nix/store/*playwright-chromium*/chrome-linux*/chrome')[0],
  args: ['--no-sandbox'],
});
const report = { checkedAt: new Date().toISOString(), errors: [], badResponses: [], blockedWrites: [], viewports: [] };
const original = await readFile('artifacts/cabiclair-reference/source/index.html', 'utf8');
const url = 'http://localhost:80/cabiclair-premium/';
try {
  const context = await browser.newContext({ colorScheme: 'light' });
  await context.route('**/*', route => {
    const r = route.request();
    if (!['GET', 'HEAD', 'OPTIONS'].includes(r.method())) {
      report.blockedWrites.push({ url: r.url(), method: r.method() });
      return route.abort();
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) report.badResponses.push({ url: r.url(), status: r.status() }); });
  for (const width of [375, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const row = await page.evaluate(() => ({
      width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
      title: document.title,
      sections: [...document.querySelectorAll('main > section')].map(s => s.id),
      anchorsMissing: [...document.querySelectorAll('a[href^="#"]')].map(a => a.hash).filter(h => h && !document.getElementById(h.slice(1))),
      canvas: document.querySelectorAll('canvas').length,
      calInitiallyAbsent: ![...document.scripts].some(s => s.src.includes('cal.com')),
    }));
    if (width < 768) {
      await page.getByTestId('button-menu').click();
      row.mobileMenuOpen = await page.getByTestId('button-menu').getAttribute('aria-expanded') === 'true';
      await page.getByTestId('button-menu').click();
    }
    await page.getByTestId('link-hero-offers').click();
    await page.waitForFunction(() => Math.abs(document.getElementById('offres').getBoundingClientRect().top - 84) < 20);
    row.offersInViewport = await page.locator('#offres').evaluate(el => Math.abs(el.getBoundingClientRect().top) < innerHeight);
    await page.getByTestId('button-device-mobile').click();
    await page.waitForTimeout(700);
    row.mobileDemoPressed = await page.getByTestId('button-device-mobile').getAttribute('aria-pressed');
    row.demoWidth = await page.getByTestId('demo-frame').evaluate(el => el.getBoundingClientRect().width);
    await page.getByTestId('button-demo-nav-Séances').click();
    row.demoSessions = await page.getByRole('heading', { name: "Déroulé d'une séance", exact: true }).isVisible();
    await page.getByTestId('button-demo-nav-Tarifs').click();
    row.demoPrices = await page.getByText("Tarifs fictifs, à titre d'exemple de mise en page.", { exact: true }).isVisible();
    const requests = [];
    const onRequest = r => { if (!['websocket', 'font', 'image'].includes(r.resourceType())) requests.push(r.url()); };
    page.on('request', onRequest);
    await page.getByTestId('button-demo-nav-Réserver').click();
    row.confirmDisabledInitially = await page.getByTestId('button-demo-confirm').isDisabled();
    await page.getByTestId('button-demo-day-Mer.').click();
    await page.getByTestId('button-demo-time-14 h').click();
    await page.getByTestId('button-demo-confirm').click();
    row.simulationMessage = await page.getByTestId('status-demo-confirm').innerText();
    await page.getByTestId('button-demo-reset').click();
    row.resetWorks = await page.getByTestId('button-demo-confirm').isDisabled();
    row.demoNetworkRequests = requests;
    page.off('request', onRequest);
    await page.getByTestId('button-device-desktop').click();
    row.desktopDemoPressed = await page.getByTestId('button-device-desktop').getAttribute('aria-pressed');
    await page.getByTestId('button-faq-0').click();
    row.faqOpens = await page.getByTestId('button-faq-0').evaluate(el => el.parentElement.open);
    await page.getByTestId('button-legal').click();
    row.legalOpens = await page.getByTestId('button-legal').evaluate(el => el.parentElement.open);
    await page.getByTestId('button-testimonial-more').click();
    row.fullTestimonialVisible = await page.getByText('Je suis ravie du résultat et je le remercie encore pour son investissement et la qualité de son travail.', { exact: true }).isVisible();
    await page.evaluate(async () => {
      for (const el of document.querySelectorAll('main > section')) {
        el.scrollIntoView({ behavior: 'instant' });
        await new Promise(resolve => setTimeout(resolve, 80));
      }
      scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(500);
    row.images = await page.locator('img').evaluateAll(imgs => imgs.map(i => ({ src: i.getAttribute('src'), loaded: i.complete && i.naturalWidth > 0 })));
    row.finalScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    await page.screenshot({ path: `${out}/page-${width}.png`, fullPage: true });
    report.viewports.push(row);
  }
  const sculpture = page.getByTestId('button-toggle-sculpture');
  if (await sculpture.count()) {
    await sculpture.click();
    report.sculpturePause = await sculpture.getAttribute('aria-pressed');
  }
  report.preservedContent = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'text/html');
    const normalize = s => s.replace(/\s+/g, ' ').trim();
    const actual = normalize(document.body.textContent ?? '');
    const expected = [...doc.querySelectorAll('#offres p, #offres li, #methode p, #methode h3, #questions summary, #questions p, .legal p, .about-text p, .pull p, .work p')].map(e => normalize(e.textContent ?? '')).filter(Boolean);
    return { total: expected.length, missing: expected.filter(t => !actual.includes(t)) };
  }, original);
  await page.getByTestId('button-load-cal').click();
  await page.waitForTimeout(7000);
  report.calendarFrames = page.frames().filter(f => /cal\.com/.test(f.url())).map(f => f.url());
  const calendar = page.frames().find(f => /cal\.com/.test(f.url()));
  report.calendarText = calendar ? (await calendar.locator('body').innerText()).slice(0, 1500) : null;
  await page.screenshot({ path: `${out}/real-calendar.png` });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  report.reducedMotion = await page.evaluate(() => ({
    requested: matchMedia('(prefers-reduced-motion: reduce)').matches,
    sculptureToggleAbsent: !document.querySelector('[data-testid="button-toggle-sculpture"]'),
    revealOpacity: getComputedStyle(document.querySelector('h1')).opacity,
  }));
  const noGL = await context.newPage();
  await noGL.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      if (kind === 'webgl' || kind === 'webgl2' || kind === 'experimental-webgl') return null;
      return original.call(this, kind, ...args);
    };
  });
  await noGL.setViewportSize({ width: 390, height: 844 });
  await noGL.goto(url, { waitUntil: 'networkidle' });
  report.noWebGL = {
    fallbackVisible: await noGL.getByRole('img', { name: /Sculpture Cabiclair.*version statique/ }).isVisible(),
    h1Visible: await noGL.locator('h1').isVisible(),
    canvasCount: await noGL.locator('canvas').count(),
  };
  await noGL.screenshot({ path: `${out}/no-webgl-mobile.png`, fullPage: false });
} finally {
  await browser.close();
  await writeFile(`${out}/checks.json`, JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report, null, 2));
