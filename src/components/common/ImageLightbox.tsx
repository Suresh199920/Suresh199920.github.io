import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { SmartImage } from './SmartImage'
import { useModal } from '../../hooks/useModal'

export interface LightboxImage {
  src: string
  alt: string
  caption?: string
  meta?: string
}

interface ImageLightboxProps {
  images: LightboxImage[]
  index: number | null
  onClose: () => void
}

export function ImageLightbox({ images, index, onClose }: ImageLightboxProps) {
  const active = index !== null
  const dialogRef = useModal<HTMLDivElement>(active, onClose)
  const [current, setCurrent] = useState(index ?? 0)

  useEffect(() => {
    if (index !== null) setCurrent(index)
  }, [index])

  const go = useCallback(
    (direction: 1 | -1) => {
      if (images.length === 0) return
      setCurrent((value) => (value + direction + images.length) % images.length)
    },
    [images.length],
  )

  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, go])

  if (typeof document === 'undefined') return null

  const image = images[current]

  return createPortal(
    <AnimatePresence>
      {active && image ? (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[110] flex flex-col bg-[#14110e]/95 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${image.alt}`}
          ref={dialogRef}
          tabIndex={-1}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f4efe6]/60">
              <ZoomIn className="h-4 w-4 text-[#e98d72]" aria-hidden="true" />
              <span>
                {String(current + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f4efe6]/20 bg-[#f4efe6]/5 text-[#f4efe6]/80 transition hover:border-[#e98d72] hover:text-[#f4efe6]"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16">
            {images.length > 1 ? (
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f4efe6]/20 bg-[#f4efe6]/5 text-[#f4efe6]/80 transition hover:border-[#e98d72] hover:text-[#f4efe6] sm:left-5"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}

            <AnimatePresence mode="wait">
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.22 }}
                className="flex h-full max-h-[76vh] w-full items-center justify-center"
              >
                <SmartImage
                  src={image.src}
                  alt={image.alt}
                  eager
                  fit="contain"
                  className="flex h-full w-full items-center justify-center rounded-2xl border border-[#f4efe6]/10 bg-[#0f0c0a]/50 shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 ? (
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f4efe6]/20 bg-[#f4efe6]/5 text-[#f4efe6]/80 transition hover:border-[#e98d72] hover:text-[#f4efe6] sm:right-5"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="px-4 pb-6 pt-3 text-center sm:px-8">
            {image.caption ? (
              <p className="font-display text-sm font-medium text-[#f4efe6]">{image.caption}</p>
            ) : null}
            {image.meta ? (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4efe6]/45">
                {image.meta}
              </p>
            ) : null}
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f4efe6]/30">
              Use ← → to browse · Esc to close
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
