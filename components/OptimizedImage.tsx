'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { SanityImageField } from '@/lib/sanity';
import { resolveMediaUrl } from '@/lib/mediaUrl';

interface OptimizedImageProps {
  image: SanityImageField | string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fill?: boolean;
  /** Calidad Next/Image (1–100). Cards ~65–70; hero ~75. */
  quality?: number;
  /** `contain` evita recortes en cards; `cover` llena el recuadro (puede recortar). */
  objectFit?: 'contain' | 'cover';
}

const BLUR_SVG =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PC9zdmc+';

/**
 * Wrapper de next/image con:
 * - AVIF/WebP vía next.config (formats)
 * - blur placeholder para reducir CLS
 * - lazy por defecto; priority solo en LCP
 * - fallback si la imagen falla
 */
export default function OptimizedImage({
  image,
  alt,
  width = 800,
  height = 450,
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px',
  fill = false,
  quality = 70,
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [imgError, setImgError] = useState(false);

  const rawSrc = typeof image === 'string' ? image : (image?.url ?? null);
  const src = rawSrc ? resolveMediaUrl(rawSrc) : null;

  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  if (!src || imgError) {
    return (
      <div
        className={`bg-gray-100 flex items-center justify-center text-gray-400 text-sm ${className}`}
        style={fill ? undefined : { width, height }}
        aria-label={alt}
        role="img"
      >
        <span>Imagen no disponible</span>
      </div>
    );
  }

  const commonProps = {
    src,
    alt,
    priority,
    quality,
    className: `${fitClass} ${className}`.trim(),
    onError: () => setImgError(true),
    sizes,
    // Next 14: priority implica fetchPriority high; explicitamos lazy/decoding en el resto
    ...(priority
      ? { fetchPriority: 'high' as const }
      : { loading: 'lazy' as const, decoding: 'async' as const }),
  };

  if (fill) {
    return (
      <Image
        {...commonProps}
        fill
        placeholder="blur"
        blurDataURL={BLUR_SVG}
      />
    );
  }

  return (
    <Image
      {...commonProps}
      width={width}
      height={height}
      placeholder="blur"
      blurDataURL={BLUR_SVG}
    />
  );
}
