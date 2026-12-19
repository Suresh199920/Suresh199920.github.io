import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Layers,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import type { KnowledgeArticle, KnowledgeCategory, KnowledgeLevel } from '../../types'
import { knowledgeCategories } from '../../data/knowledge'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { EmptyState } from '../common/EmptyState'

type CategoryFilter = 'All' | KnowledgeCategory

const levels: KnowledgeLevel[] = ['Foundation', 'Intermediate', 'Advanced']

export function KnowledgeLibrary({ articles }: { articles: KnowledgeArticle[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [level, setLevel] = useState<'All' | KnowledgeLevel>('All')

  const counts = useMemo(() => {
    const map = new Map<CategoryFilter, number>()
    map.set('All', articles.length)
    for (const topic of knowledgeCategories) {
      map.set(
        topic.name,
        articles.filter((article) => article.category === topic.name).length,
      )
    }
    return map
  }, [articles])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return articles.filter((article) => {
      if (category !== 'All' && article.category !== category) return false
      if (level !== 'All' && article.level !== level) return false
      if (!normalized) return true
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        ...article.tags,
        ...article.content.flatMap((section) => section.paragraphs ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(normalized)
    })
  }, [articles, category, level, query])

  const isFiltering = category !== 'All' || level !== 'All' || query.trim().length > 0
  const featured = !isFiltering ? filtered[0] : null
  const gridArticles = featured ? filtered.slice(1) : filtered

  const reset = () => {
    setQuery('')
    setCategory('All')
    setLevel('All')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[242px_1fr]">
      <aside className="lg:sticky lg:top-[150px] lg:h-fit">
        <GlassCard className="p-4" glow="cyan">
          <div className="flex items-center gap-2 px-1">
            <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
              Topics
            </p>
          </div>
          <div className="mt-3 space-y-0.5">
            <button
              type="button"
              onClick={() => setCategory('All')}
              aria-pressed={category === 'All'}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11px] transition ${
                category === 'All'
                  ? 'bg-accent/[0.12] text-accent'
                  : 'text-muted hover:bg-line/10 hover:text-ink'
              }`}
            >
              All topics
              <span className="text-[9px] opacity-60">{articles.length}</span>
            </button>
            {knowledgeCategories.map((topic) => {
              const count = counts.get(topic.name) ?? 0
              return (
                <button
                  key={topic.name}
                  type="button"
                  onClick={() => setCategory(topic.name)}
                  aria-pressed={category === topic.name}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] transition ${
                    category === topic.name
                      ? 'bg-accent/[0.12] text-accent'
                      : 'text-muted hover:bg-line/10 hover:text-ink'
                  }`}
                  title={topic.description}
                >
                  <span className="truncate">{topic.name}</span>
                  <span className="text-[9px] opacity-60">{count}</span>
                </button>
              )
            })}
          </div>
        </GlassCard>

        <div className="mt-3 rounded-[10px] border border-line/20 bg-surface/40 p-4">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
            <Sparkles className="h-3 w-3 text-violet" aria-hidden="true" />
            Library notes
          </p>
          <p className="mt-2 text-[10px] leading-5 text-muted">
            Articles are written from field practice and aligned with recognised
            references. Draft research is kept in the Academic section, not presented
            here as published guidance.
          </p>
        </div>
      </aside>

      <div>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the knowledge library…"
              aria-label="Search knowledge articles"
              className="field py-2.5 pl-9 text-[12px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by level">
            <SlidersHorizontal className="mr-1 h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLevel('All')}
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
                onClick={() => setLevel(option)}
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
          </div>
        </div>

        <p className="mb-4 text-[10px] uppercase tracking-[0.14em] text-muted/60" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          {category !== 'All' ? ` · ${category}` : ''}
        </p>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No knowledge articles match"
            description="Try another topic, a different level, or a broader search term such as “BMS”, “chiller” or “commissioning”."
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
            {featured ? (
              <Link
                to={`/knowledge-hub/${featured.slug}`}
                className="group card-lift mb-4 block overflow-hidden rounded-[12px] border border-line/25 bg-surface/40 transition hover:border-accent/45"
              >
                <div className="grid md:grid-cols-[1.05fr_1fr]">
                  <div className="relative min-h-[210px] overflow-hidden bg-[#1a1612]">
                    <SmartImage
                      src={featured.cover}
                      alt=""
                      className="absolute inset-0 h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.04] [filter:saturate(0.9)_contrast(1.03)]"
                      eager
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/75 via-transparent to-transparent md:bg-gradient-to-r" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/75 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f0c36a] backdrop-blur">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      Featured
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                      {featured.category} · {featured.level}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-7 text-ink transition group-hover:text-accent sm:text-xl">
                      {featured.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-6 text-muted">{featured.excerpt}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-[10px] text-muted/65">
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3 w-3" aria-hidden="true" />
                        {featured.readingTime}
                      </span>
                      <span>{featured.displayDate}</span>
                      <span className="ml-auto inline-flex items-center gap-1 font-semibold text-accent">
                        Read article
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              {gridArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group glass card-lift flex flex-col overflow-hidden rounded-[10px]"
                >
                  <Link
                    to={`/knowledge-hub/${article.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden border-b border-line/15 bg-[#1a1612]"
                    aria-label={`Read ${article.title}`}
                  >
                    <SmartImage
                      src={article.cover}
                      alt=""
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.04] [filter:saturate(0.9)_contrast(1.03)]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/75 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[#f4efe6]/85 backdrop-blur">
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
                      <Link to={`/knowledge-hub/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[11px] leading-5 text-muted">
                      {article.excerpt}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-[4px] border border-line/25 bg-page/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted/70">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/knowledge-hub/${article.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent transition hover:gap-2"
                    >
                      Open article
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
