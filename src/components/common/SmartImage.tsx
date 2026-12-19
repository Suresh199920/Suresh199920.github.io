import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '../../lib/utils'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
  fallbackLabel?: string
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
  fallbackLabel = 'Image unavailable',
  fit = 'cover',
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    setStatus('loading')
  }, [src])

  return (
    <div className={cn('relative overflow-hidden bg-page/60', className)}>
      {status !== 'error' ? (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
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
