#!/usr/bin/env node
/**
 * Prerenders every EN and AR route to static HTML after the client + SSR builds.
 *
 *   pnpm build:client  → dist/ (index.html template + hashed assets)
 *   pnpm build:server  → dist-ssr/entry-server.js (renderToString bundle)
 *   node scripts/prerender.mjs → dist/<route>/index.html for all 26 URLs,
 *                                dist/404.html and dist/sitemap.xml
 *
 * Each page gets its own <html lang/dir>, title, description, canonical,
 * hreflang alternates, Open Graph/Twitter tags, breadcrumb JSON-LD, language
 * appropriate font preload, and fully rendered markup inside #root so Google
 * and social crawlers see the content without executing JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');
const BASE = 'https://achaiawood.com';

function fail(message) {
  console.error(`\nPrerender failed: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(SSR_ENTRY)) fail(`Missing SSR bundle at ${path.relative(ROOT, SSR_ENTRY)} — run "vite build --ssr src/entry-server.tsx --outDir dist-ssr" first.`);

const { render, renderSitemapXml, ROUTE_DEFS, localizePath } = await import(pathToFileURL(SSR_ENTRY).href);

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const templatePath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(templatePath)) fail('Missing dist/index.html — run "vite build" first.');
const template = fs.readFileSync(templatePath, 'utf8');

for (const marker of ['<!--seo:start-->', '<!--seo:end-->', '<!--app:start-->', '<!--app:end-->', '<!--fonts:start-->', '<!--fonts:end-->']) {
  if (!template.includes(marker)) fail(`index.html template is missing marker ${marker}`);
}

function replaceBetween(source, startMarker, endMarker, replacement) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  if (start === -1 || end === -1) fail(`Could not find markers ${startMarker} … ${endMarker}`);
  return source.slice(0, start + startMarker.length) + replacement + source.slice(end);
}

const EN_FONT_PRELOADS = `
    <link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/cormorant-latin.woff2" as="font" type="font/woff2" crossorigin />
    `;

const AR_FONT_PRELOADS = `
    <link rel="preload" href="/fonts/cairo-arabic.woff2" as="font" type="font/woff2" crossorigin />
    `;

const checkedAssets = new Map();
function assertAssetsExist(html, label) {
  const matches = new Set();
  for (const match of html.matchAll(/(?:href|src|content|srcSet|srcset)="([^"]+)"/g)) {
    for (const url of match[1].matchAll(/(\/assets\/[A-Za-z0-9_.-]+\.(?:webp|js|css|png|jpe?g|svg|woff2?))/g)) {
      matches.add(url[1]);
    }
  }
  for (const url of matches) {
    if (checkedAssets.has(url)) {
      if (checkedAssets.get(url) !== true) fail(`${label} references missing build asset ${url}`);
      continue;
    }
    const exists = fs.existsSync(path.join(DIST_DIR, url.slice(1)));
    checkedAssets.set(url, exists);
    if (!exists) fail(`${label} references missing build asset ${url}`);
  }
}

function buildPage(url, { notFound = false, expected } = {}) {
  const result = render(url);
  const { html, seo, head, lang, dir } = result;

  if (notFound) {
    if (seo.status !== 404) fail(`Expected 404 metadata for ${url}, got ${seo.status}`);
    if (!head.includes('noindex')) fail('404 head metadata must be noindex');
    if (!html.includes('<h1')) fail(`404 page did not render an <h1>`);
    if (!html.includes('data-not-found="true"')) fail('404 page did not render NotFoundPage');
  } else {
    if (seo.status !== 200) fail(`Route ${url} resolved to status ${seo.status} instead of 200`);
    if (seo.lang !== expected.lang) fail(`Route ${url} rendered lang "${seo.lang}", expected "${expected.lang}"`);
    if (seo.basePath !== expected.basePath) fail(`Route ${url} resolved to base path "${seo.basePath}", expected "${expected.basePath}"`);
    if (!seo.canonical || !seo.canonical.startsWith(BASE)) fail(`Route ${url} is missing a canonical URL`);
    for (const required of [`<link rel="canonical" href="${seo.canonical}"`, '<link rel="alternate" hreflang="en"', '<link rel="alternate" hreflang="ar"', '<link rel="alternate" hreflang="x-default"']) {
      if (!head.includes(required)) fail(`Route ${url} head is missing ${required}`);
    }
    if (!html.includes('<header') || !html.includes('<footer')) fail(`Route ${url} SSR markup is missing header/footer`);
    if (!/<h1[\s>]/.test(html)) fail(`Route ${url} SSR markup has no <h1> heading`);
    if (html.includes('boot-shell')) fail(`Route ${url} still contains the boot shell`);
  }

  let page = template.replace(/<html\b[^>]*>/, `<html lang="${lang}" dir="${dir}">`);
  page = replaceBetween(page, '<!--seo:start-->', '<!--seo:end-->', `\n    ${head}\n    `);
  page = replaceBetween(page, '<!--fonts:start-->', '<!--fonts:end-->', lang === 'ar' ? AR_FONT_PRELOADS : EN_FONT_PRELOADS);
  page = replaceBetween(page, '<!--app:start-->', '<!--app:end-->', html);
  if (notFound) {
    page = page.replace('<div id="root">', '<div id="root" data-prerender-status="404">');
  }

  assertAssetsExist(page, url);
  return { page, seo, html };
}

function writePage(relFile, contents) {
  const target = path.join(DIST_DIR, relFile);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents, 'utf8');
}

const t0 = Date.now();
let pageCount = 0;

for (const def of ROUTE_DEFS) {
  for (const lang of ['en', 'ar']) {
    const localizedPath = localizePath(def.path, lang);
    const relFile = localizedPath === '/' ? 'index.html' : `${localizedPath.slice(1)}index.html`;
    const { page, seo } = buildPage(localizedPath, {
      expected: { lang, basePath: def.path },
    });

    // Sanity check the generated document itself.
    if (seo.path !== localizedPath) fail(`Route ${localizedPath} resolved to path ${seo.path}`);
    if (!localizedPath.endsWith('/')) fail(`Canonical path ${localizedPath} must end with a slash`);
    if (!page.includes(`<html lang="${lang}" dir="${seo.dir}">`)) fail(`Bad <html> attributes for ${localizedPath}`);
    if (!page.includes(`<link rel="canonical" href="${BASE}${localizedPath}"`)) fail(`Canonical mismatch for ${localizedPath}`);
    if (!page.includes(`<title>${escapeHtml(seo.title)}</title>`)) fail(`Title mismatch for ${localizedPath}`);
    writePage(relFile, page);
    pageCount++;
    console.log(`  ✓ ${localizedPath} → dist/${relFile} (${lang.toUpperCase()})`);
  }
}

// Custom 404 page (Cloudflare Pages serves this for unknown paths with status 404).
{
  const { page } = buildPage('/__not-found__', { notFound: true });
  if (!page.includes('<meta name="robots" content="noindex, follow"')) fail('404 page must be noindex');
  writePage('404.html', page);
  console.log('  ✓ 404 → dist/404.html (EN, noindex)');
}

// Sitemap with both languages and hreflang alternates.
{
  const lastmod = new Date().toISOString().slice(0, 10);
  const xml = renderSitemapXml(lastmod);
  const locCount = (xml.match(/<loc>/g) ?? []).length;
  const expectedCount = ROUTE_DEFS.length * 2;
  if (locCount !== expectedCount) fail(`Sitemap has ${locCount} URLs, expected ${expectedCount}`);
  writePage('sitemap.xml', xml);
  console.log(`  ✓ sitemap.xml (${locCount} URLs, lastmod ${lastmod})`);
}

const elapsed = Date.now() - t0;
console.log(`\nPrerendered ${pageCount} pages (${ROUTE_DEFS.length} routes × EN/AR) + 404.html + sitemap.xml in ${elapsed}ms`);
console.log(`Verified ${checkedAssets.size} referenced build assets exist in dist/.`);
