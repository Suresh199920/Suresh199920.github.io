import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CornerDownLeft,
  FileText,
  FlaskConical,
  Newspaper,
  ScrollText,
  Search,
  X,
} from 'lucide-react'
import { useContent } from '../../context/ContentProvider'
import {
  aircondloungeSearchEntries,
  buildSearchIndex,
  searchEntries,
} from '../../lib/search'
import { useModal } from '../../hooks/useModal'
import { cn } from '../../lib/utils'
import type { SearchEntry, SearchResultType } from '../../types'

interface SearchDialogProps {
  open: boolean
  onClose: () => void
}

const typeIcon: Record<SearchResultType, typeof FileText> = {
  Research: FlaskConical,
  Publication: ScrollText,
  Document: FileText,
  Article: Newspaper,
  Knowledge: BookOpen,
  Summary: BookOpenCheck,
}

const suggestions = [
  'BACnet',
  'chiller',
  'mini split',
  'alarm',
  'energy',
  'commissioning',
  'certificates',
]

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const { content, source } = useContent()
  const navigate = useNavigate()
  const dialogRef = useModal<HTMLDivElement>(open, onClose)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [libraryEntries, setLibraryEntries] = useState<SearchEntry[]>([])

  // The 366 AircondLounge summaries live in their own chunk; fetch the compact
  // search index the first time the dialog opens.
  useEffect(() => {
    if (!open || libraryEntries.length > 0) return
    let cancelled = false
    import('../../data/aircondloungeSearch')
      .then((module) => {
        if (cancelled) return
        setLibraryEntries(aircondloungeSearchEntries(module.aircondloungeSearchIndex))
      })
      .catch(() => {
        // Global search still works without the optional summary index.
      })
    return () => {
      cancelled = true
    }
  }, [open, libraryEntries.length])

  const index = useMemo(
    () => [...buildSearchIndex(content), ...libraryEntries],
    [content, libraryEntries],
  )
  const results = useMemo(() => searchEntries(index, query), [index, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const openResult = (path: string) => {
    onClose()
    navigate(path)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (results.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((value) => (value + 1) % results.length)
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((value) => (value - 1 + results.length) % results.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const result = results[activeIndex]
      if (result) openResult(result.path)
    }
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[115] flex items-start justify-center overflow-y-auto bg-[#14110e]/70 px-4 pb-10 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search the portfolio"
            initial={{ opacity: 0, y: -10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleKeyDown}
            className="glass w-full max-w-2xl overflow-hidden rounded-[12px] border-line/40 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line/20 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search research, documents, articles, knowledge…"
                aria-label="Search query"
                aria-controls="search-results"
                autoComplete="off"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/60"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-full p-1 text-muted transition hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <kbd className="hidden rounded-md border border-line/30 px-1.5 py-0.5 text-[10px] text-muted sm:block">
                  ESC
                </kbd>
              )}
            </div>

            <div className="max-h-[58vh] overflow-y-auto" id="search-results">
              {query.trim().length < 2 ? (
                <div className="px-5 py-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                    Search across the whole site
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setQuery(suggestion)
                          inputRef.current?.focus()
                        }}
                        className="chip transition hover:border-accent/50 hover:text-ink"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                  <p className="mt-5 text-xs leading-5 text-muted/80">
                    {index.length} indexed items · research, publications, academic documents,
                    articles, technical knowledge and summarized HVAC guides
                    {source === 'supabase' ? ' · live content' : ''}.
                  </p>
                </div>
              ) : results.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <p className="font-display text-sm font-semibold text-ink">
                    No results for “{query}”
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-muted">
                    Try a broader term such as “HVAC”, “BMS”, “energy” or the name of a
                    document category.
                  </p>
                </div>
              ) : (
                <ul className="py-2">
                  {results.map((result, resultIndex) => {
                    const Icon = typeIcon[result.type]
                    return (
                      <li key={result.id}>
                        <button
                          type="button"
                          onClick={() => openResult(result.path)}
                          onMouseEnter={() => setActiveIndex(resultIndex)}
                          className={cn(
                            'flex w-full items-start gap-3 px-5 py-3 text-left transition',
                            activeIndex === resultIndex
                              ? 'bg-accent/10'
                              : 'hover:bg-line/10',
                          )}
                        >
                          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/50 text-accent">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-[13px] font-semibold text-ink">
                                {result.title}
                              </span>
                              <span className="rounded-full border border-line/25 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-muted">
                                {result.type}
                              </span>
                            </span>
                            <span className="mt-1 line-clamp-2 block text-xs leading-5 text-muted">
                              {result.description}
                            </span>
                            <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-muted/60">
                              {result.meta}
                            </span>
                          </span>
                          <ArrowRight
                            className={cn(
                              'mt-2 h-3.5 w-3.5 shrink-0 transition',
                              activeIndex === resultIndex ? 'text-accent' : 'text-muted/40',
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line/20 px-5 py-3 text-[10px] uppercase tracking-[0.14em] text-muted/70">
              <span className="flex items-center gap-1.5">
                <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                Enter to open
              </span>
              <span className="hidden sm:block">↑ ↓ to navigate · Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
