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
import { GlassCard } from '../common/GlassCard'
import { buttonStyles } from '../common/Button'
import { Reveal } from '../common/Reveal'

const principleIcons = {
  network: Network,
  gauge: Gauge,
  clipboard: ClipboardCheck,
} as const

export function AboutSection() {
  const { toast } = useToast()

  return (
    <section id="about" className="shell scroll-mt-[100px] pt-14 sm:pt-16">
      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.95fr]">
        <Reveal>
          <GlassCard className="h-full p-6 sm:p-7" glow="cyan">
            <p className="eyebrow mb-2">About Me</p>
            <h2 className="max-w-xl font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
              Engineering that keeps buildings{' '}
              <span className="text-gradient">running</span>
            </h2>

            <div className="mt-4 space-y-3.5">
              {profile.bio.slice(0, 2).map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="text-[13px] leading-6 text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/70">
                Working knowledge
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {profile.expertise.slice(0, 10).map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
                <Link
                  to="/knowledge-hub"
                  className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent transition hover:bg-accent/15"
                >
                  Knowledge Hub
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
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
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-4">
            <GlassCard className="p-6" glow="violet">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet">
                  Currently
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Active
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/40 text-accent">
                    <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-semibold text-ink">
                      BMS Operation &amp; Technical Support
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      Dr. Sulaiman Al Habib Medical Group · Jun 2024 — Present
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-muted/70">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Riyadh, Saudi Arabia
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/40 text-violet">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-semibold text-ink">
                      B.Tech (Hons) — Mechanical Engineering
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      Lincoln University College · Dec 2025 — Present
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/40 text-magenta">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-semibold text-ink">
                      Research focus
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      Smart HVAC, IoT-BMS, energy efficiency and building automation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-line/20 bg-page/30 px-3 py-2.5">
                <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-muted/60">
                  <Cpu className="h-3 w-3" aria-hidden="true" />
                  Availability
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted">
                  {profile.availability}
                </p>
              </div>
            </GlassCard>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {profile.principles.slice(0, 3).map((principle) => {
                const Icon =
                  principleIcons[principle.icon as keyof typeof principleIcons] ?? Network
                return (
                  <div
                    key={principle.title}
                    className="flex items-start gap-3 rounded-2xl border border-line/20 bg-surface/25 px-4 py-3"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] font-semibold text-ink">{principle.title}</p>
                      <p className="mt-0.5 text-[10px] leading-4 text-muted">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
