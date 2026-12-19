import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Images, Maximize2 } from 'lucide-react'
import { useContent } from '../../context/ContentProvider'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { ImageLightbox } from '../common/ImageLightbox'
import { isProfessionalGalleryCategory, professionalGalleryImages } from '../../data/social'

/**
 * The photographic plate beside the professional card: four field frames
 * mounted like contact prints, each opening the full-screen viewer.
 */
export function GalleryPreview() {
  const { content } = useContent()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const professionalImages = content.gallery.filter((image) =>
    isProfessionalGalleryCategory(image.category),
  )
  const images = (professionalImages.length ? professionalImages : professionalGalleryImages).slice(0, 4)

  return (
    <>
      <GlassCard className="flex h-full flex-col p-5 sm:p-7" glow="violet">
        <span
          className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[124px] font-semibold leading-none text-line/[0.08]"
          aria-hidden="true"
        >
          02
        </span>

        <div className="relative flex items-center justify-between gap-3 border-b border-line/20 pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[6px] border border-violet/35 bg-violet/10 text-violet">
              <Images className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-[19px] font-semibold leading-none tracking-[-0.02em] text-ink">
                Professional Gallery
              </h2>
              <p className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted/70">
                Field &amp; site photography
              </p>
            </div>
          </div>
          <Link
            to="/professional"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-violet transition hover:gap-2"
          >
            Portfolio
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mt-5 grid flex-1 grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[5/4] overflow-hidden rounded-[5px] border border-line/25 bg-[#1a1612] text-left shadow-[3px_3px_0_rgba(var(--line)/0.55)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgb(var(--accent-2))]"
              aria-label={`Open image: ${image.caption}`}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-110 [filter:saturate(0.85)_contrast(1.03)]"
              />
              <span
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,22,18,0.06)_0%,transparent_42%,rgba(26,22,18,0.82)_100%)]"
                aria-hidden="true"
              />
              <span className="absolute left-2 top-2 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/65 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.14em] text-[#f4efe6]/85 backdrop-blur">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Maximize2
                className="absolute right-2 top-2 h-3 w-3 text-[#f4efe6]/0 transition duration-300 group-hover:text-[#f4efe6]/90"
                aria-hidden="true"
              />
              <span className="absolute inset-x-2.5 bottom-2 line-clamp-2 text-[10px] font-medium leading-[1.4] text-[#f4efe6]/95">
                {image.caption}
              </span>
            </button>
          ))}
        </div>

        <p className="relative mt-5 flex items-center justify-between gap-3 border-t border-line/20 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/65">
          <span>{images.length} recent frames</span>
          <span className="inline-flex items-center gap-1 text-violet">
            Tap to enlarge
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </p>
      </GlassCard>

      <ImageLightbox
        images={images.map((image) => ({
          src: image.src,
          alt: image.alt,
          caption: image.caption,
          meta: image.location ?? image.category,
        }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
