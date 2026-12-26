import { useEffect, useState } from 'react'
import {
  ExternalLink,
  Globe2,
  Loader2,
  Lock,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react'
import type { PreviewSection } from '../../types'
import type { PreviewSource } from '../../lib/previews'
import { buttonStyles } from '../common/Button'
import { cn } from '../../lib/utils'

interface BrowserPreviewProps {
  section: PreviewSection
  source: PreviewSource
  accentHex: string
}

/**
 * Compact, TV-style browser window used by the three dedicated preview pages.
 * It embeds the real site (never a screenshot), keeps its own scrollbar and
 * reports loading, slow and blocked-embedding states honestly.
 *
 * Styled as a warm ink monitor on the paper page, with a flat terracotta
 * offset so it belongs to the editorial print system.
 */
export function BrowserPreview({ section, source, accentHex }: BrowserPreviewProps) {
  const [reloadKey, setReloadKey] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [slow, setSlow] = useState(false)

  const title = section.pageTitle?.trim() || section.name
  const displayUrl = source.fullUrl ?? 'Not configured'

  useEffect(() => {
    setLoaded(false)
    setSlow(false)
  }, [source.src, reloadKey])

  useEffect(() => {
    if (!source.configured || loaded) {
      setSlow(false)
      return
    }
    const timer = window.setTimeout(() => setSlow(true), 8000)
    return () => window.clearTimeout(timer)
  }, [source.configured, loaded, reloadKey, source.src])

  return (
    <figure className="mx-auto w-full max-w-5xl">
      <div
        className="relative rounded-[22px] border border-[#f4efe6]/10 bg-[#1a1612] p-1.5 shadow-[0_34px_80px_-48px_rgba(28,24,20,0.75),10px_10px_0_rgba(200,69,43,0.9)] sm:rounded-[24px] sm:p-2.5"
        style={{ boxShadow: `0 34px 80px -48px rgba(28, 24, 20, 0.75), 10px 10px 0 ${accentHex}` }}
      >
        <div className="overflow-hidden rounded-[16px] border border-[#f4efe6]/10 bg-[#221c17] sm:rounded-[18px]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-[#f4efe6]/10 bg-[#221c17] px-2 py-2 sm:px-3">
            <div className="hidden items-center gap-1.5 pr-1 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e46a4c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e0ad58]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#a2b076]" />
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-[#f4efe6]/10 bg-[#14110e]/70 px-2.5 py-1.5">
              {source.external ? (
                <Globe2 className="h-3 w-3 shrink-0 text-[#f4efe6]/40" aria-hidden="true" />
              ) : (
                <Lock className="h-3 w-3 shrink-0 text-[#a2b076]" aria-hidden="true" />
              )}
              <span className="truncate text-[11px] font-medium text-[#f4efe6]/75" title={title}>
                {title}
              </span>
              <span className="hidden text-[#f4efe6]/20 sm:inline" aria-hidden="true">
                —
              </span>
              <span
                className="hidden min-w-0 truncate font-mono text-[10px] text-[#f4efe6]/40 md:inline"
                title={displayUrl}
              >
                {displayUrl}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setReloadKey((current) => current + 1)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-[#f4efe6]/10 text-[#f4efe6]/50 transition hover:border-[#f4efe6]/30 hover:text-[#f4efe6]"
              aria-label="Reload preview"
            >
              <RefreshCw
                className={cn('h-3.5 w-3.5', !loaded && source.configured && 'animate-spin')}
                aria-hidden="true"
              />
            </button>

            {source.configured && source.fullUrl ? (
              <a
                href={source.fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonStyles('primary', 'sm', 'shrink-0 gap-1.5'), 'btn-paper')}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Open full website</span>
                <span className="sr-only sm:hidden">Open full website</span>
              </a>
            ) : null}
          </div>

          {/* Screen */}
          <div className="relative h-[300px] bg-[#f4efe6] sm:h-[380px] lg:h-[440px] xl:h-[480px]">
            {source.configured ? (
              <>
                <iframe
                  key={reloadKey}
                  src={source.src}
                  title={`${title} website preview`}
                  className="h-full w-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setLoaded(true)}
                />

                {!loaded ? (
                  <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#14110e]/90">
                    <div className="flex flex-col items-center gap-2 px-6 text-center">
                      <Loader2
                        className="h-6 w-6 animate-spin"
                        style={{ color: accentHex }}
                        aria-hidden="true"
                      />
                      <p className="text-xs font-medium text-[#f4efe6]">Loading {title}…</p>
                      <p className="max-w-xs text-[11px] leading-5 text-[#f4efe6]/55">
                        The embedded website scrolls inside this frame.
                      </p>
                    </div>
                  </div>
                ) : null}

                {slow && !loaded ? (
                  <div className="absolute inset-x-2 bottom-2 rounded-2xl border border-[#e0ad58]/35 bg-[#1c1608]/95 p-3.5 shadow-xl sm:inset-x-3 sm:bottom-3 sm:p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#f0c36a]">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      This website is taking longer than expected
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-[#f4efe6]/70">
                      Some sites block being embedded with{' '}
                      <code className="rounded bg-[#f4efe6]/10 px-1">X-Frame-Options</code> or a
                      Content Security Policy. The browser will not let this page bypass that,
                      so use the direct link instead.
                    </p>
                    {source.fullUrl ? (
                      <a
                        href={source.fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonStyles('primary', 'sm', 'mt-3'), 'btn-paper')}
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open full website
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </>
            ) : (
              <div className="grid h-full place-items-center bg-[#1a1612] px-6 text-center">
                <div className="max-w-md">
                  <span
                    className="mx-auto grid h-12 w-12 place-items-center rounded-[10px] border"
                    style={{
                      borderColor: 'rgba(244, 239, 230, 0.25)',
                      background: 'rgba(244, 239, 230, 0.06)',
                      color: accentHex,
                    }}
                  >
                    <Globe2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold text-[#f4efe6]">
                    Website URL not configured
                  </h2>
                  <p className="mt-2 text-[13px] leading-6 text-[#f4efe6]/60">
                    An administrator can add the {section.name.toLowerCase()} website address
                    in{' '}
                    <code className="rounded bg-[#f4efe6]/10 px-1 text-[#f4efe6]/80">
                      /admin → Site content
                    </code>
                    . Nothing is invented here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Monitor stand: a small visual cue that this is a TV-style screen. */}
      <div className="mx-auto h-1.5 w-24 rounded-b-xl bg-[#1a1612]/60 sm:w-28" aria-hidden="true" />

      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 text-center text-[10.5px] leading-5 text-muted/70">
        <span>Live preview — not a screenshot. Scroll inside the frame.</span>
        {source.configured && source.fullUrl ? (
          <a
            href={source.fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-accent transition hover:underline"
          >
            Open full website
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        ) : null}
      </figcaption>
    </figure>
  )
}
