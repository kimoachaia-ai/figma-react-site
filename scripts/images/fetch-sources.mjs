#!/usr/bin/env node
/**
 * Downloads every remote image in scripts/images/sources.json into ./image-sources/raw
 * and copies the original local imports there too, so later build steps never depend on
 * third-party hosts or on the original oversized files in src/imports.
 *
 * Usage: pnpm images:fetch [--force]
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {
  RAW_DIR,
  ROOT,
  CACHE_DIR,
  FORMAT_TO_EXT,
  findCachedRaw,
  formatBytes,
  parseFlags,
  rawPathFor,
  readSources,
  rel,
} from './lib.mjs';

const flags = parseFlags(process.argv.slice(2));
const force = flags.has('--force');
const CONCURRENCY = 6;
const ATTEMPTS = 3;
const TIMEOUT_MS = 90_000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class FetchError extends Error {
  constructor(message, retryable) {
    super(message);
    this.retryable = retryable;
  }
}

async function download(url) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
          Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        },
      });
      if (!res.ok) {
        const retryable = res.status === 429 || res.status >= 500;
        throw new FetchError(`HTTP ${res.status} ${res.statusText}`, retryable);
      }
      const type = res.headers.get('content-type') ?? '';
      if (type && !/^image\/|^application\/octet-stream/i.test(type)) {
        throw new FetchError(`Unexpected content-type "${type}" (not an image)`, false);
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length < 1024) {
        throw new FetchError(`Response too small (${buffer.length} bytes)`, false);
      }
      return buffer;
    } catch (error) {
      lastError = error;
      const retryable = error instanceof FetchError ? error.retryable : true;
      if (!retryable || attempt === ATTEMPTS) break;
      await sleep(attempt * 1500);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

async function inspectBuffer(buffer) {
  let meta;
  try {
    meta = await sharp(buffer, { failOn: 'error' }).metadata();
  } catch (error) {
    throw new FetchError(`Not a readable image (${error.message})`, false);
  }
  const ext = FORMAT_TO_EXT[meta.format];
  if (!ext) throw new FetchError(`Unsupported image format "${meta.format}"`, false);
  if (!meta.width || !meta.height) throw new FetchError('Image has no dimensions', false);
  // metadata width/height ignore EXIF orientation; sharp auto-rotates on build, so mirror that here.
  const swapped = (meta.orientation ?? 1) >= 5;
  return {
    ext,
    width: swapped ? meta.height : meta.width,
    height: swapped ? meta.width : meta.height,
    format: meta.format,
    hasAlpha: Boolean(meta.hasAlpha),
  };
}

async function processSource(source) {
  const started = Date.now();
  const existing = findCachedRaw(source.id);
  if (existing && !force) {
    const meta = await inspectBuffer(fs.readFileSync(existing));
    return {
      id: source.id,
      status: 'cached',
      bytes: fs.statSync(existing).size,
      ...meta,
      ms: Date.now() - started,
    };
  }

  let buffer;
  if (source.origin === 'local') {
    const original = path.join(ROOT, source.file);
    if (!fs.existsSync(original)) {
      throw new FetchError(`Local original missing: ${source.file} (and no cached copy exists)`, false);
    }
    buffer = fs.readFileSync(original);
  } else {
    buffer = await download(source.url);
  }

  const meta = await inspectBuffer(buffer);
  const target = rawPathFor(source.id, meta.ext);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const tmp = `${target}.tmp`;
  fs.writeFileSync(tmp, buffer);
  fs.renameSync(tmp, target);
  if (existing && existing !== target) fs.rmSync(existing, { force: true });

  return {
    id: source.id,
    status: source.origin === 'local' ? 'copied' : force ? 're-downloaded' : 'downloaded',
    bytes: buffer.length,
    ...meta,
    ms: Date.now() - started,
  };
}

async function main() {
  const sources = readSources();
  fs.mkdirSync(RAW_DIR, { recursive: true });

  const results = new Array(sources.length);
  let cursor = 0;
  let done = 0;
  const total = sources.length;

  async function worker() {
    while (cursor < total) {
      const index = cursor++;
      const source = sources[index];
      try {
        results[index] = await processSource(source);
      } catch (error) {
        results[index] = {
          id: source.id,
          origin: source.origin,
          url: source.url,
          file: source.file,
          status: 'failed',
          error: error.message,
        };
      }
      done++;
      if (done % 20 === 0 || done === total) {
        process.stdout.write(`\r  fetched ${done}/${total}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  process.stdout.write('\n');

  const report = {
    generatedAt: new Date().toISOString(),
    total,
    counts: {},
    failures: results.filter((r) => r.status === 'failed'),
    results,
  };
  for (const r of results) report.counts[r.status] = (report.counts[r.status] ?? 0) + 1;

  fs.writeFileSync(path.join(CACHE_DIR, 'fetch-report.json'), JSON.stringify(report, null, 2) + '\n');

  const downloadedBytes = results
    .filter((r) => r.status !== 'failed')
    .reduce((sum, r) => sum + r.bytes, 0);
  console.log(`Sources: ${total} | ${Object.entries(report.counts).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  console.log(`Raw size on disk: ${formatBytes(downloadedBytes)} in ${rel(RAW_DIR)}/`);

  const small = results.filter(
    (r) => r.status !== 'failed' && r.width < 500 && !r.id.startsWith('home/avatar')
  );
  if (small.length) {
    console.log(`\nLow-resolution sources (< 500px wide) — ${small.length}:`);
    for (const r of small) console.log(`  - ${r.id}: ${r.width}x${r.height}`);
  }

  if (report.failures.length) {
    console.error(`\nFAILED (${report.failures.length}):`);
    for (const f of report.failures) console.error(`  - ${f.id}: ${f.error}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
