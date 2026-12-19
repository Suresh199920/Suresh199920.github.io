import type { WebProject } from '../../data/projects'

const DOTS = ['#e46a4c', '#e0ad58', '#a2b076']
const PAPER = '#f4efe6'
const INK = '#1a1612'

/**
 * A designed, animated preview for projects that have no real screenshot.
 *
 * It never pretends to be a photograph of the product: it is a stylised
 * browser frame printed on warm ink stock, whose skeleton matches the kind
 * of artefact (a site, a dashboard-like web app, or a calculation tool).
 * Motion is limited to a slow pulse and staggered bars, and the global
 * reduced-motion rule turns it off entirely.
 */
export function ProjectPreview({ project, accentVar }: { project: WebProject; accentVar: string }) {
  const host = project.url
    ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.id}.local`
  const tone = (alpha: number) => `rgb(${accentVar} / ${alpha})`

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 88% -10%, ${tone(0.24)}, transparent 58%), ${INK}`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: `linear-gradient(${PAPER}0d 1px, transparent 1px), linear-gradient(90deg, ${PAPER}0d 1px, transparent 1px)`,
          backgroundSize: '34px 34px',
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-x-3 bottom-3 top-8 overflow-hidden rounded-lg border border-[#f4efe6]/12 bg-[#221c17]/95 shadow-[0_18px_36px_-24px_rgba(0,0,0,0.9)]">
        {/* Browser chrome */}
        <div className="flex h-6 items-center gap-1.5 border-b border-[#f4efe6]/10 bg-[#f4efe6]/[0.035] px-2.5">
          <span className="flex gap-1" aria-hidden="true">
            {DOTS.map((color) => (
              <span key={color} className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
            ))}
          </span>
          <span className="ml-1 flex-1 truncate rounded bg-[#14110e]/70 px-2 py-0.5 font-mono text-[6.5px] tracking-[0.06em] text-[#f4efe6]/45">
            {host}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full motion-safe:animate-pulse-soft"
            style={{ background: `rgb(${accentVar})` }}
            aria-hidden="true"
          />
        </div>

        <div className="h-[calc(100%-1.5rem)] p-2.5">
          {project.kind === 'Web app' ? (
            <AppSkeleton tone={tone} />
          ) : project.kind === 'Tool' ? (
            <ToolSkeleton tone={tone} accentVar={accentVar} />
          ) : (
            <SiteSkeleton tone={tone} />
          )}
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[6.5px] uppercase tracking-[0.16em] text-[#f4efe6]/35">
        Preview · not a screenshot
      </span>
    </div>
  )
}

type Tone = (alpha: number) => string

function AppSkeleton({ tone }: { tone: Tone }) {
  return (
    <div className="flex h-full gap-2">
      <div className="hidden w-1/5 flex-col gap-1 sm:flex" aria-hidden="true">
        {[0, 1, 2, 3].map((row) => (
          <span
            key={row}
            className="h-1.5 rounded-full bg-[#f4efe6]/10 motion-safe:animate-pulse-soft"
            style={{ width: `${70 - row * 8}%`, animationDelay: `${row * 0.25}s`, animationDuration: '3.4s' }}
          />
        ))}
        <span className="mt-auto h-4 rounded" style={{ background: tone(0.18) }} />
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-[#f4efe6]/20" />
          <span className="ml-auto h-1.5 w-7 rounded-full" style={{ background: tone(0.4) }} />
        </div>

        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((stat) => (
            <div key={stat} className="rounded border border-[#f4efe6]/10 bg-[#f4efe6]/[0.04] p-1">
              <span className="block h-1 w-4 rounded bg-[#f4efe6]/10" />
              <span
                className="mt-1 block h-2 w-6 rounded-sm"
                style={{ background: tone(stat === 0 ? 0.7 : 0.35) }}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-1 items-end gap-1 rounded border border-[#f4efe6]/10 bg-[#f4efe6]/[0.03] p-1.5" aria-hidden="true">
          {[6, 9, 7, 12, 8, 11, 5, 10].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm motion-safe:animate-pulse-soft"
              style={{
                height: `${height * 4}px`,
                background: tone(0.55),
                animationDelay: `${index * 0.18}s`,
                animationDuration: '2.8s',
              }}
            />
          ))}
        </div>

        <div className="flex gap-1" aria-hidden="true">
          <span className="h-1 flex-1 rounded-full bg-[#f4efe6]/10" />
          <span className="h-1 w-6 rounded-full" style={{ background: tone(0.45) }} />
        </div>
      </div>
    </div>
  )
}

function ToolSkeleton({ tone, accentVar }: { tone: Tone; accentVar: string }) {
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-14 rounded-full bg-[#f4efe6]/20" />
        <span className="ml-auto h-3 w-9 rounded" style={{ background: tone(0.2) }} />
      </div>

      <div className="flex flex-1 items-center gap-2">
        <div className="grid w-[38%] place-items-center" aria-hidden="true">
          <span className="relative grid h-20 w-20 place-items-center sm:h-24 sm:w-24">
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(rgb(${accentVar}) 0 68%, rgba(244, 239, 230, 0.08) 68% 100%)`,
              }}
            />
            <span className="absolute inset-[16%] rounded-full bg-[#221c17]" />
            <span
              className="relative font-mono text-[10px] font-semibold"
              style={{ color: `rgb(${accentVar})` }}
            >
              68
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-1.5" aria-hidden="true">
          {[82, 64, 48].map((width, index) => (
            <div key={index} className="space-y-0.5">
              <span className="block h-1 w-8 rounded bg-[#f4efe6]/15" />
              <span className="block h-1.5 rounded-full bg-[#f4efe6]/[0.08]">
                <span
                  className="block h-full rounded-full motion-safe:animate-pulse-soft"
                  style={{
                    width: `${width}%`,
                    background: tone(0.55),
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

function SiteSkeleton({ tone }: { tone: Tone }) {
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-sm" style={{ background: tone(0.65) }} />
        <span className="h-1 w-8 rounded-full bg-[#f4efe6]/15" />
        <span className="ml-auto h-1 w-6 rounded-full bg-[#f4efe6]/10" />
        <span className="h-1 w-6 rounded-full bg-[#f4efe6]/10" />
        <span className="h-2.5 w-8 rounded-full" style={{ background: tone(0.3) }} />
      </div>

      <div className="rounded border border-[#f4efe6]/10 bg-[#f4efe6]/[0.035] p-2">
        <span className="block h-2 w-3/4 rounded bg-[#f4efe6]/20" />
        <span className="mt-1 block h-1 w-1/2 rounded bg-[#f4efe6]/10" />
        <span className="mt-2 inline-block h-2 w-10 rounded-full" style={{ background: tone(0.4) }} />
      </div>

      <div className="grid flex-1 grid-cols-3 gap-1" aria-hidden="true">
        {[0, 1, 2].map((card) => (
          <div key={card} className="flex flex-col rounded border border-[#f4efe6]/10 bg-[#f4efe6]/[0.03] p-1">
            <span
              className="h-4 w-full rounded-sm motion-safe:animate-pulse-soft"
              style={{
                background: tone(card === 1 ? 0.35 : 0.2),
                animationDelay: `${card * 0.3}s`,
                animationDuration: '3.6s',
              }}
            />
            <span className="mt-1 block h-1 w-3/4 rounded bg-[#f4efe6]/15" />
            <span className="mt-0.5 block h-1 w-1/2 rounded bg-[#f4efe6]/[0.08]" />
          </div>
        ))}
      </div>
    </div>
  )
}
