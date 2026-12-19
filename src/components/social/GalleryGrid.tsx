import { useMemo, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { GalleryCategory, GalleryImage } from '../../types'
import { galleryCategories } from '../../data/social'
import { SmartImage } from '../common/SmartImage'
import { ImageLightbox } from '../common/ImageLightbox'
import { EmptyState } from '../common/EmptyState'
import { Images } from 'lucide-react'

interface GalleryGridProps {
  images: GalleryImage[]
  showFilters?: boolean
  limit?: number
}

type Filter = 'All' | GalleryCategory

export function GalleryGrid({ images, showFilters = true, limit }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const visible = useMemo(() => {
    const filtered =
      filter === 'All' ? images : images.filter((image) => image.category === filter)
    return typeof limit === 'number' ? filtered.slice(0, limit) : filtered
  }, [filter, images, limit])

  const lightboxImages = useMemo(
    () =>
      visible.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
        meta: image.location ?? image.category,
      })),
    [visible],
  )

  const categories = galleryCategories.filter(
    (category) => category === 'All' || images.some((image) => image.category === category),
  )

  return (
    <div>
      {showFilters ? (
        <div
          className="no-scrollbar -mx-1 mb-5 flex gap-1.5 overflow-x-auto px-1 pb-1"
          role="group"
          aria-label="Filter gallery by category"
        >
          {categories.map((category) => {
            const count =
              category === 'All'
                ? images.length
                : images.filter((image) => image.category === category).length
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category as Filter)}
                aria-pressed={filter === category}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-medium transition ${
                  filter === category
                    ? 'border-magenta/50 bg-magenta/15 text-magenta'
                    : 'border-line/25 text-muted hover:border-line/50 hover:text-ink'
                }`}
              >
                {category}
                <span className="ml-1.5 font-mono text-[9px] opacity-60">{count}</span>
              </button>
            )
          })}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <EmptyState
          icon={Images}
          title="No photographs in this category"
          description="Choose another category or view all images. New photographs are added as they are published."
          action={
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="text-xs font-semibold text-accent hover:underline"
            >
              View all images
            </button>
          }
        />
      ) : (
        <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
          {visible.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[8px] border border-line/25 bg-[#1a1612] text-left shadow-[3px_3px_0_rgba(var(--line)/0.5)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgb(var(--accent-3))]"
              aria-label={`View larger: ${image.caption}`}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                className={
                  image.span === 'wide'
                    ? 'aspect-[4/3]'
                    : image.span === 'tall'
                      ? 'aspect-[3/4]'
                      : index % 3 === 1
                        ? 'aspect-[4/5]'
                        : 'aspect-[4/3]'
                }
                imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/90 via-[#1a1612]/10 to-transparent opacity-80 transition group-hover:opacity-95" />
              <Maximize2
                className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-[#f4efe6]/0 transition group-hover:text-[#f4efe6]/85"
                aria-hidden="true"
              />
              <span className="absolute inset-x-3 bottom-2.5">
                <span className="line-clamp-2 block text-[11px] font-medium leading-4 text-[#f4efe6]/95">
                  {image.caption}
                </span>
                <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.14em] text-[#f4efe6]/55">
                  {image.category}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      <ImageLightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  )
}
