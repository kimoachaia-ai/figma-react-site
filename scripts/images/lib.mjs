import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SOURCES_FILE = path.join(ROOT, 'scripts/images/sources.json');
export const CACHE_DIR = path.join(ROOT, 'image-sources');
export const RAW_DIR = path.join(CACHE_DIR, 'raw');
export const OUTPUT_DIR = path.join(ROOT, 'src/assets/images');
export const MANIFEST_FILE = path.join(OUTPUT_DIR, 'manifest.json');
export const PUBLIC_DIR = path.join(ROOT, 'public');

/** Raw download formats we accept, mapped to the file extension we store them under. */
export const FORMAT_TO_EXT = {
  jpeg: 'jpg',
  png: 'png',
  webp: 'webp',
  avif: 'avif',
  gif: 'gif',
};

export const RAW_EXTS = [...new Set(Object.values(FORMAT_TO_EXT))];

export function readSources() {
  const sources = JSON.parse(fs.readFileSync(SOURCES_FILE, 'utf8'));
  const seen = new Set();
  for (const source of sources) {
    if (!source.id) throw new Error(`Source without id: ${JSON.stringify(source)}`);
    if (seen.has(source.id)) throw new Error(`Duplicate source id: ${source.id}`);
    seen.add(source.id);
    if (!source.url && !source.file) throw new Error(`Source ${source.id} has neither url nor file`);
  }
  return sources;
}

export function rawPathFor(id, ext) {
  return path.join(RAW_DIR, `${id}.${ext}`);
}

/** Returns the cached raw file path for a source id, or null when not downloaded yet. */
export function findCachedRaw(id) {
  for (const ext of RAW_EXTS) {
    const file = rawPathFor(id, ext);
    if (fs.existsSync(file) && fs.statSync(file).size > 0) return file;
  }
  return null;
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function parseFlags(argv) {
  return new Set(argv.filter((arg) => arg.startsWith('--')));
}

export function rel(file) {
  return path.relative(ROOT, file).split(path.sep).join('/');
}
