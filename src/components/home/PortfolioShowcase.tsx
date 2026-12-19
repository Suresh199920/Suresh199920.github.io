import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, GraduationCap, BriefcaseBusiness, Users } from 'lucide-react'
import type { PreviewSection } from '../../types'
import { useSiteContent } from '../../context/SiteContentProvider'
import { PREVIEW_ROUTES } from '../../lib/previews'
import { SmartImage } from '../common/SmartImage'
import { cn } from '../../lib/utils'

/**
 * The three strands, set as a magazine contents page. On desktop the index is
 * interactive: hovering or focusing a strand swaps the large photographic
 * plate beside it. Below `lg` the same content becomes three printed cards.
 */

const STRAND_META: Record<
  PreviewSection['id'],
  {
    tone: string
    bright: string
    label: string
    icon: typeof BriefcaseBusiness
    cta: string
  }
> = {
  professional: {
    tone: '--accent',
    bright: '#f2a488',
    label: 'Career & engineering',
    icon: BriefcaseBusiness,
    cta: 'Open the professional strand',
  },
  academic: {
    tone: '--accent-2',
    bright: '#c3d094',
    label: 'Education & research',
    icon: GraduationCap,
    cta: 'Open the academic strand',
  },
  social: {
    tone: '--accent-3',
    bright: '#f0c36a',
    label: 'Personal & media',
    icon: Users,
    cta: 'Open the social strand',
  },
}

const tone = (name: string, alpha = 1) => `rgb(var(${name}) / ${alpha})`

function StrandTitle({
  id,
  name,
  accentColor,
}: {
  id: PreviewSection['id']
  name: string
  accentColor?: string
}) {
  if (id === 'social') {
    return (
      <>
        {name}{' '}
        <span className="serif-accent" style={accentColor ? { color: accentColor } : undefined}>
          space
        </span>
      </>
    )
  }
  return <>{name}</>
}

export function PortfolioShowcase() {
  const { previews } = useSiteContent()
  const [hovered, setHovered] = useState<PreviewSection['id'] | null>(null)

  const ordered = useMemo(
    () =>
      previews
        .filter((section) => section.visible)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [previews],
  )

  if (ordered.length === 0) return null

  const active: PreviewSection = ordered.find((section) => section.id === hovered) ?? ordered[0]
  const activeMeta = STRAND_META[active.id]

  return (
    <section
      id="strands"
      className="shell scroll-mt-[96px] pt-16 sm:pt-20 lg:pt-24"
      aria-labelledby="explore-heading"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Explore the portfolio</p>
          <h2
            id="explore-heading"
            className="mt-4 font-display text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
          >
            Three strands, one <span className="serif-accent text-accent">practice.</span>
          </h2>
        </div>
        <div className="max-w-sm md:pb-1.5 md:text-right">
          <p className="font-grotesk text-[9px] font-semibold uppercase tracking-[0.24em] text-muted/65">
            Section 01 — Contents
          </p>
          <p className="mt-2 text-[12.5px] leading-6 text-muted">
            Career, study and personal life stay separate on purpose — pick a strand to follow
            it end to end.
          </p>
        </div>
      </div>

      {/* Desktop: interactive contents index + plate */}
      <div className="mt-10 hidden lg:grid lg:grid-cols-[1fr_0.9fr] lg:gap-12 xl:gap-16">
        <div className="flex flex-col justify-center border-t-2 border-ink">
          {ordered.map((section, index) => {
            const meta = STRAND_META[section.id]
            const Icon = meta.icon
            const isActive = section.id === active.id
            return (
              <Link
                key={section.id}
                to={PREVIEW_ROUTES[section.id]}
                onMouseEnter={() => setHovered(section.id)}
                onFocus={() => setHovered(section.id)}
                className="group relative grid grid-cols-[42px_1fr_44px] items-center gap-4 border-b border-line/25 px-3 py-7 transition-colors duration-300 xl:py-8"
                style={{
                  background: isActive
                    ? `linear-gradient(90deg, ${tone(meta.tone, 0.1)}, transparent 78%)`
                    : undefined,
                }}
              >
                <span
                  className="absolute bottom-0 left-0 top-0 w-[3px] rounded-full transition-all duration-500"
                  style={{
                    background: tone(meta.tone),
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'scaleY(1)' : 'scaleY(0.4)',
                  }}
                  aria-hidden="true"
                />

                <span
                  className="font-grotesk text-[11px] font-semibold tracking-[0.18em]"
                  style={{ color: tone(meta.tone) }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                    <h3
                      className={cn(
                        'font-display text-[clamp(2.1rem,3.4vw,3.15rem)] font-semibold leading-[0.95] tracking-[-0.025em] transition-colors duration-300',
                        isActive ? 'text-ink' : 'text-ink/45 group-hover:text-ink',
                      )}
                    >
                      <StrandTitle
                        id={section.id}
                        name={section.name}
                        accentColor={isActive ? tone(meta.tone) : undefined}
                      />
                    </h3>
                    <span
                      className="inline-flex items-center gap-1.5 font-grotesk text-[9px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: tone(meta.tone) }}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {meta.label}
                    </span>
                  </div>

                  <p className="mt-2 max-w-md text-[12.5px] leading-6 text-muted">
                    {section.subtitle} — {section.highlights[0]?.title}
                    {section.highlights[1] ? `, ${section.highlights[1].title.toLowerCase()}` : ''}
                    {section.highlights[2] ? ` and ${section.highlights[2].title.toLowerCase()}` : ''}.
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {section.highlights.slice(0, 3).map((highlight) => (
                      <span key={highlight.title} className="chip">
                        {highlight.title}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  className={cn(
                    'grid h-11 w-11 place-items-center rounded-full border transition-all duration-300',
                    isActive
                      ? 'border-ink bg-ink text-page shadow-[3px_3px_0_rgb(var(--accent))]'
                      : 'border-line/35 text-muted group-hover:border-line/70 group-hover:text-ink',
                  )}
                  aria-hidden="true"
                >
                  <ArrowUpRight
                    className={cn(
                      'h-4 w-4 transition-transform duration-300',
                      isActive && '-translate-y-0.5 translate-x-0.5',
                    )}
                  />
                </span>
              </Link>
            )
          })}
          <p className="mt-5 flex items-center justify-between font-grotesk text-[9px] font-medium uppercase tracking-[0.2em] text-muted/55">
            <span>Hover or focus a strand to preview it</span>
            <span>{String(ordered.length).padStart(2, '0')} strands · one practice</span>
          </p>
        </div>

        <div className="lg:sticky lg:top-[100px] lg:h-fit">
          <Link
            to={PREVIEW_ROUTES[active.id]}
            className="group relative block overflow-hidden rounded-[10px] border border-line/35 bg-surface p-2.5 shadow-[14px_14px_0_rgba(var(--line)/0.82)] transition-all duration-500 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[18px_18px_0_rgba(var(--line)/0.82)]"
            aria-label={`Open the ${active.name} strand`}
          >
            <div className="relative h-[560px] overflow-hidden rounded-[5px] bg-[#1a1612] xl:h-[600px]">
              {ordered.map((section) => {
                const meta = STRAND_META[section.id]
                const isActive = section.id === active.id
                return (
                  <div
                    key={section.id}
                    className={cn(
                      'absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
                    )}
                    aria-hidden={!isActive}
                  >
                    <SmartImage
                      src={section.image}
                      alt=""
                      className="absolute inset-0 h-full w-full"
                      imgClassName="h-full w-full object-cover [filter:saturate(0.88)_contrast(1.03)]"
                      fallbackLabel={section.name}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, rgba(20,16,12,0.1) 0%, rgba(20,16,12,0.42) 40%, rgba(20,16,12,0.95) 100%), radial-gradient(110% 70% at 100% 0%, ${meta.bright}2e, transparent 58%)`,
                      }}
                      aria-hidden="true"
                    />
                  </div>
                )
              })}

              <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/45 px-3 py-1.5 font-grotesk text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f4efe6]/85 backdrop-blur">
                    Plate {String(ordered.indexOf(active) + 1).padStart(2, '0')} /{' '}
                    {String(ordered.length).padStart(2, '0')}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-grotesk text-[9px] font-semibold uppercase tracking-[0.16em] text-[#1a1612]"
                    style={{ background: activeMeta.bright }}
                  >
                    <activeMeta.icon className="h-3 w-3" aria-hidden="true" />
                    {activeMeta.label}
                  </span>
                </div>

                <div>
                  <p
                    className="font-grotesk text-[9.5px] font-semibold uppercase tracking-[0.24em]"
                    style={{ color: activeMeta.bright }}
                  >
                    {active.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(2.6rem,4vw,3.6rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#f6f1e8]">
                    <StrandTitle id={active.id} name={active.name} accentColor={activeMeta.bright} />
                  </h3>

                  <ul className="mt-5 border-t border-[#f4efe6]/20">
                    {active.highlights.slice(0, 3).map((highlight, index) => (
                      <li
                        key={highlight.title}
                        className="grid grid-cols-[26px_1fr] gap-2 border-b border-[#f4efe6]/15 py-2.5"
                      >
                        <span
                          className="font-grotesk text-[9px] font-semibold tracking-[0.14em]"
                          style={{ color: activeMeta.bright }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-semibold text-[#f6f1e8]">
                            {highlight.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[10.5px] leading-4 text-[#f4efe6]/55">
                            {highlight.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f4efe6] px-4 py-2.5 text-[11.5px] font-semibold text-[#1a1612] transition-all duration-300 group-hover:gap-3.5"
                    style={{ boxShadow: `3px 3px 0 ${activeMeta.bright}` }}
                  >
                    {activeMeta.cta}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 font-grotesk text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
              <span>
                Fig. {String(ordered.indexOf(active) + 1).padStart(2, '0')} — {active.subtitle}
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink/75">
                View strand
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Below lg: printed strand cards */}
      <div className="mt-9 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
        {ordered.map((section, index) => {
          const meta = STRAND_META[section.id]
          const Icon = meta.icon
          return (
            <Link
              key={section.id}
              to={PREVIEW_ROUTES[section.id]}
              className="group flex min-h-[340px] flex-col overflow-hidden rounded-[10px] border border-line/30 bg-surface shadow-[6px_6px_0_rgba(var(--line)/0.78)] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_rgba(var(--line)/0.78)]"
              aria-label={`Open the ${section.name} strand`}
            >
              <div className="relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-[5px] bg-[#1a1612]">
                <SmartImage
                  src={section.image}
                  alt=""
                  className="absolute inset-0 h-full w-full"
                  imgClassName="h-full w-full object-cover [filter:saturate(0.88)_contrast(1.03)] transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel={section.name}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,16,12,0.05) 0%, rgba(20,16,12,0.1) 45%, rgba(20,16,12,0.72) 100%)',
                  }}
                  aria-hidden="true"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full border border-[#f4efe6]/30 bg-[#1a1612]/55 px-2.5 py-1 font-grotesk text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#f4efe6] backdrop-blur">
                  Plate {String(index + 1).padStart(2, '0')} / {String(ordered.length).padStart(2, '0')}
                </span>
                <span
                  className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-grotesk text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#1a1612]"
                  style={{ background: meta.bright }}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  {meta.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-[29px] font-semibold leading-[0.95] tracking-[-0.025em] text-ink">
                  <StrandTitle id={section.id} name={section.name} accentColor={tone(meta.tone)} />
                </h3>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{section.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {section.highlights.slice(0, 2).map((highlight) => (
                    <span key={highlight.title} className="chip">
                      {highlight.title}
                    </span>
                  ))}
                </div>
                <span
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 font-grotesk text-[9.5px] font-semibold uppercase tracking-[0.18em] transition-all group-hover:gap-3"
                  style={{ color: tone(meta.tone) }}
                >
                  Enter strand
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
