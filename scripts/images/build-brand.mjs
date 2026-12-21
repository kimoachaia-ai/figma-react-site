#!/usr/bin/env node
/**
 * Generates lightweight brand assets from the raw logo and project photos:
 *   public/favicon.ico, favicon-32x32.png, favicon-192x192.png, apple-touch-icon.png
 *   public/og-image.jpg (1200x630 social share card)
 *
 * The display logo itself (brand/logo-*.webp) is produced by build-images.mjs.
 *
 * Usage: node scripts/images/build-brand.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PUBLIC_DIR, findCachedRaw, formatBytes, rel } from './lib.mjs';

const BG_DARK = '#0A0806';
const BG_BROWN = '#1A120F';
const GOLD = '#C4A57B';
const BEIGE = '#D4C5B0';

/** Packs PNG buffers into a Windows .ico container (PNG-compressed entries, fine for all browsers). */
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);
  const directory = Buffer.alloc(16 * entries.length);
  let offset = header.length + directory.length;
  entries.forEach(({ size, png }, i) => {
    const base = i * 16;
    directory.writeUInt8(size >= 256 ? 0 : size, base);
    directory.writeUInt8(size >= 256 ? 0 : size, base + 1);
    directory.writeUInt8(0, base + 2); // palette
    directory.writeUInt8(0, base + 3); // reserved
    directory.writeUInt16LE(1, base + 4); // planes
    directory.writeUInt16LE(32, base + 6); // bpp
    directory.writeUInt32LE(png.length, base + 8);
    directory.writeUInt32LE(offset, base + 12);
    offset += png.length;
  });
  return Buffer.concat([header, directory, ...entries.map((e) => e.png)]);
}

async function makeIcon(logoTrimmed, size, { background = null, padding = 0.08 } = {}) {
  const inner = Math.round(size * (1 - padding * 2));
  const logo = await sharp(logoTrimmed)
    .resize({ width: inner, height: inner, fit: 'inside' })
    .png()
    .toBuffer();
  const meta = await sharp(logo).metadata();
  const canvas = sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: background ?? { r: 0, g: 0, b: 0, alpha: 0 },
    },
  }).composite([
    {
      input: logo,
      left: Math.round((size - meta.width) / 2),
      top: Math.round((size - meta.height) / 2),
    },
  ]);
  return canvas.png({ compressionLevel: 9 }).toBuffer();
}

async function main() {
  const logoRaw = findCachedRaw('brand/logo');
  const kitchenRaw = findCachedRaw('home/hero-kitchen');
  if (!logoRaw) throw new Error('Missing raw brand/logo — run "pnpm images:fetch" first');
  if (!kitchenRaw) throw new Error('Missing raw home/hero-kitchen — run "pnpm images:fetch" first');

  const written = [];
  const write = (file, buffer) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, buffer);
    written.push({ file, bytes: buffer.length });
  };

  const logoTrimmed = await sharp(logoRaw).trim({ threshold: 1 }).png().toBuffer();

  // ── Favicons ─────────────────────────────────────────────────────────────
  const icoSizes = [16, 32, 48];
  const icoEntries = [];
  for (const size of icoSizes) {
    icoEntries.push({ size, png: await makeIcon(logoTrimmed, size, { padding: 0.02 }) });
  }
  write(path.join(PUBLIC_DIR, 'favicon.ico'), buildIco(icoEntries));
  write(path.join(PUBLIC_DIR, 'favicon-32x32.png'), icoEntries[1].png);
  write(path.join(PUBLIC_DIR, 'favicon-192x192.png'), await makeIcon(logoTrimmed, 192, { padding: 0.05 }));
  write(
    path.join(PUBLIC_DIR, 'apple-touch-icon.png'),
    await makeIcon(logoTrimmed, 180, { background: BG_BROWN, padding: 0.1 })
  );

  // ── Open Graph card (1200x630) ───────────────────────────────────────────
  const W = 1200;
  const H = 630;
  const logo = await sharp(logoTrimmed).resize({ width: 132 }).png().toBuffer();
  const logoMeta = await sharp(logo).metadata();
  const bg = await sharp(kitchenRaw)
    .rotate()
    .resize(W, H, { fit: 'cover', position: 'right' })
    .modulate({ brightness: 0.9, saturation: 0.95 })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();

  const overlay = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${BG_DARK}" stop-opacity="0.97"/>
          <stop offset="0.42" stop-color="${BG_DARK}" stop-opacity="0.9"/>
          <stop offset="0.62" stop-color="${BG_DARK}" stop-opacity="0.48"/>
          <stop offset="0.8" stop-color="${BG_DARK}" stop-opacity="0.05"/>
          <stop offset="1" stop-color="${BG_DARK}" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stop-color="${BG_DARK}" stop-opacity="0"/>
          <stop offset="1" stop-color="${BG_DARK}" stop-opacity="0.55"/>
        </linearGradient>
        <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${GOLD}" stop-opacity="0.9"/>
          <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#shade)"/>
      <rect width="${W}" height="${H}" fill="url(#bottom)"/>
      <rect x="76" y="292" width="64" height="3" fill="${GOLD}"/>
      <text x="76" y="372" font-family="Georgia, 'Times New Roman', serif" font-size="60" font-weight="700" fill="${BEIGE}">Crafted in wood.</text>
      <text x="76" y="442" font-family="Georgia, 'Times New Roman', serif" font-size="60" font-weight="700" font-style="italic" fill="${GOLD}">Trusted since 1950.</text>
      <text x="76" y="498" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="${BEIGE}" fill-opacity="0.82">Doors · Laminate Flooring · Lumber &amp; Veneer · Custom Furniture</text>
      <rect x="76" y="544" width="420" height="1" fill="url(#rule)"/>
      <text x="76" y="586" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="1.5" fill="${GOLD}">achaiawood.com</text>
      <text x="250" y="586" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${BEIGE}" fill-opacity="0.65">· Egypt</text>
    </svg>`);

  const og = await sharp(bg)
    .composite([
      { input: overlay, left: 0, top: 0 },
      { input: logo, left: 76, top: 62 },
    ])
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toBuffer();
  write(path.join(PUBLIC_DIR, 'og-image.jpg'), og);

  for (const { file, bytes } of written) {
    console.log(`  ${rel(file).padEnd(36)} ${formatBytes(bytes).padStart(9)}`);
  }
  void logoMeta;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
