import { build } from 'vite';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const configFile = path.join(root, 'vite.config.ts');
const outDir = path.join(root, 'dist/public');
const serverDir = path.join(root, 'dist/prerender');

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function applyRouteHead(template, { title, description, canonical, jsonLd }) {
  let out = template;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(description)}" />`,
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
  );
  if (jsonLd) {
    out = out.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n      ${JSON.stringify(jsonLd)}\n    </script>`,
    );
  }
  return out;
}

await build({ configFile, build: { manifest: true, assetsInlineLimit: 0 } });
await build({
  configFile,
  publicDir: false,
  build: {
    ssr: path.join(root, 'src/entry-server.tsx'),
    outDir: serverDir,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
  },
});

const { render, ROUTES, NOT_FOUND_META, getJsonLd } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.mjs')).href
);

const indexFile = path.join(outDir, 'index.html');
const template = await readFile(indexFile, 'utf8');

let totalHtmlBytes = 0;
for (const route of ROUTES) {
  const html = render(route.path);
  if (!html.includes('<h1')) {
    throw new Error(`Incomplete static render for route ${route.path}: missing <h1>`);
  }
  if (route.path === '/' && !html.includes('Sandrine')) {
    throw new Error('Incomplete static render for /: missing testimonial');
  }
  const pageHtml = applyRouteHead(template, {
    title: route.title,
    description: route.description,
    canonical: route.canonical,
    jsonLd: getJsonLd(route),
  }).replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const targetFile =
    route.path === '/'
      ? indexFile
      : path.join(outDir, route.path.replace(/^\/+/, ''), 'index.html');
  await mkdir(path.dirname(targetFile), { recursive: true });
  await writeFile(targetFile, pageHtml);
  totalHtmlBytes += Buffer.byteLength(html);
}

const notFoundHtml = render('/404');
const notFoundPage = applyRouteHead(template, {
  title: NOT_FOUND_META.title,
  description: NOT_FOUND_META.description,
  canonical: NOT_FOUND_META.canonical,
  jsonLd: null,
}).replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`);
await writeFile(path.join(outDir, '404.html'), notFoundPage);

const manifest = JSON.parse(await readFile(path.join(outDir, '.vite/manifest.json'), 'utf8'));
const initial = new Set();
function collect(key) {
  const entry = manifest[key];
  if (!entry || initial.has(entry.file)) return;
  initial.add(entry.file);
  for (const dep of entry.imports || []) collect(dep);
}
for (const [key, value] of Object.entries(manifest)) if (value.isEntry) collect(key);
let bytes = 0;
for (const f of initial) bytes += (await readFile(path.join(outDir, f))).length;
if (bytes >= 300000) throw new Error(`Initial JavaScript ${bytes} bytes exceeds 300 kB`);
console.log(
  `Pre-rendered ${ROUTES.length} routes + 404 (${totalHtmlBytes} HTML bytes total); initial JavaScript: ${bytes} bytes (uncompressed, 3D excluded).`,
);
await rm(serverDir, { recursive: true, force: true });
