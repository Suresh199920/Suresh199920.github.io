import { useState } from 'react'
import { Download, ExternalLink, FileWarning, Send } from 'lucide-react'
import { isConfiguredUrl } from '../../lib/utils'
import { CONTACT_EMAIL } from '../../data/config'
import { buttonStyles } from './Button'

interface PdfViewerProps {
  url: string | null
  title: string
  description?: string
  unavailableNote?: string
}

export function PdfViewer({ url, title, description, unavailableNote }: PdfViewerProps) {
  const [loaded, setLoaded] = useState(false)
  const available = isConfiguredUrl(url)

  if (!available) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-line/25 bg-page/40 p-6">
        <div className="pointer-events-none absolute inset-0 blueprint opacity-30" aria-hidden="true" />
        <div className="relative">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-magenta/35 bg-magenta/10 text-magenta">
            <FileWarning className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-base font-semibold text-ink">
            Document not published yet
          </h3>
          <p className="mt-2 text-[13px] leading-6 text-muted">
            {unavailableNote ??
              'The PDF for this record has not been uploaded. There is no preview or download link to avoid pointing you at a broken file.'}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              `Document request: ${title}`,
            )}`}
            className={buttonStyles('ghost', 'sm', 'mt-4')}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Request a copy
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line/25 bg-page/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/20 px-3 py-2.5">
        <span className="min-w-0 truncate px-1 text-[11px] uppercase tracking-[0.14em] text-muted">
          PDF · {title}
        </span>
        <div className="flex items-center gap-1">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-muted transition hover:bg-line/15 hover:text-ink"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Open
          </a>
          <a
            href={url}
            download
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-muted transition hover:bg-line/15 hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </a>
        </div>
      </div>
      {!loaded ? (
        <div className="relative h-[420px] animate-pulse bg-gradient-to-br from-page-2 to-page">
          <div className="absolute inset-0 grid place-items-center text-[11px] uppercase tracking-[0.16em] text-muted">
            Loading document…
          </div>
        </div>
      ) : null}
      <iframe
        src={`${url}#view=FitH`}
        title={`${title} PDF preview`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={loaded ? 'h-[420px] w-full bg-white' : 'hidden'}
      />
      {description ? (
        <p className="border-t border-line/20 px-4 py-3 text-[11px] leading-5 text-muted">
          {description}
        </p>
      ) : null}
    </div>
  )
}
