import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Images, Maximize2 } from 'lucide-react'
import { useContent } from '../../context/ContentProvider'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { ImageLightbox } from '../common/ImageLightbox'
import { isProfessionalGalleryCategory, professionalGalleryImages } from '../../data/social'

export function GalleryPreview() {
  const { content } = useContent()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const professionalImages = content.gallery.filter((image) =>
    isProfessionalGalleryCategory(image.category),
  )
  const images = (professionalImages.length ? professionalImages : professionalGalleryImages).slice(0, 4)

  return (
    <>
      <GlassCard className="flex h-full flex-col p-5" glow="violet">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-violet/30 bg-violet/10 text-violet">
              <Images className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
              Professional Gallery
            </h2>
          </div>
          <Link
            to="/professional"
            className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-violet transition hover:gap-1.5"
          >
            Open Portfolio
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid flex-1 grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-square overflow-hidden rounded-xl border border-line/20 text-left"
              aria-label={`Open image: ${image.caption}`}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#03152F]/85 via-transparent to-transparent opacity-70 transition group-hover:opacity-95" />
              <Maximize2
                className="absolute right-2 top-2 h-3 w-3 text-white/0 transition group-hover:text-white/80"
                aria-hidden="true"
              />
              <span className="absolute inset-x-2 bottom-1.5 line-clamp-2 text-[9px] font-medium leading-3 text-white/85">
                {image.caption}
              </span>
            </button>
          ))}
        </div>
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
