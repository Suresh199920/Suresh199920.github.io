import { ExternalLink, GraduationCap, Paperclip } from 'lucide-react'
import type { Qualification } from '../../types'
import { isConfiguredUrl } from '../../lib/utils'

interface EducationTimelineProps {
  qualifications: Qualification[]
}

export function EducationTimeline({ qualifications }: EducationTimelineProps) {
  return (
    <ol className="relative ml-2 space-y-5 border-l border-line/25 pl-6 sm:ml-3 sm:pl-8">
      <span
        className="timeline-line pointer-events-none absolute -left-px top-0 h-full w-px"
        aria-hidden="true"
      />
      {qualifications.map((item, index) => (
        <li key={item.id} className="relative">
          <span
            className="absolute -left-[31px] top-6 grid h-4 w-4 place-items-center rounded-full border border-accent/60 bg-page shadow-[0_0_0_4px_rgba(var(--accent)/0.12)] sm:-left-[39px]"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>

          <div className="glass card-lift rounded-[10px] p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-semibold leading-6 text-ink">
                    {item.qualification}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-muted">{item.institution}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {item.status ? (
                  <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-accent">
                    {item.status}
                  </span>
                ) : null}
                <span className="rounded-full border border-line/25 px-2 py-0.5 text-[10px] font-medium text-muted">
                  {item.period}
                </span>
              </div>
            </div>

            <p className="mt-3 text-[12px] leading-6 text-muted">{item.description}</p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/15 pt-3">
              <span className="text-[9px] uppercase tracking-[0.16em] text-muted/50">
                {String(index + 1).padStart(2, '0')} · Academic record
              </span>
              {isConfiguredUrl(item.documentUrl) ? (
                <a
                  href={item.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent transition hover:underline"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  {item.documentLabel}
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[10px] text-muted/60">
                  <Paperclip className="h-3 w-3" aria-hidden="true" />
                  {item.documentLabel}
                </span>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
