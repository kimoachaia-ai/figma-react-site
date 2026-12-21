import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ImageOff } from 'lucide-react';
import { getImage } from '../../assets/images';
import type { ImageId } from '../../assets/images';
import { cn } from './ui/utils';

type Status = 'loading' | 'loaded' | 'error';

export interface SmartImageProps {
  /** Key in the generated image manifest, e.g. "home/hero-kitchen". */
  id: ImageId;
  /** Accessible description. Use "" for decorative images. */
  alt: string;
  /** Classes applied to the outer wrapper (size, rounding, position, …). */
  wrapperClassName?: string;
  /** Classes applied to the <img> (object position, transforms, …). */
  className?: string;
  /** CSS `sizes` attribute used for srcset selection. Defaults to "100vw". */
  sizes?: string;
  /**
   * Above-the-fold image: loads eagerly with fetchpriority="high" and skips the
   * fade-in so it can paint as soon as it arrives (best for LCP).
   * Use sparingly — hidden responsive duplicates should stay lazy.
   */
  priority?: boolean;
  /** Load eagerly (in-viewport images) without raising fetchpriority. */
  eager?: boolean;
  /**
   * Aspect ratio for the wrapper, e.g. "4 / 3".
   * - omitted: use the image's intrinsic aspect ratio (prevents layout shift)
   * - null: no aspect-ratio is applied (wrapper is sized by its classes/parent)
   */
  aspect?: string | null;
  /** How the image fits its wrapper. Defaults to "cover". */
  fit?: 'cover' | 'contain';
  wrapperStyle?: CSSProperties;
  style?: CSSProperties;
}

/**
 * Manifest-backed responsive image with:
 * - hashed WebP srcset from the local image pipeline
 * - blurred LQIP underlay that fades out when the real image loads
 * - fade-in on load (disabled for prefers-reduced-motion)
 * - graceful fallback if the file is missing
 * - lazy loading by default
 * - reliable completion detection even after hydration
 */
export function SmartImage({
  id,
  alt,
  wrapperClassName,
  className,
  sizes = '100vw',
  priority = false,
  eager = false,
  aspect,
  fit = 'cover',
  wrapperStyle,
  style,
}: SmartImageProps) {
  const image = getImage(id);
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [trackedId, setTrackedId] = useState<ImageId>(id);

  // Reset state during render when the image changes (carousel variants etc.).
  if (trackedId !== id) {
    setTrackedId(id);
    setStatus('loading');
  }

  // Set initial status based on whether the image was already complete at mount.
  // This fixes hydration/cached-image mismatches where onLoad might not fire immediately.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  // Fallback: listen to onLoad/onError to ensure we always know the final status.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    // If we already set it to loaded, don't override.
    if (status === 'loaded') return;

    const handleLoad = () => {
      if (imgRef.current === img) setStatus('loaded');
    };
    const handleError = () => {
      if (imgRef.current === img) setStatus('error');
    };

    img.addEventListener('load', handleLoad);
    img.addEventListener('error', handleError);

    return () => {
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', handleError);
    };
  }, [status]);

  const aspectRatio =
    aspect === null
      ? undefined
      : aspect ?? (Number.isFinite(image.aspectRatio) ? String(image.aspectRatio) : undefined);

  const priorityAttrs = priority ? ({ fetchpriority: 'high' } as const) : null;

  return (
    <span
      className={cn(
        'smart-image relative block overflow-hidden bg-[#1A120F]',
        wrapperClassName,
      )}
      style={{ aspectRatio, ...wrapperStyle }}
    >
      {/* Blurred low-quality placeholder — only shown while truly loading */}
      {status === 'loading' && (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-0 scale-105 blur-sm',
            fit === 'contain'
              ? 'bg-contain bg-center bg-no-repeat'
              : 'bg-cover bg-center',
          )}
          style={{ backgroundImage: `url("${image.blur}")` }}
        />
      )}

      {status !== 'error' && (
        <img
          key={id}
          ref={imgRef}
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes}
          width={image.width}
          height={image.height}
          alt={alt}
          loading={priority || eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          {...priorityAttrs}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            'relative z-[1] block h-full w-full ease-out motion-reduce:transition-none',
            priority ? '' : 'transition-opacity duration-300',
            fit === 'contain' ? 'object-contain' : 'object-cover',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            className,
          )}
          style={style}
        />
      )}

      {/* Graceful error state */}
      {status === 'error' && (
        <span
          role="img"
          aria-label={alt || 'Image unavailable'}
          className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-1.5 px-3 text-center"
        >
          <ImageOff className="size-5 shrink-0 text-[#C4A57B]/40" aria-hidden="true" />
          {alt && (
            <span className="line-clamp-2 text-[10px] leading-tight text-[#8B7355]/80">
              {alt}
            </span>
          )}
        </span>
      )}
    </span>
  );
}