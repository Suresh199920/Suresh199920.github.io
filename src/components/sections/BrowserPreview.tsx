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
        className="relative rounded-[22px] border border-line/30 bg-[#040d1a]/95 p-1.5 shadow-[0_42px_120px_-52px_rgba(0,0,0,0.95)] sm:rounded-[26px] sm:p-2.5"
        style={{ boxShadow: `0 42px 120px -52px rgba(0,0,0,0.95), 0 0 80px -60px ${accentHex}` }}
      >
        <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#0a1628] sm:rounded-[20px]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#081527] px-2 py-2 sm:px-3">
            <div className="hidden items-center gap-1.5 pr-1 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5">
              {source.external ? (
                <Globe2 className="h-3 w-3 shrink-0 text-white/40" aria-hidden="true" />
              ) : (
                <Lock className="h-3 w-3 shrink-0 text-emerald-300/80" aria-hidden="true" />
              )}
              <span className="truncate text-[11px] font-medium text-white/70" title={title}>
                {title}
              </span>
              <span className="hidden text-white/20 sm:inline" aria-hidden="true">
                —
              </span>
              <span className="hidden min-w-0 truncate text-[10.5px] text-white/40 md:inline" title={displayUrl}>
                {displayUrl}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setReloadKey((current) => current + 1)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 text-white/50 transition hover:text-white"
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
                className={cn(buttonStyles('primary', 'sm', 'shrink-0'), 'gap-1.5')}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Open full website</span>
                <span className="sr-only sm:hidden">Open full website</span>
              </a>
            ) : null}
          </div>

          {/* Screen */}
          <div className="relative h-[300px] bg-white sm:h-[380px] lg:h-[440px] xl:h-[480px]">
            {source.configured ? (
              <>
                <iframe
                  key={reloadKey}
                  src={source.src}
                  title={`${title} website preview`}
                  className="h-full w-full border-0 bg-white"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setLoaded(true)}
                />

                {!loaded ? (
                  <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#04121f]/85 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-2 px-6 text-center">
                      <Loader2
                        className="h-6 w-6 animate-spin"
                        style={{ color: accentHex }}
                        aria-hidden="true"
                      />
                      <p className="text-xs font-medium text-ink">Loading {title}…</p>
                      <p className="max-w-xs text-[11px] leading-5 text-white/55">
                        The embedded website scrolls inside this frame.
                      </p>
                    </div>
                  </div>
                ) : null}

                {slow && !loaded ? (
                  <div className="absolute inset-x-2 bottom-2 rounded-2xl border border-amber-400/35 bg-[#1c1608]/95 p-3.5 shadow-xl backdrop-blur sm:inset-x-3 sm:bottom-3 sm:p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      This website is taking longer than expected
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-amber-100/75">
                      Some sites block being embedded with{' '}
                      <code className="rounded bg-black/25 px-1">X-Frame-Options</code> or a
                      Content Security Policy. The browser will not let this page bypass that,
                      so use the direct link instead.
                    </p>
                    {source.fullUrl ? (
                      <a
                        href={source.fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonStyles('primary', 'sm', 'mt-3')}
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open full website
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </>
            ) : (
              <div className="grid h-full place-items-center bg-[#04121f] px-6 text-center">
                <div className="max-w-md">
                  <span
                    className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border"
                    style={{
                      borderColor: `${accentHex}44`,
                      background: `${accentHex}1f`,
                      color: accentHex,
                    }}
                  >
                    <Globe2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold text-ink">
                    Website URL not configured
                  </h2>
                  <p className="mt-2 text-[13px] leading-6 text-muted">
                    An administrator can add the {section.name.toLowerCase()} website address
                    in{' '}
                    <code className="rounded bg-surface/60 px-1">/admin → Site content</code>.
                    Nothing is invented here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Monitor stand: a small visual cue that this is a TV-style screen. */}
      <div className="mx-auto h-1.5 w-24 rounded-b-xl bg-line/30 sm:w-28" aria-hidden="true" />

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
