import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Lock,
  ScrollText,
  X,
} from 'lucide-react'
import type { AcademicDocument, DocumentCategory } from '../../types'
import { documentCategories } from '../../data/academic'
import { isConfiguredUrl } from '../../lib/utils'
import { useModal } from '../../hooks/useModal'
import { PdfViewer } from '../common/PdfViewer'

const categoryIcon: Record<DocumentCategory, typeof FileText> = {
  'Degree Certificates': GraduationCap,
  Diplomas: ScrollText,
  Transcripts: FileText,
  'Training Certificates': Award,
  'Other Academic Documents': FolderOpen,
}

type Filter = 'All' | DocumentCategory

export function DocumentLibrary({ documents }: { documents: AcademicDocument[] }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [preview, setPreview] = useState<AcademicDocument | null>(null)

  const counts = useMemo(() => {
    const map = new Map<Filter, number>()
    map.set('All', documents.length)
    for (const category of documentCategories) {
      map.set(
        category,
        documents.filter((doc) => doc.category === category).length,
      )
    }
    return map
  }, [documents])

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? documents
        : documents.filter((doc) => doc.category === filter),
    [documents, filter],
  )

  return (
    <div>
      <div
        className="no-scrollbar -mx-1 mb-5 flex gap-1.5 overflow-x-auto px-1 pb-1"
        role="tablist"
        aria-label="Document categories"
      >
        {(['All', ...documentCategories] as Filter[]).map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={filter === category}
            onClick={() => setFilter(category)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-medium transition ${
              filter === category
                ? 'border-accent/50 bg-accent/15 text-accent'
                : 'border-line/25 text-muted hover:border-line/50 hover:text-ink'
            }`}
          >
            {category}
            <span className="ml-1.5 text-[9px] opacity-60">{counts.get(category) ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {filtered.map((doc) => {
          const Icon = categoryIcon[doc.category] ?? FileText
          const local = isConfiguredUrl(doc.fileUrl)
          const external = isConfiguredUrl(doc.externalUrl)

          return (
            <article
              key={doc.id}
              className="glass group flex flex-col gap-3 rounded-2xl p-4 transition hover:border-accent/40 sm:flex-row sm:items-center"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent transition group-hover:border-accent/40">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-[13px] font-semibold text-ink">
                    {doc.title}
                  </h3>
                  <span className="rounded-full border border-line/25 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.1em] text-muted/70">
                    {doc.category}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted">
                  {doc.issuedBy} · {doc.date}
                </p>
                <p className="mt-1 hidden text-[11px] leading-5 text-muted/75 sm:block">
                  {doc.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {local ? (
                  <button
                    type="button"
                    onClick={() => setPreview(doc)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold text-accent transition hover:bg-accent/20"
                  >
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Preview
                  </button>
                ) : null}
                {external ? (
                  <a
                    href={doc.externalUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/30 px-3 py-1.5 text-[10px] font-semibold text-muted transition hover:border-accent/50 hover:text-ink"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    Open
                  </a>
                ) : null}
                {!local && !external ? (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/20 px-3 py-1.5 text-[10px] text-muted/50"
                    title="This document has not been uploaded to the site yet."
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Not published
                  </span>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>

      <p className="mt-4 flex items-start gap-2 text-[10px] leading-5 text-muted/60">
        <Download className="mt-0.5 h-3 w-3 shrink-0 text-accent/60" aria-hidden="true" />
        Certificate files open in the engineer&apos;s Google Drive where available. Records
        without a file are marked “Not published” and never produce a broken download.
      </p>

      <DocumentPreviewDialog document={preview} onClose={() => setPreview(null)} />
    </div>
  )
}

function DocumentPreviewDialog({
  document: doc,
  onClose,
}: {
  document: AcademicDocument | null
  onClose: () => void
}) {
  const ref = useModal<HTMLDivElement>(doc !== null, onClose)

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {doc ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#14110e]/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={`Document preview: ${doc.title}`}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.22 }}
            className="glass w-full max-w-3xl overflow-hidden rounded-[12px] p-4"
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] uppercase tracking-[0.16em] text-accent">
                  {doc.category}
                </p>
                <h2 className="mt-1 font-display text-base font-semibold text-ink">
                  {doc.title}
                </h2>
                <p className="mt-1 text-[11px] text-muted">
                  {doc.issuedBy} · {doc.date}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line/30 text-muted transition hover:border-accent/50 hover:text-ink"
                aria-label="Close document preview"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <PdfViewer url={doc.fileUrl} title={doc.title} description={doc.description} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
