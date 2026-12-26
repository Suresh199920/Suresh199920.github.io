import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  Clock3,
  Info,
  Layers,
  Library,
  Sparkles,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { SmartImage } from '../components/common/SmartImage'
import { buttonStyles } from '../components/common/Button'
import { KnowledgeLibrary } from '../components/knowledge/KnowledgeLibrary'
import { LearningPaths } from '../components/knowledge/LearningPaths'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  hvacActuatorsGuideArticle,
  knowledgeCategories,
} from '../data/knowledge'
import {
  AIRCONDLOUNGE_AUTHOR,
  AIRCONDLOUNGE_LAST_UPDATED,
  aircondloungeCategories,
  aircondloungeHighlights,
  aircondloungeStats,
} from '../data/aircondloungeMeta'
import { aircondloungeFallbackCover } from '../lib/aircondlounge'
import { SITE_URL } from '../data/config'

const topAircondloungeCategories = [...aircondloungeCategories]
  .sort((a, b) => b.count - a.count)
  .slice(0, 6)

export function KnowledgeHub() {
  const { content } = useContent()

  // Keep the dedicated HVAC actuators guide pinned as the featured article
  // even when the library is loaded from Supabase and does not contain it.
  const articles = useMemo(
    () => [
      hvacActuatorsGuideArticle,
      ...content.knowledge.filter((article) => article.slug !== hvacActuatorsGuideArticle.slug),
    ],
    [content.knowledge],
  )

  const knowledgeDescription =
    'A technical knowledge library covering MEP, HVAC, BMS, building automation, fire protection, electrical systems and smart buildings, with guided learning paths and summarized AircondLounge guides.'

  useDocumentMeta({
    title: 'Knowledge Hub',
    description: knowledgeDescription,
    path: '/knowledge-hub',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Knowledge Hub — Eng. Sureshkumar',
      description: knowledgeDescription,
      url: `${SITE_URL}/knowledge-hub`,
      isPartOf: { '@type': 'WebSite', name: 'Eng. Sureshkumar', url: `${SITE_URL}/` },
      about: ['MEP engineering', 'HVAC systems', 'Building management systems', 'Building automation'],
    },
  })

  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Hub"
        title={
          <>
            A technical library for{' '}
            <span className="text-gradient">building systems</span>
          </>
        }
        subtitle={`Practical engineering notes across MEP, HVAC, BMS, automation, electrical and fire protection — plus ${aircondloungeStats.total} summarized AircondLounge guides, organized to be used in the field.`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Knowledge Hub' }]}
        accent="cyan"
      >
        <span className="chip">
          <Layers className="h-3 w-3 text-accent" aria-hidden="true" />
          {knowledgeCategories.length} topics
        </span>
        <span className="chip">
          <Library className="h-3 w-3 text-violet" aria-hidden="true" />
          {articles.length} articles
        </span>
        <span className="chip">
          <BookOpenCheck className="h-3 w-3 text-magenta" aria-hidden="true" />
          {aircondloungeStats.total} summarized guides
        </span>
      </PageHeader>

      <div className="shell py-10 sm:py-12">
        <section className="mb-7 overflow-hidden rounded-[12px] border border-line/25 bg-surface/50">
          <div className="grid lg:grid-cols-[1.08fr_1fr]">
            <div className="relative p-5 sm:p-7">
              <div
                className="pointer-events-none absolute inset-0 blueprint opacity-40"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-accent">
                    <BookOpenCheck className="h-3 w-3" aria-hidden="true" />
                    Summary library
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
                    Updated {AIRCONDLOUNGE_LAST_UPDATED}
                  </span>
                </div>

                <h2 className="mt-3 max-w-xl font-display text-[26px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[32px]">
                  {aircondloungeStats.total} AircondLounge guides,{' '}
                  <span className="text-gradient">summarized and sorted</span>
                </h2>
                <p className="mt-3 max-w-xl text-[12px] leading-6 text-muted">
                  Practical HVAC explainers by {AIRCONDLOUNGE_AUTHOR}, condensed into quick
                  overviews and key points across {aircondloungeStats.categories} topics — from
                  chilled water and ductwork to mini splits, controls and calculators. Every entry
                  links back to the original article.
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {topAircondloungeCategories.map((topic) => (
                    <Link
                      key={topic.slug}
                      to={`/knowledge-hub/aircondlounge?category=${topic.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line/25 bg-page/40 px-2.5 py-1 text-[10px] text-muted transition hover:border-accent/40 hover:text-ink"
                    >
                      {topic.name}
                      <span className="font-mono text-[8px] opacity-60">{topic.count}</span>
                    </Link>
                  ))}
                  <Link
                    to="/knowledge-hub/aircondlounge"
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold text-accent hover:underline"
                  >
                    All {aircondloungeStats.categories} topics
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to="/knowledge-hub/aircondlounge"
                    className={buttonStyles('primary', 'md')}
                  >
                    Browse the summary library
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-muted/70">
                    <Info className="h-3 w-3" aria-hidden="true" />
                    Summaries only · source linked
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-line/20 bg-page/25 p-5 sm:p-6 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/70">
                  Latest summaries
                </p>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/50">
                  <Clock3 className="h-3 w-3" aria-hidden="true" />
                  {aircondloungeStats.total} total
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {aircondloungeHighlights.map((highlight) => (
                  <Link
                    key={highlight.slug}
                    to={`/knowledge-hub/aircondlounge/${highlight.slug}`}
                    className="group flex gap-3 rounded-[10px] border border-line/15 bg-surface/50 p-2.5 transition hover:border-accent/40"
                  >
                    <SmartImage
                      src={highlight.coverSmall}
                      fallbackSrc={aircondloungeFallbackCover(highlight.category)}
                      alt=""
                      className="h-[62px] w-[96px] shrink-0 rounded-lg"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[8px] uppercase tracking-[0.12em] text-accent/85">
                        {highlight.category} · {highlight.displayDate}
                      </p>
                      <h3 className="mt-1 line-clamp-2 font-display text-[12px] font-semibold leading-[1.35] text-ink transition group-hover:text-accent">
                        {highlight.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-[9px] text-muted/60">
                        <Clock3 className="h-2.5 w-2.5" aria-hidden="true" />
                        {highlight.readingTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/knowledge-hub/aircondlounge"
                className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent transition hover:gap-2"
              >
                See all {aircondloungeStats.total} summaries
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="mb-7 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: 'Field-first explanations',
              text: 'Definitions connect to the equipment and decisions behind them.',
            },
            {
              icon: Layers,
              title: 'Ten engineering categories',
              text: 'From MEP coordination to smart-building operations.',
            },
            {
              icon: Sparkles,
              title: 'Referenced, not recycled',
              text: 'Each article lists the standards and handbooks it draws on.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-[10px] border border-line/20 bg-surface/40 px-4 py-3.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/40 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-[10px] leading-4 text-muted">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>

        <LearningPaths />

        <KnowledgeLibrary articles={articles} />
      </div>
    </div>
  )
}
