import type { WebProject } from '../../data/projects'

const DOTS = ['#ff5f57', '#febc2e', '#28c840']

/**
 * A designed, animated preview for projects that have no real screenshot.
 *
 * It never pretends to be a photograph of the product: it is a stylised
 * browser frame whose skeleton matches the kind of artefact (a site, a
 * dashboard-like web app, or a calculation tool). Motion is limited to a
 * slow pulse and staggered bars, and the global reduced-motion rule turns
 * it off entirely.
 */
export function ProjectPreview({ project, accent }: { project: WebProject; accent: string }) {
  const host = project.url
    ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.id}.local`

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 88% -10%, ${accent}22, transparent 58%), #02101f`,
      }}
    >
      <div className="pointer-events-none absolute inset-0 blueprint opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full blur-3xl motion-safe:animate-pulse-soft"
        style={{ background: `${accent}33` }}
        aria-hidden="true"
      />

      <div className="absolute inset-x-3 bottom-3 top-8 overflow-hidden rounded-lg border border-white/10 bg-[#061a30]/92 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)]">
        {/* Browser chrome */}
        <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-white/[0.035] px-2.5">
          <span className="flex gap-1" aria-hidden="true">
            {DOTS.map((color) => (
              <span key={color} className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
            ))}
          </span>
          <span className="ml-1 flex-1 truncate rounded bg-black/35 px-2 py-0.5 font-mono text-[6.5px] tracking-[0.06em] text-white/40">
            {host}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full motion-safe:animate-pulse-soft"
            style={{ background: accent }}
            aria-hidden="true"
          />
        </div>

        <div className="h-[calc(100%-1.5rem)] p-2.5">
          {project.kind === 'Web app' ? (
            <AppSkeleton accent={accent} />
          ) : project.kind === 'Tool' ? (
            <ToolSkeleton accent={accent} />
          ) : (
            <SiteSkeleton accent={accent} />
          )}
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[6.5px] uppercase tracking-[0.16em] text-white/30">
        Preview · not a screenshot
      </span>
    </div>
  )
}

function AppSkeleton({ accent }: { accent: string }) {
  return (
    <div className="flex h-full gap-2">
      <div className="hidden w-1/5 flex-col gap-1 sm:flex" aria-hidden="true">
        {[0, 1, 2, 3].map((row) => (
          <span
            key={row}
            className="h-1.5 rounded-full bg-white/10 motion-safe:animate-pulse-soft"
            style={{ width: `${70 - row * 8}%`, animationDelay: `${row * 0.25}s`, animationDuration: '3.4s' }}
          />
        ))}
        <span className="mt-auto h-4 rounded" style={{ background: `${accent}26` }} />
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-white/20" />
          <span className="ml-auto h-1.5 w-7 rounded-full" style={{ background: `${accent}55` }} />
        </div>

        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((stat) => (
            <div key={stat} className="rounded border border-white/10 bg-white/[0.04] p-1">
              <span className="block h-1 w-4 rounded bg-white/10" />
              <span
                className="mt-1 block h-2 w-6 rounded-sm"
                style={{ background: `${accent}${stat === 0 ? 'aa' : '55'}` }}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-1 items-end gap-1 rounded border border-white/10 bg-white/[0.03] p-1.5" aria-hidden="true">
          {[6, 9, 7, 12, 8, 11, 5, 10].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm motion-safe:animate-pulse-soft"
              style={{
                height: `${height * 4}px`,
                background: accent,
                opacity: 0.42,
                animationDelay: `${index * 0.18}s`,
                animationDuration: '2.8s',
              }}
            />
          ))}
        </div>

        <div className="flex gap-1" aria-hidden="true">
          <span className="h-1 flex-1 rounded-full bg-white/10" />
          <span className="h-1 w-6 rounded-full" style={{ background: `${accent}66` }} />
        </div>
      </div>
    </div>
  )
}

function ToolSkeleton({ accent }: { accent: string }) {
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-14 rounded-full bg-white/20" />
        <span className="ml-auto h-3 w-9 rounded" style={{ background: `${accent}2e` }} />
      </div>

      <div className="flex flex-1 items-center gap-2">
        <div className="grid w-[38%] place-items-center" aria-hidden="true">
          <span className="relative grid h-20 w-20 place-items-center sm:h-24 sm:w-24">
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(${accent} 0 68%, rgba(255,255,255,0.07) 68% 100%)`,
              }}
            />
            <span className="absolute inset-[16%] rounded-full bg-[#061a30]" />
            <span className="relative font-mono text-[10px] font-semibold" style={{ color: accent }}>
              68
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-1.5" aria-hidden="true">
          {[82, 64, 48].map((width, index) => (
            <div key={index} className="space-y-0.5">
              <span className="block h-1 w-8 rounded bg-white/12" />
              <span className="block h-1.5 rounded-full bg-white/[0.07]">
                <span
                  className="block h-full rounded-full motion-safe:animate-pulse-soft"
                  style={{
                    width: `${width}%`,
                    background: accent,
                    opacity: 0.55,
                    animationDelay: `${index * 0.3}s`,
                    animationDuration: '3.2s',
                  }}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SiteSkeleton({ accent }: { accent: string }) {
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-sm" style={{ background: `${accent}88` }} />
        <span className="h-1 w-8 rounded-full bg-white/12" />
        <span className="ml-auto h-1 w-6 rounded-full bg-white/10" />
        <span className="h-1 w-6 rounded-full bg-white/10" />
        <span className="h-2.5 w-8 rounded-full" style={{ background: `${accent}44` }} />
      </div>

      <div className="rounded border border-white/10 bg-white/[0.035] p-2">
        <span className="block h-2 w-3/4 rounded bg-white/18" />
        <span className="mt-1 block h-1 w-1/2 rounded bg-white/10" />
        <span className="mt-2 inline-block h-2 w-10 rounded-full" style={{ background: `${accent}66` }} />
      </div>

      <div className="grid flex-1 grid-cols-3 gap-1" aria-hidden="true">
        {[0, 1, 2].map((card) => (
          <div key={card} className="flex flex-col rounded border border-white/10 bg-white/[0.03] p-1">
            <span
              className="h-4 w-full rounded-sm motion-safe:animate-pulse-soft"
              style={{ background: `${accent}${card === 1 ? '44' : '26'}`, animationDelay: `${card * 0.3}s`, animationDuration: '3.6s' }}
            />
            <span className="mt-1 block h-1 w-3/4 rounded bg-white/12" />
            <span className="mt-0.5 block h-1 w-1/2 rounded bg-white/[0.07]" />
          </div>
        ))}
      </div>
    </div>
  )
}
