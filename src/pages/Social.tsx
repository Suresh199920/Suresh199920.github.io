import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Camera,
  Images,
  Newspaper,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { SOCIAL_ONLY } from '../lib/appMode'
import { YouTubeIcon } from '../components/common/BrandIcons'
import { PageHeader } from '../components/common/PageHeader'
import { SectionHeading } from '../components/common/Reveal'
import { GalleryGrid } from '../components/social/GalleryGrid'
import { YouTubeChannel } from '../components/social/YouTubeChannel'
import { BlogList } from '../components/social/BlogList'
import { InterestsGrid } from '../components/social/InterestsGrid'
import { SocialLinksPanel } from '../components/social/SocialLinksPanel'
import { GlassCard } from '../components/common/GlassCard'
import { buttonStyles } from '../components/common/Button'
import { useContent } from '../context/ContentProvider'
import { useActiveSection } from '../hooks/useActiveSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { isSocialGalleryCategory } from '../data/social'

const sections = [
  { id: 'youtube', label: 'YouTube', icon: YouTubeIcon },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'blog', label: 'Blog', icon: Newspaper },
  { id: 'interests', label: 'Interests', icon: Sparkles },
  { id: 'connect', label: 'Connect', icon: UserRound },
]

export function Social() {
  const { content } = useContent()
  const active = useActiveSection(sections.map((section) => section.id))
  const gallery = content.gallery.filter((image) => isSocialGalleryCategory(image.category))
  useDocumentMeta(
    'Social & Personal Space',
    'Creativity, photography, knowledge sharing and personal interests by Eng. Sureshkumar.',
  )

  return (
    <div data-section="social">
      <PageHeader
        eyebrow="Social & Personal Space"
        title={
          <>
            Creativity, media and{' '}
            <span className="text-gradient">personal interests</span>
          </>
        }
        subtitle="Travel films, English learning, photography, writing and the things that keep an engineer curious. A personal space, kept separate from the professional record."
        crumbs={SOCIAL_ONLY ? [{ label: 'Social' }] : [{ label: 'Home', to: '/' }, { label: 'Social' }]}
        accent="magenta"
        variant="social"
      >
        <span className="chip">
          <YouTubeIcon className="h-3 w-3 text-magenta" aria-hidden="true" />
          {content.videos.length} videos
        </span>
        <span className="chip">
          <Camera className="h-3 w-3 text-accent" aria-hidden="true" />
          {gallery.length} photographs
        </span>
        <span className="chip">
          <Newspaper className="h-3 w-3 text-violet" aria-hidden="true" />
          {content.blog.length} articles
        </span>
      </PageHeader>

      <div className="sticky top-[75px] z-40 border-b border-line/20 bg-page/80 backdrop-blur-xl">
        <div className="shell no-scrollbar flex items-center gap-1 overflow-x-auto py-2.5">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                  active === section.id
                    ? 'bg-magenta/10 text-magenta ring-1 ring-magenta/30'
                    : 'text-muted hover:bg-line/10 hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {section.label}
              </a>
            )
          })}
          <Link
            to="/social/gallery"
            className="ml-auto hidden shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted transition hover:text-magenta sm:inline-flex"
          >
            Full gallery
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="shell space-y-16 py-12 sm:space-y-20 sm:py-16">
        <section id="youtube" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Knowledge sharing"
            title="YouTube Channels"
            subtitle="Two real channels — travel and nature films on GlobeTrekkerAdventures, plus English lessons, book summaries and daily motivation on Daily English & Books."
          />
          <YouTubeChannel />
        </section>

        <section id="gallery" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Photo gallery"
            title="Through the lens"
            subtitle="Nature, travel, architecture and personal moments — a visual record kept separate from the professional portfolio."
            action={
              <Link to="/social/gallery" className={buttonStyles('ghost', 'sm')}>
                View All
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <GalleryGrid images={gallery} limit={8} showFilters={false} />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-line/20 bg-surface/40 px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.14em] text-muted/60">
              {gallery.length} photographs across {new Set(gallery.map((image) => image.category)).size} categories
            </p>
            <Link
              to="/social/gallery"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-magenta transition hover:gap-2"
            >
              Open the full gallery
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="blog" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Writing"
            title="Blog & Articles"
            subtitle="Notes from live buildings: alarm triage, chiller sequencing and the habit of turning observations into research."
          />
          <BlogList posts={content.blog} />
        </section>

        <section id="interests" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Beyond the plant room"
            title="Personal Interests"
            subtitle="Nature, photography, travel, technology and continuous learning — the inputs behind the engineering perspective."
          />
          <InterestsGrid />
        </section>

        <section id="connect" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Stay in touch"
            title="Connect"
            subtitle="Verified profiles and a direct route to email. No placeholder social accounts are used."
          />
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <SocialLinksPanel />

            <GlassCard className="relative flex flex-col justify-between p-6" glow="magenta">
              <div>
                <p className="eyebrow mb-2 text-magenta">Open to conversation</p>
                <h3 className="font-display text-xl font-bold leading-tight text-ink">
                  Photography, research or building systems?
                </h3>
                <p className="mt-3 text-[12px] leading-6 text-muted">
                  I am always glad to exchange notes on BMS operations, HVAC energy,
                  building automation or photography. For professional enquiries, the
                  contact page has the direct details.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link to="/contact" className={buttonStyles('primary', 'md')}>
                  Contact me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/knowledge-hub" className={buttonStyles('ghost', 'md')}>
                  Knowledge Hub
                </Link>
              </div>
            </GlassCard>
          </div>
        </section>
      </div>
    </div>
  )
}
