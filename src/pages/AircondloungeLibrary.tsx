import { useDeferredValue, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  Clock3,
  ExternalLink,
  Info,
  Layers,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { EmptyState } from '../components/common/EmptyState'
import { buttonStyles } from '../components/common/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLibraryBookmarks } from '../hooks/useLibraryBookmarks'
import {
  AIRCONDLOUNGE_AUTHOR,
  AIRCONDLOUNGE_LAST_UPDATED,
  AIRCONDLOUNGE_SOURCE,
  aircondloungeArticles,
  aircondloungeCategories,
  aircondloungeStats,
} from '../data/aircondloungeLibrary'
import type { KnowledgeLevel } from '../types'
import { SITE_URL } from '../data/config'
import { cn } from '../lib/utils'
import { aircondloungeFallbackCover } from '../lib/aircondlounge'

type CategoryFilter = 'All' | string
type LevelFilter = 'All' | KnowledgeLevel
type SortMode = 'newest' | 'oldest' | 'shortest' | 'title'

const levels: KnowledgeLevel[] = ['Foundation', 'Intermediate', 'Advanced']

const sortOptions: { value: SortMode; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'shortest', label: 'Quickest reads' },
  { value: 'title', label: 'Title A–Z' },
]

const PAGE_SIZE = 12

export function AircondloungeLibrary() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const deferredQuery = useDeferredValue(query)
  const [category, setCategory] = useState<CategoryFilter>(() =>
    aircondloungeCategories.some((item) => item.slug === initialCategory)
      ? (aircondloungeCategories.find((item) => item.slug === initialCategory)?.name ?? 'All')
      : 'All',
  )
  const [level, setLevel] = useState<LevelFilter>(() => {
    const requested = searchParams.get('level')
    return levels.includes(requested as KnowledgeLevel) ? (requested as KnowledgeLevel) : 'All'
  })
  const [sort, setSort] = useState<SortMode>('newest')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [savedOnly, setSavedOnly] = useState(false)
  const { bookmarks, count: bookmarkCount, isBookmarked, toggleBookmark } =
    useLibraryBookmarks()
  const bookmarkedSet = useMemo(() => new Set(bookmarks), [bookmarks])

  const libraryDescription = `Concise, categorized summaries of ${aircondloungeStats.total} AircondLounge HVAC guides by ${AIRCONDLOUNGE_AUTHOR}, organized across ${aircondloungeStats.categories} topics with links to every original article.`

  useDocumentMeta({
    title: 'AircondLounge HVAC Library — Summarized Guides',
    description: libraryDescription,
    path: '/knowledge-hub/aircondlounge',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'AircondLounge HVAC Library — Summarized Guides',
      description: libraryDescription,
      url: `${SITE_URL}/knowledge-hub/aircondlounge`,
      isPartOf: { '@type': 'WebSite', name: 'Eng. Sureshkumar', url: `${SITE_URL}/` },
      about: { '@type': 'Thing', name: 'HVAC engineering' },
    },
  })

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    map.set('All', aircondloungeArticles.length)
    for (const topic of aircondloungeCategories) {
      map.set(
        topic.name,
        aircondloungeArticles.filter((article) => article.categories.includes(topic.name)).length,
      )
    }
    return map
  }, [])

  const normalizedQuery = deferredQuery.trim().toLowerCase()

  const filtered = useMemo(() => {
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean)
    const result = aircondloungeArticles.filter((article) => {
      if (savedOnly && !bookmarkedSet.has(article.slug)) return false
      if (category !== 'All' && !article.categories.includes(category)) return false
      if (level !== 'All' && article.level !== level) return false
      if (tokens.length === 0) return true
      const haystack = [
        article.title,
        article.summary,
        article.category,
        ...article.categories,
        ...article.tags,
        ...article.topics,
        ...article.keyPoints.flatMap((point) => [point.heading, point.point]),
      ]
        .join(' ')
        .toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })

    return [...result].sort((a, b) => {
      if (sort === 'oldest') return a.date.localeCompare(b.date)
      if (sort === 'shortest') return a.readingMinutes - b.readingMinutes
      if (sort === 'title') return a.title.localeCompare(b.title)
      return b.date.localeCompare(a.date)
    })
  }, [bookmarkedSet, category, level, normalizedQuery, savedOnly, sort])

  const visible = filtered.slice(0, visibleCount)
  const isFiltering = savedOnly || category !== 'All' || level !== 'All' || query.trim().length > 0
  const selectedCategory = aircondloungeCategories.find((item) => item.name === category)

  const chooseCategory = (next: CategoryFilter) => {
    setCategory(next)
    setVisibleCount(PAGE_SIZE)
  }

  const chooseLevel = (next: LevelFilter) => {
    setLevel(next)
    setVisibleCount(PAGE_SIZE)
  }

  const changeQuery = (next: string) => {
    setQuery(next)
    setVisibleCount(PAGE_SIZE)
  }

  const changeSort = (next: SortMode) => {
    setSort(next)
    setVisibleCount(PAGE_SIZE)
  }

  const reset = () => {
    setQuery('')
    setCategory('All')
    setLevel('All')
    setSavedOnly(false)
    setSort('newest')
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Hub · Summary Library"
        title={
          <>
            AircondLounge <span className="text-gradient">HVAC library</span>
          </>
        }
        subtitle={`${aircondloungeStats.total} practical HVAC guides from ${AIRCONDLOUNGE_SOURCE}, distilled into concise summaries and organized across ${aircondloungeStats.categories} engineering topics — with a direct link to every original article.`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Knowledge Hub', to: '/knowledge-hub' },
          { label: 'AircondLounge Library' },
        ]}
        accent="cyan"
      >
        <span className="chip">
          <BookOpen className="h-3 w-3 text-accent" aria-hidden="true" />
          {aircondloungeStats.total} summaries
        </span>
        <span className="chip">
          <Layers className="h-3 w-3 text-violet" aria-hidden="true" />
          {aircondloungeStats.categories} topics
        </span>
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-magenta" aria-hidden="true" />
          Updated {AIRCONDLOUNGE_LAST_UPDATED}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="mb-6 flex flex-col gap-3 rounded-[10px] border border-line/25 bg-surface/55 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-3.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/50 text-accent">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="text-[11px] leading-5 text-muted">
            <span className="font-semibold text-ink">Independent summaries, not reprints.</span>{' '}
            Each entry condenses an {AIRCONDLOUNGE_SOURCE} article by {AIRCONDLOUNGE_AUTHOR} into a
            short overview, key points and topic tags. Full articles, figures and updates remain on
            aircondlounge.com — use “Read original guide” to open the source. This library is not
            affiliated with or endorsed by {AIRCONDLOUNGE_SOURCE}.
          </p>
        </div>

        <div className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Summarized guides',
              value: String(aircondloungeStats.total),
              note: 'Every published post, one card each',
            },
            {
              label: 'Topic areas',
              value: String(aircondloungeStats.categories),
              note: 'From fundamentals to chilled water',
            },
            {
              label: 'Source author',
              value: AIRCONDLOUNGE_AUTHOR,
              note: 'Summaries prepared for this hub',
            },
            {
              label: 'Source last updated',
              value: AIRCONDLOUNGE_LAST_UPDATED,
              note: 'Latest published article on source',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[10px] border border-line/20 bg-surface/40 px-4 py-3.5"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold leading-6 text-ink">
                {item.value}
              </p>
              <p className="mt-1 text-[10px] leading-4 text-muted/75">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
          <aside className="lg:sticky lg:top-[150px] lg:h-fit">
            <GlassCard className="p-4" glow="cyan">
              <div className="flex items-center gap-2 px-1">
                <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                  Topics
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-0.5 lg:block">
                <button
                  type="button"
                  onClick={() => chooseCategory('All')}
                  aria-pressed={category === 'All'}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] transition ${
                    category === 'All'
                      ? 'bg-accent/[0.12] text-accent'
                      : 'text-muted hover:bg-line/10 hover:text-ink'
                  }`}
                >
                  <span className="truncate">All topics</span>
                  <span className="text-[9px] opacity-60">{aircondloungeStats.total}</span>
                </button>
                {aircondloungeCategories.map((topic) => (
                  <button
                    key={topic.name}
                    type="button"
                    onClick={() => chooseCategory(topic.name)}
                    aria-pressed={category === topic.name}
                    title={topic.description}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] transition ${
                      category === topic.name
                        ? 'bg-accent/[0.12] text-accent'
                        : 'text-muted hover:bg-line/10 hover:text-ink'
                    }`}
                  >
                    <span className="truncate">{topic.name}</span>
                    <span className="text-[9px] opacity-60">{counts.get(topic.name) ?? 0}</span>
                  </button>
                ))}
              </div>
              {selectedCategory ? (
                <p className="mt-3 border-t border-line/15 px-1 pt-3 text-[10px] leading-4 text-muted/75">
                  {selectedCategory.description}
                </p>
              ) : null}
            </GlassCard>

            <div className="mt-3 rounded-[10px] border border-line/20 bg-surface/40 p-4">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                <Sparkles className="h-3 w-3 text-violet" aria-hidden="true" />
                About the summaries
              </p>
              <p className="mt-2 text-[10px] leading-5 text-muted">
                Each summary is a short editorial digest — an overview, selected key points and
                topic tags — not the full article. Read time refers to the original guide.
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted/70">
                <UserRound className="h-3 w-3" aria-hidden="true" />
                Source author: {AIRCONDLOUNGE_AUTHOR}
              </div>
              <Link
                to="/knowledge-hub/aircondlounge/about"
                className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent hover:underline"
              >
                How this library is built
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <a
                href="https://aircondlounge.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-accent hover:underline"
              >
                Visit {AIRCONDLOUNGE_SOURCE}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div>
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => changeQuery(event.target.value)}
                  placeholder={`Search ${aircondloungeStats.total} summaries, topics and tags…`}
                  aria-label="Search AircondLounge summaries"
                  className="field py-2.5 pl-9 text-[12px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="aircond-sort" className="sr-only">
                  Sort summaries
                </label>
                <select
                  id="aircond-sort"
                  value={sort}
                  onChange={(event) => changeSort(event.target.value as SortMode)}
                  className="field w-auto py-2 pr-8 text-[11px]"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {isFiltering ? (
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-line/25 px-2.5 py-1.5 text-[10px] font-medium text-muted transition hover:border-accent/40 hover:text-ink"
                  >
                    Reset filters
                  </button>
                ) : null}
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by level">
              <SlidersHorizontal className="mr-1 h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
              <button
                type="button"
                onClick={() => chooseLevel('All')}
                aria-pressed={level === 'All'}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                  level === 'All'
                    ? 'border-accent/50 bg-accent/15 text-accent'
                    : 'border-line/25 text-muted hover:text-ink'
                }`}
              >
                All levels
              </button>
              {levels.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => chooseLevel(option)}
                  aria-pressed={level === option}
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                    level === option
                      ? 'border-accent/50 bg-accent/15 text-accent'
                      : 'border-line/25 text-muted hover:text-ink'
                  }`}
                >
                  {option}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setSavedOnly((value) => !value)
                  setVisibleCount(PAGE_SIZE)
                }}
                aria-pressed={savedOnly}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                  savedOnly
                    ? 'border-[#b07a1c]/60 bg-[#e0ad58]/15 text-ink'
                    : 'border-line/25 text-muted hover:text-ink'
                }`}
              >
                <Bookmark
                  className={cn('h-2.5 w-2.5', savedOnly && 'fill-current text-[#b07a1c]')}
                  aria-hidden="true"
                />
                Saved{bookmarkCount > 0 ? ` (${bookmarkCount})` : ''}
              </button>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-muted/60">
              <span aria-live="polite">
                {filtered.length} {filtered.length === 1 ? 'summary' : 'summaries'}
                {category !== 'All' ? ` · ${category}` : ''}
                {level !== 'All' ? ` · ${level}` : ''}
              </span>
              {query.trim() ? (
                <span className="normal-case tracking-normal text-muted/70">
                  matching “{query.trim()}”
                </span>
              ) : null}
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={savedOnly && bookmarkCount === 0 ? Bookmark : SearchX}
                title={
                  savedOnly && bookmarkCount === 0
                    ? 'No saved summaries yet'
                    : 'No summaries match'
                }
                description={
                  savedOnly && bookmarkCount === 0
                    ? 'Bookmark any summary with the bookmark button on its card, then come back here to pick up where you left off. Bookmarks stay in this browser only.'
                    : 'Try a broader term such as “chiller”, “mini split” or “static pressure”, or clear the topic, level and saved filters.'
                }
                action={
                  <button
                    type="button"
                    onClick={reset}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    Reset filters
                  </button>
                }
              />
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  {visible.map((article) => (
                    <article
                      key={article.slug}
                      className="group glass card-lift relative flex flex-col overflow-hidden rounded-[10px]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleBookmark(article.slug)}
                        aria-pressed={isBookmarked(article.slug)}
                        aria-label={
                          isBookmarked(article.slug)
                            ? `Remove bookmark: ${article.title}`
                            : `Bookmark summary: ${article.title}`
                        }
                        title={isBookmarked(article.slug) ? 'Remove bookmark' : 'Save for later'}
                        className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 text-[#f4efe6] backdrop-blur transition hover:border-[#f0c36a]/70 hover:text-[#f0c36a]"
                      >
                        <Bookmark
                          className={cn(
                            'h-3.5 w-3.5',
                            isBookmarked(article.slug) && 'fill-current text-[#f0c36a]',
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <Link
                        to={`/knowledge-hub/aircondlounge/${article.slug}`}
                        className="relative block aspect-[16/9] overflow-hidden border-b border-line/15 bg-[#1a1612]"
                        aria-label={`Read summary of ${article.title}`}
                      >
                        <SmartImage
                          src={article.coverSmall}
                          fallbackSrc={aircondloungeFallbackCover(article.category)}
                          alt=""
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.04] [filter:saturate(0.9)_contrast(1.03)]"
                          sizes="(min-width: 640px) 45vw, 100vw"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/75 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 max-w-[75%] truncate rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[#f4efe6]/85 backdrop-blur">
                          {article.category}
                        </span>
                        <span className="absolute bottom-3 right-3 rounded-full border border-[#f4efe6]/20 bg-[#1a1612]/60 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#f4efe6]/70 backdrop-blur">
                          {article.level}
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-muted/60">
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="h-3 w-3" aria-hidden="true" />
                            {article.readingTime}
                          </span>
                          <span className="h-0.5 w-0.5 rounded-full bg-muted/40" />
                          <span>{article.displayDate}</span>
                        </div>

                        <h3 className="mt-2 font-display text-[16px] font-semibold leading-6 tracking-[-0.01em] text-ink transition group-hover:text-accent">
                          <Link to={`/knowledge-hub/aircondlounge/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mt-2 line-clamp-4 text-[11px] leading-5 text-muted">
                          {article.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1">
                          {article.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[4px] border border-line/25 bg-page/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted/70"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                          <Link
                            to={`/knowledge-hub/aircondlounge/${article.slug}`}
                            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent transition hover:gap-2"
                          >
                            Read summary
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.1em] text-muted/60 transition hover:text-ink"
                            aria-label={`Open original AircondLounge article: ${article.title}`}
                          >
                            Original
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-center gap-2.5">
                  {visible.length < filtered.length ? (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className={buttonStyles('ghost', 'md')}
                    >
                      Show more summaries
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted/60">
                    Showing {visible.length} of {filtered.length} summaries
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
