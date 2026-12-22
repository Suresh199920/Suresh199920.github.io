import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  ExternalLink,
  Info,
  Layers,
  ListChecks,
  Quote,
  Tag,
  UserRound,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { EmptyState } from '../components/common/EmptyState'
import { buttonStyles } from '../components/common/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  AIRCONDLOUNGE_AUTHOR,
  AIRCONDLOUNGE_SOURCE,
  aircondloungeArticles,
  aircondloungeCategories,
} from '../data/aircondloungeLibrary'
import { aircondloungeFallbackCover } from '../lib/aircondlounge'

const HVAC_GUIDE_SLUG = 'types-of-actuators-in-hvac'

export function AircondloungeArticle() {
  const { slug } = useParams<{ slug: string }>()
  const article = aircondloungeArticles.find((item) => item.slug === slug)

  useDocumentMeta(
    article ? `${article.title} — Summary` : 'Summary not found',
    article?.summary ??
      'This AircondLounge summary may have been moved. Browse the full summarized library in the Knowledge Hub.',
  )

  const related = useMemo(() => {
    if (!article) return []
    const sameCategory = aircondloungeArticles.filter(
      (item) =>
        item.slug !== article.slug &&
        item.categories.some((category) => article.categories.includes(category)),
    )
    if (sameCategory.length >= 4) return sameCategory.slice(0, 4)
    const seen = new Set([article.slug, ...sameCategory.map((item) => item.slug)])
    const fill = aircondloungeArticles.filter((item) => !seen.has(item.slug))
    return [...sameCategory, ...fill].slice(0, 4)
  }, [article])

  if (!article) {
    return (
      <div className="shell py-20">
        <EmptyState
          icon={BookOpen}
          title="Summary not found"
          description="This AircondLounge summary may have been moved or renamed. Browse the full summarized library to find the current entry."
          action={
            <Link to="/knowledge-hub/aircondlounge" className={buttonStyles('primary', 'md')}>
              Browse the AircondLounge library
            </Link>
          }
        />
      </div>
    )
  }

  const categoryMeta = aircondloungeCategories.find((item) => item.name === article.category)
  const hasFullGuide = article.slug === HVAC_GUIDE_SLUG
  const usesSourceCover = article.cover.includes('aircondlounge.com/')

  return (
    <div>
      <PageHeader
        eyebrow={`AircondLounge Library · ${article.category}`}
        title={article.title}
        subtitle={`A concise summary of ${AIRCONDLOUNGE_SOURCE}'s guide by ${AIRCONDLOUNGE_AUTHOR}, with the key points, guide sections and a link to the full article.`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Knowledge Hub', to: '/knowledge-hub' },
          { label: 'AircondLounge Library', to: '/knowledge-hub/aircondlounge' },
          { label: article.category },
        ]}
        accent="cyan"
      >
        <span className="chip">{article.level}</span>
        <span className="chip">
          <Clock3 className="h-3 w-3 text-accent" aria-hidden="true" />
          {article.readingTime}
        </span>
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-violet" aria-hidden="true" />
          {article.displayDate}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="overflow-hidden rounded-[12px] border border-line/25 bg-[#1a1612]">
          <SmartImage
            src={article.cover}
            fallbackSrc={aircondloungeFallbackCover(article.category)}
            alt={`Cover image for ${article.title}`}
            eager
            className="aspect-[21/8] w-full"
            fallbackLabel="AircondLounge cover"
          />
        </div>
        <p className="mt-2 text-right text-[9px] uppercase tracking-[0.14em] text-muted/55">
          {usesSourceCover
            ? `Cover image from ${AIRCONDLOUNGE_SOURCE} · ${AIRCONDLOUNGE_AUTHOR}`
            : 'Editorial cover artwork · AircondLounge summary'}
        </p>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_290px]">
          <article className="min-w-0">
            <GlassCard className="p-5 sm:p-6" glow="cyan">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <Quote className="h-4 w-4 text-accent" aria-hidden="true" />
                  Summary
                </h2>
                <span className="rounded-full border border-line/25 bg-page/40 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                  Independent digest
                </span>
              </div>
              <p className="mt-3 text-[14.5px] leading-7 text-ink/85">{article.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {article.categories.map((categoryName) => {
                  const meta = aircondloungeCategories.find((item) => item.name === categoryName)
                  return (
                    <Link
                      key={categoryName}
                      to={`/knowledge-hub/aircondlounge?category=${meta?.slug ?? ''}`}
                      className="chip transition hover:border-accent/45 hover:text-ink"
                    >
                      <Layers className="h-3 w-3 text-accent" aria-hidden="true" />
                      {categoryName}
                    </Link>
                  )
                })}
              </div>
            </GlassCard>

            {article.keyPoints.length > 0 ? (
              <section className="mt-8">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow mb-0">At a glance</p>
                    <h2 className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-ink">
                      <ListChecks className="h-4 w-4 text-accent" aria-hidden="true" />
                      Key points
                    </h2>
                  </div>
                  <span className="hidden text-[9px] uppercase tracking-[0.14em] text-muted/55 sm:block">
                    Condensed from the original guide
                  </span>
                </div>
                <div className="mt-4 grid gap-3">
                  {article.keyPoints.map((point, index) => (
                    <div
                      key={`${point.heading}-${index}`}
                      className="rounded-[10px] border border-line/20 bg-surface/45 px-4 py-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono text-[10px] font-semibold text-accent/75">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-[13px] font-semibold leading-5 text-ink">
                            {point.heading}
                          </h3>
                          <p className="mt-1 text-[11.5px] leading-5 text-muted">{point.point}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {article.topics.length > 0 ? (
              <section className="mt-8">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                  Sections in the full guide
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {article.topics.map((topic) => (
                    <span key={topic} className="chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}

            {article.tags.length > 0 ? (
              <section className="mt-7">
                <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                  <Tag className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                  Tags
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-line/25 bg-page/40 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}

            <div className="mt-8 rounded-[12px] border border-line/25 bg-[#1a1612] p-5 text-[#f4efe6] sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#f0c36a]">
                    Full article on {AIRCONDLOUNGE_SOURCE}
                  </p>
                  <h2 className="mt-2 font-display text-lg font-semibold leading-6 text-[#f4efe6]">
                    Read the complete guide, with figures and updates
                  </h2>
                  <p className="mt-2 text-[11px] leading-5 text-[#f4efe6]/65">
                    This page is an independent summary. The complete article is published and
                    maintained by {AIRCONDLOUNGE_AUTHOR} on {AIRCONDLOUNGE_SOURCE}.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles('primary', 'md', 'whitespace-nowrap')}
                  >
                    Read original guide
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {hasFullGuide ? (
                    <Link
                      to="/knowledge-hub/types-of-actuators-in-hvac"
                      className="inline-flex items-center justify-center gap-1.5 text-[10px] font-semibold text-[#f0c36a] hover:underline"
                    >
                      Open our full field guide
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/20 pt-6">
              <Link to="/knowledge-hub/aircondlounge" className={buttonStyles('ghost', 'md')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to library
              </Link>
              <Link
                to={`/knowledge-hub/aircondlounge?category=${categoryMeta?.slug ?? ''}`}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent hover:underline"
              >
                More in {article.category}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-[100px] lg:h-fit">
            <GlassCard className="p-4" glow="cyan">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                <Info className="h-3 w-3" aria-hidden="true" />
                Guide details
              </p>
              <dl className="mt-3 space-y-2.5 text-[10.5px] leading-5">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Source</dt>
                  <dd className="text-right font-medium text-ink">{AIRCONDLOUNGE_SOURCE}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Author</dt>
                  <dd className="inline-flex items-center gap-1 text-right font-medium text-ink">
                    <UserRound className="h-3 w-3 text-muted/60" aria-hidden="true" />
                    {AIRCONDLOUNGE_AUTHOR}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Published</dt>
                  <dd className="text-right font-medium text-ink">{article.displayDate}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Original read time</dt>
                  <dd className="inline-flex items-center gap-1 text-right font-medium text-ink">
                    <Clock3 className="h-3 w-3 text-muted/60" aria-hidden="true" />
                    {article.readingTime}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Level</dt>
                  <dd className="text-right font-medium text-ink">{article.level}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Topic</dt>
                  <dd className="text-right font-medium text-ink">{article.category}</dd>
                </div>
              </dl>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent hover:underline"
              >
                Open source article
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </GlassCard>

            {related.length > 0 ? (
              <GlassCard className="p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                  More HVAC summaries
                </p>
                <div className="mt-3 space-y-2.5">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/knowledge-hub/aircondlounge/${item.slug}`}
                      className="group flex gap-2.5 rounded-lg p-1 transition hover:bg-line/10"
                    >
                      <SmartImage
                        src={item.coverSmall}
                        fallbackSrc={aircondloungeFallbackCover(item.category)}
                        alt=""
                        className="h-12 w-16 shrink-0 rounded-md"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <p className="text-[8px] uppercase tracking-[0.1em] text-accent/80">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 line-clamp-2 text-[10.5px] font-semibold leading-4 text-ink group-hover:text-accent">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[8.5px] text-muted/60">{item.readingTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </GlassCard>
            ) : null}

            <div className="rounded-[10px] border border-line/20 bg-surface/40 p-4">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                <Info className="h-3 w-3" aria-hidden="true" />
                Attribution
              </p>
              <p className="mt-2 text-[10px] leading-5 text-muted">
                Summaries are prepared for this Knowledge Hub to help you scan and navigate the
                source library. All original articles and images remain the work of{' '}
                {AIRCONDLOUNGE_AUTHOR} at {AIRCONDLOUNGE_SOURCE}.
              </p>
              <Link
                to="/knowledge-hub/aircondlounge"
                className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent hover:underline"
              >
                Browse all summaries
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
