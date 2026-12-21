#!/usr/bin/env node
/**
 * Guards the local image pipeline and asset hygiene:
 *
 *  1. sources.json <-> manifest.json <-> generated WebP files are consistent
 *  2. Every image id referenced in src/ exists in the manifest
 *  3. No remote image/font hotlinks or legacy src/imports references remain
 *  4. Referenced fonts and public brand assets exist
 *
 * Usage: pnpm images:check
 */
import fs from 'node:fs';
import path from 'node:path';
import { MANIFEST_FILE, OUTPUT_DIR, PUBLIC_DIR, ROOT, readSources, rel } from './lib.mjs';

const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

function walk(dir, filter, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, out);
    else if (filter(full)) out.push(full);
  }
  return out;
}

/* ── 1. Pipeline consistency ───────────────────────────────────────────── */

const sources = readSources();
const sourceIds = new Set(sources.map((s) => s.id));

let manifest = {};
try {
  manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
} catch (error) {
  fail(`Cannot read ${rel(MANIFEST_FILE)}: ${error.message}`);
}
const manifestIds = Object.keys(manifest);
const manifestIdSet = new Set(manifestIds);

for (const id of sourceIds) {
  if (!manifestIdSet.has(id)) fail(`Source "${id}" is missing from manifest.json — run "pnpm images:build"`);
}
for (const id of manifestIds) {
  if (!sourceIds.has(id)) fail(`Manifest entry "${id}" has no matching source in scripts/images/sources.json`);
}

const expectedWebps = new Set();
for (const [id, meta] of Object.entries(manifest)) {
  if (!Number.isFinite(meta.width) || meta.width <= 0 || !Number.isFinite(meta.height) || meta.height <= 0) {
    fail(`Manifest "${id}" has invalid width/height`);
    continue;
  }
  if (!Array.isArray(meta.widths) || meta.widths.length === 0) {
    fail(`Manifest "${id}" has no generated widths`);
    continue;
  }
  if (typeof meta.blur !== 'string' || !meta.blur.startsWith('data:image/webp;base64,')) {
    fail(`Manifest "${id}" is missing a WebP blur placeholder`);
  }
  let previous = 0;
  for (const width of meta.widths) {
    if (width <= previous) fail(`Manifest "${id}" widths are not ascending`);
    previous = width;
    if (width > meta.width) warn(`Manifest "${id}" width ${width} exceeds source width ${meta.width}`);
    const file = path.join(OUTPUT_DIR, `${id}-${width}.webp`);
    expectedWebps.add(path.resolve(file));
    if (!fs.existsSync(file)) fail(`Missing generated image: ${rel(file)}`);
  }
}

const actualWebps = walk(OUTPUT_DIR, (f) => f.endsWith('.webp'));
for (const file of actualWebps) {
  if (!expectedWebps.has(path.resolve(file))) fail(`Orphan WebP not in manifest: ${rel(file)}`);
}

/* ── 2/3. Source code hygiene ──────────────────────────────────────────── */

const SRC_DIR = path.join(ROOT, 'src');
const sourceFiles = walk(
  SRC_DIR,
  (f) => /\.(tsx?|css|mjs|js)$/.test(f) && !f.includes(`${path.sep}imports${path.sep}`),
);
const scanned = [...sourceFiles, path.join(ROOT, 'index.html')].filter((f) => fs.existsSync(f));

const FORBIDDEN_HOSTS =
  /https?:\/\/(?:[a-z0-9-]+\.)*(?:unsplash\.com|googleusercontent\.com|drive\.google\.com|agtwood\.com|googleapis\.com|gstatic\.com|jsdelivr\.net|cloudinary\.com|imgur\.com|ibb\.co|images\.pexels\.com|freepik\.com)\b/i;
const LOCAL_IMPORTS = /(?:from\s+|import\s*\(\s*)["'][^"']*\/imports\//;
const EXTERNAL_IMG_TAG = /<img\b[^>]*\bsrc\s*=\s*["'`{]\s*["'`]?https?:\/\//;
const EXTERNAL_CSS_URL = /url\(\s*["']?https?:\/\//;
const ID_PATTERN = /(?<![a-zA-Z0-9/_.-])(?:home|pages|brand|furniture|flooring|doors)\/[a-z0-9][a-z0-9/_-]*/g;

const referencedIds = new Map();
for (const file of scanned) {
  const text = fs.readFileSync(file, 'utf8');
  const relFile = rel(file);
  const lines = text.split(/\r?\n/);

  lines.forEach((line, i) => {
    const where = `${relFile}:${i + 1}`;
    const host = line.match(FORBIDDEN_HOSTS);
    if (host) fail(`Remote asset reference (${host[0]}) at ${where}`);
    if (LOCAL_IMPORTS.test(line)) fail(`Legacy src/imports reference at ${where}`);
    if (EXTERNAL_IMG_TAG.test(line)) fail(`Plain <img> with remote URL at ${where}`);
    if (EXTERNAL_CSS_URL.test(line)) fail(`Remote CSS url() at ${where}`);
  });

  // Collect image ids from code (not from the generated registry / manifest itself).
  if (!relFile.startsWith('src/assets/images/')) {
    for (const match of text.matchAll(ID_PATTERN)) {
      const id = match[0].replace(/[-/]+$/, '');
      if (id === 'doors/flush/flush' || id === 'flooring/agt') continue;
      if (!referencedIds.has(id)) referencedIds.set(id, relFile);
    }
  }
}

// Only treat candidates as image ids when they actually look like manifest ids
// or share a prefix with a manifest id; skip route/config strings.
for (const [id, file] of referencedIds) {
  if (manifestIdSet.has(id)) continue;
  const prefix = id.split('/').slice(0, 2).join('/');
  const knownPrefix = manifestIds.some((m) => m.startsWith(`${prefix}/`)) || manifestIds.includes(prefix);
  if (!knownPrefix) continue;
  fail(`Unknown image id "${id}" referenced in ${file} (not in manifest.json)`);
}

/* ── 4. Fonts & public brand assets ────────────────────────────────────── */

const FONTS_CSS = path.join(SRC_DIR, 'styles/fonts.css');
if (!fs.existsSync(FONTS_CSS)) {
  fail('Missing src/styles/fonts.css');
} else {
  const css = fs.readFileSync(FONTS_CSS, 'utf8');
  const fontUrls = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((m) => m[1]);
  if (fontUrls.length === 0) fail('src/styles/fonts.css declares no font URLs');
  for (const url of fontUrls) {
    if (/^https?:\/\//i.test(url)) {
      fail(`fonts.css still points at a remote URL: ${url}`);
      continue;
    }
    if (url.startsWith('/')) {
      const file = path.join(PUBLIC_DIR, url.slice(1));
      if (!fs.existsSync(file)) fail(`Font file referenced by fonts.css is missing: public${url}`);
    }
  }
}

const indexHtml = path.join(ROOT, 'index.html');
if (fs.existsSync(indexHtml)) {
  const html = fs.readFileSync(indexHtml, 'utf8');
  if (/fonts\.(googleapis|gstatic)\.com/i.test(html)) fail('index.html still loads Google Fonts');
  if (/\/favicon\.png/.test(html)) fail('index.html still references the old /favicon.png');
  for (const match of html.matchAll(/(?:href|src)="(\/[^"]+\.(?:woff2|ico|png|jpg|svg|webp))"/g)) {
    const file = path.join(PUBLIC_DIR, match[1].slice(1));
    if (!fs.existsSync(file)) fail(`index.html references missing public asset: ${match[1]}`);
  }
}

for (const name of ['favicon.ico', 'favicon-32x32.png', 'favicon-192x192.png', 'apple-touch-icon.png', 'og-image.jpg']) {
  if (!fs.existsSync(path.join(PUBLIC_DIR, name))) fail(`Missing public/${name} — run "pnpm images:brand"`);
}
for (const stale of ['favicon.png', 'CNAME~0fd7476d9a48a28dcf78c80048353e9e5c4c7d4c']) {
  if (fs.existsSync(path.join(PUBLIC_DIR, stale))) fail(`Stale file still present: public/${stale}`);
}
const cnameDir = path.join(PUBLIC_DIR, 'CNAME');
if (fs.existsSync(cnameDir) && fs.statSync(cnameDir).isDirectory()) {
  fail('Stale public/CNAME/ directory is still present');
}

/* ── Report ────────────────────────────────────────────────────────────── */

console.log(
  `Checked ${sourceIds.size} sources, ${manifestIds.length} manifest entries, ${actualWebps.length} WebP files, ${scanned.length} source files.`,
);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`\nFAILED (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('All image, font and asset checks passed.');
