import { Download, ExternalLink, FileText, Lock, ScrollText } from 'lucide-react'
import type { Publication } from '../../types'
import { isConfiguredUrl } from '../../lib/utils'

const statusStyle: Record<Publication['status'], string> = {
  Published: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'Under review': 'border-accent/25 bg-accent/10 text-accent',
  'Manuscript in preparation': 'border-violet/30 bg-violet/10 text-violet',
  Proposal: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
}

export function PublicationsList({ publications }: { publications: Publication[] }) {
  return (
    <div>
      <div className="mb-4 flex items-start gap-2 rounded-2xl border border-line/20 bg-surface/25 px-4 py-3">
        <ScrollText className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <p className="text-[11px] leading-5 text-muted">
          Draft and in-preparation work is labelled clearly. Nothing here is presented as
          a published paper until a venue and DOI exist.
        </p>
      </div>

      <div className="space-y-3">
        {publications.map((publication, index) => (
          <article
            key={publication.id}
            className="glass card-lift group rounded-2xl p-5"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-start">
                <span className="font-display text-2xl font-bold text-line/40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusStyle[publication.status]}`}
                  >
                    {publication.status}
                  </span>
                  <span className="text-[10px] text-muted/60">
                    {publication.displayDate}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[15px] font-semibold leading-6 text-ink transition group-hover:text-accent">
                  {publication.title}
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  {publication.authors.join(', ')} · {publication.venue}
                </p>
                <p className="mt-2 line-clamp-2 text-[12px] leading-6 text-muted">
                  {publication.abstract}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {isConfiguredUrl(publication.pdfUrl) ? (
                    <a
                      href={publication.pdfUrl}
                      download
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent transition hover:underline"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Download PDF
                    </a>
                  ) : null}
                  {isConfiguredUrl(publication.externalUrl) ? (
                    <a
                      href={publication.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent transition hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      External publication link
                    </a>
                  ) : null}
                  {!isConfiguredUrl(publication.pdfUrl) &&
                  !isConfiguredUrl(publication.externalUrl) ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-muted/55">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      No public PDF or DOI yet
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
