#!/usr/bin/env node
/**
 * Turns the raw files in ./image-sources/raw into optimized, responsive WebP files
 * under src/assets/images/ and writes src/assets/images/manifest.json.
 *
 * Output naming: src/assets/images/<id>-<width>.webp
 * Manifest entry: { width, height, widths, blur } for each source id.
 *
 * Usage: pnpm images:build
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {
  CACHE_DIR,
  MANIFEST_FILE,
  OUTPUT_DIR,
  RAW_DIR,
  findCachedRaw,
  formatBytes,
  readSources,
  rel,
} from './lib.mjs';

const CONCURRENCY = 4;

/** Responsive width profiles, chosen by how large each image is displayed in the UI. */
const PROFILES = {
  door: { widths: [400, 800, 1200], quality: 85 } },
  flooring: { widths: [400, 800, 1200], quality: 80 },
  gallery: { widths: [640, 1280, 1920], quality: 85 } },
  hero: { widths: [480, 800, 1200], quality: 90 } },
  'home-wide': { widths: [400, 800], quality: 80 },
  feature: { widths: [640, 1024, 1400], quality: 80 },
  lumber: { widths: [640, 1024, 1400], quality: 80 },
  veneer: { widths: [640, 1024, 1400], quality: 80 },
  avatar: { widths: [64, 128, 320], quality: 78 },
  logo: { widths: [128, 256, 512], quality: 84, alphaQuality: 90, trim: true },
};

/** Picks output widths <= source width so we never upscale. */
function pickWidths(profileWidths, sourceWidth) {
  const widths = profileWidths.filter((w) => w <= sourceWidth);
  const maxProfile = profileWidths[profileWidths.length - 1];
  const final = Math.min(sourceWidth, maxProfile);
  const last = widths[widths.length - 1];
  if (!last || final > last * 1.1) widths.push(final);
  return [...new Set(widths)].sort((a, b) => a - b);
}

async function buildOne(source) {
  const profile = PROFILES[source.profile];
  if (!profile) throw new Error(`Unknown profile "${source.profile}" for ${source.id}`);

  const rawFile = findCachedRaw(source.id);
  if (!rawFile) throw new Error(`Missing raw file for ${source.id} — run "pnpm images:fetch" first`);

  const raw = fs.readFileSync(rawFile);
  const pipeline = sharp(raw, { failOn: 'error' }).rotate();
  const meta = await pipeline.metadata();
  if (!meta.width || !meta.height) throw new Error(`Cannot read dimensions of ${source.id}`);

  const widths = pickWidths(profile.widths, meta.width);
  const outputs = [];
  for (const width of widths) {
    const outFile = path.join(OUTPUT_DIR, `${source.id}-${width}.webp`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    let resized = sharp(raw, { failOn: 'error' }).rotate();
    if (profile.trim) resized = resized.trim({ threshold: 1 });
    const info = await resized
      .resize({ width, withoutEnlargement: true })
      .webp({
        quality: profile.quality,
        alphaQuality: profile.alphaQuality ?? 80,
        effort: 5,
      })
      .toFile(outFile);
    outputs.push({ width, height: info.height, bytes: info.size, file: outFile });
  }

  let blurSource = sharp(raw, { failOn: 'error' }).rotate();
  if (profile.trim) blurSource = blurSource.trim({ threshold: 1 });
  const blurBuffer = await blurSource
    .resize({ width: 20, withoutEnlargement: true })
    .webp({ quality: 30, alphaQuality: 40, effort: 4 })
    .toBuffer();

  return { source, meta, outputs, blurBuffer, rawBytes: raw.length };
}

async function main() {
  if (fs.existsSync(OUTPUT_DIR)) {
    for (const entry of fs.readdirSync(OUTPUT_DIR)) fs.rmSync(path.join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const sources = readSources();
  const manifest = {};
  const report = { generatedAt: new Date().toISOString(), total: sources.length, images: {}, warnings: [] };

  let cursor = 0;
  let done = 0;
  let failed = 0;
  const total = sources.length;

  async function worker() {
    while (cursor < total) {
      const source = sources[cursor++];
      try {
        const result = await buildOne(source);
        const largest = result.outputs[result.outputs.length - 1];
        manifest[source.id] = {
          width: result.meta.width,
          height: result.meta.height,
          widths: result.outputs.map((o) => o.width),
          blur: `data:image/webp;base64,${result.blurBuffer.toString('base64')}`,
        };
        report.images[source.id] = {
          profile: source.profile,
          sourceWidth: result.meta.width,
          sourceHeight: result.meta.height,
          rawBytes: result.rawBytes,
          outputs: result.outputs.map((o) => ({ width: o.width, height: o.height, bytes: o.bytes })),
          blurBytes: result.blurBuffer.length,
        };
        if (largest.width < 500) {
          report.warnings.push(`${source.id}: source is only ${result.meta.width}px wide (${source.origin})`);
        }
      } catch (error) {
        failed++;
        report.images[source.id] = { error: error.message };
        console.error(`\nFAILED ${source.id}: ${error.message}`);
      }
      done++;
      if (done % 10 === 0 || done === total) process.stdout.write(`\r  built ${done}/${total}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  process.stdout.write('\n');

  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n');

  const built = Object.values(report.images).filter((i) => i.outputs);
  const outFiles = built.reduce((n, i) => n + i.outputs.length, 0);
  const rawTotal = built.reduce((n, i) => n + i.rawBytes, 0);
  const outTotal = built.reduce((n, i) => n + i.outputs.reduce((s, o) => s + o.bytes, 0), 0);
  const blurTotal = built.reduce((n, i) => n + i.blurBytes, 0);
  report.summary = {
    built: built.length,
    failed,
    outFiles,
    rawBytes: rawTotal,
    outputBytes: outTotal,
    blurBytes: blurTotal,
    manifestBytes: fs.statSync(MANIFEST_FILE).size,
  };
  fs.writeFileSync(path.join(CACHE_DIR, 'build-report.json'), JSON.stringify(report, null, 2) + '\n');

  console.log(
    `Built ${built.length}/${total} images → ${outFiles} WebP files (${formatBytes(outTotal)}) from ${formatBytes(rawTotal)} raw`
  );
  console.log(`Manifest: ${rel(MANIFEST_FILE)} (${formatBytes(report.summary.manifestBytes)}; blur placeholders ${formatBytes(blurTotal)})`);
  if (report.warnings.length) {
    console.log(`\nLow-resolution warnings (${report.warnings.length}):`);
    for (const w of report.warnings) console.log(`  - ${w}`);
  }
  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
