import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  Users,
} from 'lucide-react'
import type { PreviewSectionId } from '../types'
import { useSiteContent } from '../context/SiteContentProvider'
import { resolvePreviewSource } from '../lib/previews'
import { isConfiguredUrl } from '../lib/utils'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { buttonStyles } from '../components/common/Button'
import { BrowserPreview } from '../components/sections/BrowserPreview'

const ACCENTS: Record<
  PreviewSectionId,
  { color: string; border: string; soft: string; header: 'cyan' | 'violet' | 'magenta'; icon: typeof BriefcaseBusiness }
> = {
  professional: {
    color: 'rgb(var(--accent))',
    border: 'rgba(var(--accent) / 0.45)',
    soft: 'rgba(var(--accent) / 0.12)',
    header: 'cyan',
    icon: BriefcaseBusiness,
  },
  academic: {
    color: 'rgb(var(--accent-2))',
    border: 'rgba(var(--accent-2) / 0.45)',
    soft: 'rgba(var(--accent-2) / 0.14)',
    header: 'violet',
    icon: GraduationCap,
  },
  social: {
    color: 'rgb(var(--accent-3))',
    border: 'rgba(var(--accent-3) / 0.45)',
    soft: 'rgba(var(--accent-3) / 0.14)',
    header: 'magenta',
    icon: Users,
  },
}

const ABOUT_TITLES: Record<PreviewSectionId, string> = {
  professional: 'About My Professional Journey',
  academic: 'About Academic',
  social: 'About Social',
}

interface SectionPreviewPageProps {
  sectionId: PreviewSectionId
}

/**
 * Shared layout for /professional, /academic and /social: a compact
 * TV-style browser preview, an introduction, highlights and a link to the
 * full portfolio. Content comes from the same `preview_sections` rows the
 * admin edits, so no page-specific copy lives in this component.
 */
export function SectionPreviewPage({ sectionId }: SectionPreviewPageProps) {
  const { previews } = useSiteContent()
  const section = previews.find((item) => item.id === sectionId && item.visible)
  const accent = ACCENTS[sectionId]
  const Icon = accent.icon

  useDocumentMeta(
    section?.pageTitle ?? section?.name ?? 'Portfolio',
    section?.pageSubtitle ?? section?.subtitle,
  )

  if (!section) {
    return (
      <div className="shell py-20">
        <GlassCard className="mx-auto max-w-xl p-8 text-center">
          <span
            className="mx-auto grid h-12 w-12 place-items-center rounded-[10px] border"
            style={{ borderColor: accent.border, background: accent.soft, color: accent.color }}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            This section is not published
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            The {sectionId} preview has been hidden or removed in the content studio.
            Return to the homepage to browse the sections that are available.
          </p>
          <Link to="/" className={buttonStyles('primary', 'md', 'mt-5')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </GlassCard>
      </div>
    )
  }

  const source = resolvePreviewSource(section, `/${sectionId}`)
  const title = section.pageTitle?.trim() || section.name
  const subtitle = section.pageSubtitle?.trim() || section.subtitle
  const titleHasPortfolio = /portfolio$/i.test(title)
  const titleBase = titleHasPortfolio ? title.replace(/portfolio$/i, '').trim() : title
  const ctaLabel = `Explore Full ${section.name} Portfolio`
  const configuredLinks = section.links.filter((link) => isConfiguredUrl(link.url))

  return (
    <div>
      <PageHeader
        eyebrow={`${section.name} portfolio`}
        title={
          <>
            {titleBase}{' '}
            {titleHasPortfolio ? <span className="text-gradient">Portfolio</span> : null}
          </>
        }
        subtitle={subtitle}
        crumbs={[{ label: 'Home', to: '/' }, { label: title }]}
        accent={accent.header}
        variant={sectionId}
      >
        <Link to="/" className={buttonStyles('ghost', 'sm')}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </Link>
        {source.configured && source.fullUrl ? (
          <a
            href={source.fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles('primary', 'sm')}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Open Full Website
          </a>
        ) : null}
      </PageHeader>

      <section className="shell pt-7 sm:pt-9" aria-label={`${title} live preview`}>
        <BrowserPreview section={section} source={source} accentHex={accent.color} />
      </section>

      <section className="shell pt-10 pb-16" aria-labelledby="about-heading">
        <div className="glass relative overflow-hidden rounded-[12px] p-5 sm:p-7">
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
            style={{ background: accent.color }}
            aria-hidden="true"
          />
          <div className="grid gap-7 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="eyebrow mb-2">About this section</p>
              <h2
                id="about-heading"
                className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[30px]"
              >
                {ABOUT_TITLES[sectionId]}
              </h2>
              <p className="mt-3 max-w-3xl text-[13.5px] leading-7 text-muted">
                {section.introduction}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {section.highlights.map((highlight, index) => (
                  <div
                    key={`${highlight.title}-${index}`}
                    className="rounded-[8px] border border-line/20 bg-page/45 p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[9px] font-bold"
                        style={{
                          borderColor: accent.border,
                          background: accent.soft,
                          color: accent.color,
                        }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-[12.5px] font-semibold text-ink">{highlight.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="flex flex-col gap-3">
              <SmartImage
                src={section.image}
                alt={`${section.name} section`}
                className="aspect-[4/3] w-full rounded-[8px] border border-line/20"
                imgClassName="h-full w-full object-cover"
                fallbackLabel={`${section.name} image unavailable`}
              />

              {configuredLinks.length ? (
                <div className="rounded-[8px] border border-line/20 bg-page/45 p-3.5">
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted/75">
                    Related links
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {configuredLinks.map((link) => {
                      const external = !link.url!.startsWith('/')
                      return (
                        <li key={link.label}>
                          <a
                            href={link.url!}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                            className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-accent transition hover:gap-2.5"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line/15 pt-5">
            {source.configured && source.fullUrl ? (
              source.external ? (
                <a
                  href={source.fullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('primary', 'md')}
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link to={source.fullUrl} className={buttonStyles('primary', 'md')}>
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )
            ) : null}

            <Link to="/" className={buttonStyles('ghost', 'md')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
