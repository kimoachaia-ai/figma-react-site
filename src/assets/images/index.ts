import manifestData from './manifest.json';

export interface ImageMeta {
  /** Intrinsic width of the source image in pixels. */
  width: number;
  /** Intrinsic height of the source image in pixels. */
  height: number;
  /** Responsive widths that were generated (ascending). */
  widths: number[];
  /** Tiny blurred WebP data URI used as a low-quality image placeholder. */
  blur: string;
}

const manifest = manifestData as Record<string, ImageMeta>;

/**
 * Every generated WebP lives next to this file as `<id>-<width>.webp`.
 * Eagerly importing them gives Vite a chance to fingerprint every file and
 * lets us build URLs synchronously from the generated manifest.
 */
const files = import.meta.glob('./**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export type ImageId = keyof typeof manifestData;

interface ImageRecord {
  widths: number[];
  urls: Record<number, string>;
}

const registry = new Map<string, ImageRecord>();

for (const [id, meta] of Object.entries(manifest)) {
  const urls: Record<number, string> = {};
  const widths: number[] = [];

  for (const width of meta.widths) {
    const url = files[`./${id}-${width}.webp`];
    if (url) {
      urls[width] = url;
      widths.push(width);
    }
  }

  // Fall back to the source width if the manifest and files ever drift apart.
  if (widths.length === 0) {
    const url = files[`./${id}-${meta.width}.webp`];
    if (url) {
      urls[meta.width] = url;
      widths.push(meta.width);
    }
  }

  widths.sort((a, b) => a - b);
  registry.set(id, { widths, urls });
}

function recordOf(id: ImageId): ImageRecord {
  const record = registry.get(id as string);
  if (!record || record.widths.length === 0) {
    throw new Error(
      `Unknown image "${String(id)}". Add it to scripts/images/sources.json and run "pnpm images:fetch && pnpm images:build".`,
    );
  }
  return record;
}

/** Pick the smallest generated width that is at least `target` px (or the largest available). */
export function pickWidth(id: ImageId, target = 800): number {
  const { widths } = recordOf(id);
  for (const width of widths) {
    if (width >= target) return width;
  }
  return widths[widths.length - 1];
}

/** Fingerprinted URL for an image at (approximately) the requested width. */
export function imageUrl(id: ImageId, width = 800): string {
  const record = recordOf(id);
  return record.urls[pickWidth(id, width)];
}

export interface ResolvedImage {
  id: ImageId;
  width: number;
  height: number;
  aspectRatio: number;
  /** Responsive widths, ascending. */
  widths: number[];
  /** Default `src` candidate (roughly 800px wide, or the closest available). */
  src: string;
  /** `srcset` value with every generated width. */
  srcSet: string;
  /** Tiny blurred placeholder (WebP data URI). */
  blur: string;
  /** URL for a specific width (nearest generated size). */
  urlFor: (width?: number) => string;
}

const resolvedCache = new Map<string, ResolvedImage>();

/** Resolve an image id to URLs and metadata. Results are memoised. */
export function getImage(id: ImageId): ResolvedImage {
  const key = id as string;
  const cached = resolvedCache.get(key);
  if (cached) return cached;

  const meta = manifest[key];
  if (!meta) {
    throw new Error(`Unknown image "${key}".`);
  }

  const record = recordOf(id);
  const srcSet = record.widths
    .map((width) => `${record.urls[width]} ${width}w`)
    .join(', ');

  const urlFor = (width?: number) => record.urls[pickWidth(id, width ?? 800)];

  const resolved: ResolvedImage = {
    id,
    width: meta.width,
    height: meta.height,
    aspectRatio: meta.width / meta.height,
    widths: record.widths,
    src: urlFor(800),
    srcSet,
    blur: meta.blur,
    urlFor,
  };

  resolvedCache.set(key, resolved);
  return resolved;
}

/** All available image ids (useful for validation scripts). */
export const imageIds = Object.keys(manifest) as ImageId[];

export function isImageId(value: string): value is ImageId {
  return Object.prototype.hasOwnProperty.call(manifest, value);
}
