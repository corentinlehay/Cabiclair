// Read-only reference checks. Never click contact links or calendar slots.
import { chromium } from '/mnt/pid2/node_modules/playwright/index.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { globSync } from 'node:fs';

const output = 'generated-artifacts/cabiclair';
await mkdir(output, { recursive: true });
const executablePath = globSync('/nix/store/*playwright-chromium*/chrome-linux*/chrome')[0];
if (!executablePath) throw new Error('Chromium not found');
const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
const results = { checkedAt: new Date().toISOString(), viewports: [], errors: [], failedRequests: [], blockedWrites: [] };
try {
  const context = await browser.newContext({ colorScheme: 'light' });
  await context.route('**/*', async route => {
    const request = route.request();
    if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method())) {
      results.blockedWrites.push({ method: request.method(), url: request.url() });
      return route.abort('blockedbyclient');
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.on('pageerror', error => results.errors.push(error.message));
  page.on('requestfailed', request => results.failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));
  for (const width of [375, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('http://localhost:80/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    const snapshot = await page.evaluate(() => ({
      title: document.title,
      viewport: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
        .map(a => a.getAttribute('href')).filter(h => h !== '#' && !document.getElementById(h.slice(1))),
      brokenImages: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')),
      forms: document.forms.length,
      externalLinks: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('#')))],
      video: [...document.querySelectorAll('video')].map(v => ({ readyState: v.readyState, error: v.error?.message ?? null, width: v.videoWidth })),
    }));
    await page.locator('.faq details summary').first().click();
    snapshot.faqOpens = await page.locator('.faq details').first().getAttribute('open') !== null;
    await page.locator('.legal summary').click();
    snapshot.legalOpens = await page.locator('.legal').getAttribute('open') !== null;
    await page.locator('a[href="#offres"]').first().click();
    snapshot.offersFocus = await page.evaluate(() => document.activeElement?.id);
    await page.locator('a[href="#reserver"]').first().click();
    await page.waitForTimeout(2000);
    snapshot.reservationFocus = await page.evaluate(() => document.activeElement?.id);
    snapshot.calendarFrames = page.frames().filter(f => /cal\.com/.test(f.url())).map(f => ({ url: f.url() }));
    const calendar = page.frames().find(f => /cal\.com/.test(f.url()));
    if (calendar) snapshot.calendarText = (await calendar.locator('body').innerText().catch(e => String(e))).slice(0, 2400);
    await page.screenshot({ path: `${output}/calendar-${width}.png`, fullPage: false });
    await page.locator('a.brand').click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${output}/browser-${width}.png`, fullPage: true });
    results.viewports.push(snapshot);
  }
  await page.locator('#anim-toggle').click();
  results.pauseWorks = await page.locator('.scene').evaluate(el => el.classList.contains('is-paused'));
  await page.locator('#copy-email').click();
  results.copyFeedback = await page.locator('#copy-email').innerText();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  results.reducedMotion = await page.evaluate(() => ({
    matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
    pauseButtonDisplay: getComputedStyle(document.querySelector('#anim-toggle')).display,
    videoPaused: document.querySelector('video').paused,
  }));
  const signature = await page.goto('http://localhost:80/signature.html');
  results.signatureStatus = signature.status();
} finally {
  await browser.close();
  await writeFile(`${output}/browser-results.json`, JSON.stringify(results, null, 2));
}
console.log(JSON.stringify(results, null, 2));
