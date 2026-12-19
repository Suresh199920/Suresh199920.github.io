import { Link } from 'react-router-dom'
import { ArrowLeft, Images } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { GalleryGrid } from '../components/social/GalleryGrid'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { buttonStyles } from '../components/common/Button'
import { isSocialGalleryCategory } from '../data/social'

export function Gallery() {
  const { content } = useContent()
  const gallery = content.gallery.filter((image) => isSocialGalleryCategory(image.category))
  useDocumentMeta(
    'Photo Gallery',
    'Nature, travel, architecture and personal photography by Eng. Sureshkumar.',
  )

  return (
    <div data-section="social">
      <PageHeader
        eyebrow="Photo Gallery"
        title={
          <>
            Places, light and{' '}
            <span className="text-gradient">quiet landscapes</span>
          </>
        }
        subtitle="A personal photographic archive: nature, travel, architecture and the details in between — kept separate from the professional portfolio."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Social', to: '/social' }, { label: 'Gallery' }]}
        accent="violet"
        variant="social"
      >
        <span className="chip">
          <Images className="h-3 w-3 text-violet" aria-hidden="true" />
          {gallery.length} photographs
        </span>
        <Link to="/social" className={buttonStyles('ghost', 'sm')}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Social
        </Link>
      </PageHeader>

      <div className="shell py-10 sm:py-12">
        <GalleryGrid images={gallery} showFilters />
        <p className="mt-6 text-center text-[10px] leading-5 text-muted/55">
          Click any photograph to open the full-screen viewer. Use the arrow keys to browse
          and Esc to close.
        </p>
      </div>
    </div>
  )
}
