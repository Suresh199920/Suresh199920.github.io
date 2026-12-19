import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  ClipboardCheck,
  Cpu,
  Gauge,
  GraduationCap,
  MapPin,
  Network,
} from 'lucide-react'
import { profile } from '../../data/profile'
import { PROFESSIONAL_PORTFOLIO_URL, SETUP_HINTS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../common/Button'
import { Reveal } from '../common/Reveal'

const principleIcons = {
  network: Network,
  gauge: Gauge,
  clipboard: ClipboardCheck,
} as const

const CURRENT = [
  {
    icon: BriefcaseBusiness,
    ink: 'rgb(var(--accent))',
    soft: 'rgba(var(--accent) / 0.16)',
    title: 'BMS Operation & Technical Support',
    meta: 'Dr. Sulaiman Al Habib Medical Group · Jun 2024 — Present',
    note: 'Riyadh, Saudi Arabia',
  },
  {
    icon: GraduationCap,
    ink: 'rgb(var(--accent-2))',
    soft: 'rgba(var(--accent-2) / 0.2)',
    title: 'B.Tech (Hons) — Mechanical Engineering',
    meta: 'Lincoln University College · Dec 2025 — Present',
    note: 'Studying alongside full-time practice',
  },
  {
    icon: BookOpen,
    ink: 'rgb(var(--accent-3))',
    soft: 'rgba(var(--accent-3) / 0.2)',
    title: 'Research focus',
    meta: 'Smart HVAC, IoT-BMS, energy efficiency and building automation.',
    note: 'Drafts shared openly in the academic record',
  },
]

/**
 * The practice, set as a magazine spread: a drop-cap essay sheet on the left
 * and a dark "currently" ledger with a numbered principles index on the right.
 */
export function AboutSection() {
  const { toast } = useToast()
  const [lead, ...restBio] = profile.bio.slice(0, 3)

  return (
    <section
      id="about"
      className="shell scroll-mt-[100px] pt-16 sm:pt-20 lg:pt-24"
      aria-labelledby="about-heading"
    >
      <Reveal>
        <div className="flex flex-col gap-5 border-b-2 border-ink pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">About me</p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
            >
              Engineering that keeps buildings{' '}
              <span className="serif-accent text-accent">running.</span>
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-3 pb-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted/65">
            <span className="h-px w-8 bg-line/40" aria-hidden="true" />
            01 / The practice
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.28fr_0.92fr] lg:gap-6">
        {/* Essay sheet */}
        <Reveal className="h-full">
          <article
            data-spotlight=""
            className="glass glow-cyan relative flex h-full flex-col overflow-hidden rounded-[10px] p-6 sm:p-9"
          >
            <span
              className="pointer-events-none absolute -right-4 -top-8 select-none font-serif text-[150px] italic leading-none text-accent/15 sm:right-4 sm:text-[190px]"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <div className="relative flex items-center justify-between gap-3 border-b border-line/20 pb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/65">
              <span>Profile · Eng. Sureshkumar</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                Riyadh, KSA
              </span>
            </div>

            <div className="relative mt-6 max-w-[48rem]">
              {lead ? (
                <p className="dropcap text-[15px] leading-[1.85] text-ink/90 sm:text-[16px]">
                  {lead}
                </p>
              ) : null}
              {restBio.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className={
                    index === 0
                      ? 'mt-4 text-[13.5px] leading-7 text-muted sm:text-[14px]'
                      : 'mt-3 text-[13px] leading-7 text-muted'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="relative mt-8 border-t border-line/20 pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-muted/70">
                  Working knowledge
                </p>
                <span className="font-serif text-[18px] italic text-muted/70">
                  {profile.expertise.length} disciplines
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {profile.expertise.slice(0, 10).map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
                <Link
                  to="/knowledge-hub"
                  className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 text-[10.5px] font-medium text-accent transition hover:bg-accent/15"
                >
                  Knowledge Hub
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative mt-auto flex flex-wrap gap-3 pt-8">
              {isConfiguredUrl(PROFESSIONAL_PORTFOLIO_URL) ? (
                <a
                  href={PROFESSIONAL_PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('primary', 'md')}
                >
                  Full professional portfolio
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className={buttonStyles('primary', 'md')}
                  onClick={() =>
                    toast(SETUP_HINTS.professional, {
                      title: 'Professional portfolio not configured',
                      tone: 'warning',
                    })
                  }
                >
                  Full professional portfolio
                </button>
              )}
              <Link to="/contact" className={buttonStyles('ghost', 'md')}>
                Get in touch
              </Link>
            </div>
          </article>
        </Reveal>

        {/* Currently ledger + principles */}
        <Reveal delay={0.08} className="h-full">
          <div className="flex h-full flex-col gap-5">
            <div className="relative overflow-hidden rounded-[10px] bg-[#1a1612] p-6 text-[#f4efe6] shadow-[8px_8px_0_rgb(var(--accent))] sm:p-7">
              <span className="absolute inset-x-0 top-0 h-[3px] bg-[#c8452b]" aria-hidden="true" />
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(244,239,230,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.045) 1px, transparent 1px)',
                  backgroundSize: '52px 52px',
                }}
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e98d72]">
                  Currently
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/20 bg-[#f4efe6]/[0.06] px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#f4efe6]/80">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a2b076] opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#a2b076]" />
                  </span>
                  Active · 2026
                </span>
              </div>

              <ol className="relative mt-6 space-y-5">
                {CURRENT.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.title}
                      className="grid grid-cols-[30px_1fr] gap-3.5 border-b border-[#f4efe6]/10 pb-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#f4efe6]/45">
                          0{index + 1}
                        </span>
                        <span
                          className="grid h-8 w-8 place-items-center rounded-[6px] border"
                          style={{ borderColor: item.soft, background: item.soft, color: item.ink }}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-[#f6f1e8]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11.5px] leading-5 text-[#f4efe6]/65">{item.meta}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#f4efe6]/45">
                          <span
                            className="h-1 w-1 rounded-full"
                            style={{ background: item.ink }}
                            aria-hidden="true"
                          />
                          {item.note}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>

              <div className="relative mt-5 flex items-start gap-3 rounded-[6px] border border-[#f4efe6]/12 bg-[#f4efe6]/[0.04] px-4 py-3.5">
                <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e0ad58]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#f4efe6]/55">
                    Availability
                  </p>
                  <p className="mt-1 text-[11.5px] leading-5 text-[#f4efe6]/80">
                    {profile.availability}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-[10px] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-line/20 pb-3">
                <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-muted/70">
                  Principles
                </p>
                <span className="font-serif text-[17px] italic text-muted/60">How I work</span>
              </div>
              <ul className="divide-y divide-line/15">
                {profile.principles.slice(0, 3).map((principle, index) => {
                  const Icon =
                    principleIcons[principle.icon as keyof typeof principleIcons] ?? Network
                  return (
                    <li key={principle.title} className="group flex items-start gap-3 py-3.5">
                      <span className="mt-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-accent">
                        0{index + 1}
                      </span>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[6px] border border-line/25 bg-page/50 text-ink transition group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[13px] font-semibold text-ink">
                          {principle.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-[1.65] text-muted">
                          {principle.description}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
