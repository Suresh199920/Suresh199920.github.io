import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '../../lib/utils'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
  width?: number
  height?: number
  fallbackLabel?: string
  /** Optional local artwork used if the primary source fails to load. */
  fallbackSrc?: string
  fit?: 'cover' | 'contain'
}

/**
 * Image with a shimmer loading state and a designed fallback that keeps the
 * same box when the asset is missing. Prevents broken-image icons anywhere.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
  sizes,
  width,
  height,
  fallbackLabel = 'Image unavailable',
  fallbackSrc,
  fit = 'cover',
}: SmartImageProps) {
  // Track load/failure per source so a new `src` starts fresh without an effect.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const [primaryFailedFor, setPrimaryFailedFor] = useState<string | null>(null)
  const [fallbackFailedFor, setFallbackFailedFor] = useState<string | null>(null)

  const usingFallback = primaryFailedFor === src && Boolean(fallbackSrc)
  const effectiveSrc = usingFallback && fallbackSrc ? fallbackSrc : src
  const failed = usingFallback
    ? fallbackFailedFor === src
    : !fallbackSrc && primaryFailedFor === src
  const status: 'loading' | 'ready' | 'error' = failed
    ? 'error'
    : loadedSrc === effectiveSrc
      ? 'ready'
      : 'loading'

  const handleError = () => {
    if (effectiveSrc === src) {
      setPrimaryFailedFor(src)
      return
    }
    setFallbackFailedFor(src)
  }

  return (
    <div className={cn('relative overflow-hidden bg-page/60', className)}>
      {status !== 'error' ? (
        <img
          src={effectiveSrc}
          alt={alt}
          sizes={sizes}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoadedSrc(effectiveSrc)}
          onError={handleError}
          className={cn(
            fit === 'contain'
              ? 'm-auto h-auto max-h-full w-auto max-w-full object-contain'
              : 'h-full w-full object-cover',
            'transition-opacity duration-700',
            status === 'ready' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      ) : null}

      {status === 'loading' ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-gradient-to-br from-page-2 via-surface/70 to-page"
        >
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>
      ) : null}

      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-page-2 to-page text-muted">
          <div className="absolute inset-0 blueprint opacity-30" aria-hidden="true" />
          <ImageOff className="relative h-5 w-5 text-accent/70" aria-hidden="true" />
          <span className="relative px-3 text-center text-[11px] uppercase tracking-[0.16em]">
            {fallbackLabel}
          </span>
        </div>
      ) : null}
    </div>
  )
}
