import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, SearchX, SlidersHorizontal } from 'lucide-react'
import type { ResearchPaper } from '../../types'
import { SmartImage } from '../common/SmartImage'
import { EmptyState } from '../common/EmptyState'

const statusFilters = ['All', 'In preparation', 'Draft', 'Published'] as const

export function ResearchLibrary({ papers }: { papers: ResearchPaper[] }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<(typeof statusFilters)[number]>('All')

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return papers.filter((paper) => {
      const matchesStatus = status === 'All' || paper.status === status
      if (!matchesStatus) return false
      if (!normalized) return true
      return [
        paper.title,
        paper.shortDescription,
        paper.abstract,
        paper.area,
        ...paper.keywords,
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalized)
    })
  }, [papers, query, status])

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search research…"
            aria-label="Search the research library"
            className="field py-2.5 pl-9 text-[12px]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter research by status">
          <SlidersHorizontal className="mr-1 h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
          {statusFilters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              aria-pressed={status === option}
              className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                status === option
                  ? 'border-accent/50 bg-accent/15 text-accent'
                  : 'border-line/25 text-muted hover:border-line/50 hover:text-ink'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No research matches that filter"
          description="Try a different keyword or clear the status filter. Draft and in-preparation work is included in this library."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setStatus('All')
              }}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((paper, index) => (
            <article
              key={paper.slug}
              className={`group glass card-lift relative flex flex-col overflow-hidden rounded-[10px] ${
                paragraphSpan(index, filtered.length)
              }`}
            >
              <Link
                to={`/academic/research/${paper.slug}`}
                className="relative block aspect-[16/8] overflow-hidden border-b border-line/15"
                aria-label={`Read ${paper.title}`}
              >
                <SmartImage
                  src={paper.cover}
                  alt=""
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  fallbackLabel="Research cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/80 via-[#1a1612]/5 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f4efe6]/90 backdrop-blur">
                  {paper.area}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full border border-[#f4efe6]/20 bg-[#1a1612]/55 px-2 py-0.5 font-mono text-[9px] text-[#f4efe6]/80 backdrop-blur">
                  {paper.displayDate}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${
                      paper.status === 'Published'
                        ? 'border-violet/40 bg-violet/10 text-violet'
                        : paper.status === 'Draft'
                          ? 'border-magenta/40 bg-magenta/10 text-magenta'
                          : 'border-accent/30 bg-accent/10 text-accent'
                    }`}
                  >
                    {paper.status}
                  </span>
                  <span className="text-[10px] text-muted/60">
                    {paper.keywords.slice(0, 2).join(' · ')}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[17px] font-bold leading-6 text-ink transition group-hover:text-accent">
                  <Link to={`/academic/research/${paper.slug}`}>{paper.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-[12px] leading-6 text-muted">
                  {paper.shortDescription}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <Link
                    to={`/academic/research/${paper.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent transition hover:gap-2"
                  >
                    Read research
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <span className="text-[9px] uppercase tracking-[0.14em] text-muted/40">
                    {paper.pdfUrl ? 'PDF available' : 'PDF pending'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

/** Keep a clean grid: a single last card spans both columns. */
function paragraphSpan(index: number, total: number) {
  if (total % 2 === 1 && index === total - 1) return 'md:col-span-2'
  return ''
}
