import { useMemo, type ComponentType } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Users,
} from 'lucide-react'
import type { PreviewSection, PreviewSectionId } from '../../types'
import { useSiteContent } from '../../context/SiteContentProvider'
import { PREVIEW_ROUTES } from '../../lib/previews'
import { SmartImage } from '../common/SmartImage'

/**
 * Homepage gateways. The three spaces share one dark-navy system but each card
 * is deliberately drawn differently: a technical dossier, an academic record
 * and a rounded media card. The image and copy stay on their own side.
 */

function ProfessionalCard({ section }: { section: PreviewSection }) {
  return (
    <Link
      to={PREVIEW_ROUTES.professional}
      className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-xl border border-accent/25 bg-[#041730] p-5 transition duration-500 hover:-translate-y-1 hover:border-accent/55 hover:shadow-[0_30px_60px_-38px_rgba(0,183,255,0.65)]"
    >
      <SmartImage
        src={section.image}
        alt=""
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
        fallbackLabel=""
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(112deg, rgba(3,21,47,0.98) 0%, rgba(3,21,47,0.86) 52%, rgba(3,21,47,0.4) 100%)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 blueprint opacity-25" aria-hidden="true" />
      <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-accent/50" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-accent/50" aria-hidden="true" />

      <div className="relative flex items-start justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-accent/35 bg-accent/10">
            <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
          </span>
          Professional / 01
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-accent/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>

      <div className="relative mt-8">
        <h3 className="font-display text-[26px] font-extrabold uppercase tracking-tight text-white">
          Professional
        </h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
          {section.subtitle}
        </p>

        <ul className="mt-4 space-y-1.5">
          {section.highlights.slice(0, 3).map((highlight) => (
            <li key={highlight.title} className="flex items-center gap-2 text-[11.5px] text-white/75">
              <span className="font-mono text-[10px] text-accent/80" aria-hidden="true">
                /
              </span>
              {highlight.title}
            </li>
          ))}
        </ul>

        <span className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-accent transition-all group-hover:gap-3">
          Open dossier
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

function AcademicCard({ section }: { section: PreviewSection }) {
  return (
    <Link
      to={PREVIEW_ROUTES.academic}
      className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[1.75rem] border border-violet/25 bg-[#0C0A24] p-5 transition duration-500 hover:-translate-y-1 hover:border-violet/55 hover:shadow-[0_30px_60px_-38px_rgba(164,107,255,0.7)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, #d9c9ff 0 1px, transparent 1px 26px)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet/25 blur-3xl" aria-hidden="true" />

      <div className="relative flex items-start justify-between">
        <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-violet">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-violet/40 bg-violet/10">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          Academic record / 02
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] text-white/25">EST. 2024</span>
      </div>

      <div className="relative mt-4">
        <h3 className="font-display text-[27px] font-bold tracking-tight text-white">Academic</h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/45">
          {section.subtitle}
        </p>
      </div>

      <div className="relative mt-4 min-h-[150px] flex-1 overflow-hidden rounded-xl border border-violet/25 bg-white/[0.04] p-1">
        <SmartImage
          src={section.image}
          alt=""
          className="absolute inset-0 h-full w-full rounded-lg"
          imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          fallbackLabel=""
        />
        <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-[#0C0A24]/85 via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[8px] uppercase tracking-[0.12em] text-white/70 backdrop-blur">
          Graduation · record
        </span>
      </div>

      <ul className="relative mt-4 space-y-2">
        {section.highlights.slice(0, 3).map((highlight, index) => (
          <li key={highlight.title} className="flex items-start gap-2 text-[11.5px] leading-5 text-white/75">
            <span className="mt-0.5 font-mono text-[9px] text-violet/80" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {highlight.title}
          </li>
        ))}
      </ul>

      <span className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3.5 py-1.5 text-[10.5px] font-semibold text-violet transition-all group-hover:gap-3">
        Enter academic record
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  )
}

function SocialCard({ section }: { section: PreviewSection }) {
  return (
    <Link
      to={PREVIEW_ROUTES.social}
      className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[2rem] border border-magenta/25 bg-[#1C0828] transition duration-500 hover:-translate-y-1 hover:border-magenta/55 hover:shadow-[0_30px_60px_-38px_rgba(240,107,196,0.7)]"
    >
      <div className="relative h-[150px] shrink-0 overflow-hidden sm:h-[162px]">
        <SmartImage
          src={section.image}
          alt=""
          className="absolute inset-0 h-full w-full"
          imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          fallbackLabel=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C0828] via-[#1C0828]/35 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-magenta/15 mix-blend-overlay" aria-hidden="true" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-white/85 backdrop-blur">
          <Users className="h-3 w-3" aria-hidden="true" />2 channels
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-magenta px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-white">
          personal
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-5 pt-3">
        <h3 className="font-display text-[27px] font-bold tracking-tight text-white">
          Social <span className="font-script text-[30px] font-normal text-magenta">space</span>
        </h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/45">
          {section.subtitle}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {section.highlights.slice(0, 3).map((highlight) => (
            <span
              key={highlight.title}
              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] text-white/75"
            >
              {highlight.title}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-magenta/15 px-3.5 py-1.5 text-[10.5px] font-semibold text-magenta ring-1 ring-magenta/30 transition-all group-hover:gap-3">
          Explore the social space
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

const CARD_RENDERERS: Record<PreviewSectionId, ComponentType<{ section: PreviewSection }>> = {
  professional: ProfessionalCard,
  academic: AcademicCard,
  social: SocialCard,
}

/**
 * Homepage cards. Each card is a real route link — the preview itself lives
 * on /professional, /academic and /social, not below the cards.
 */
export function PortfolioShowcase() {
  const { previews } = useSiteContent()

  const ordered = useMemo(
    () =>
      previews
        .filter((section) => section.visible)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [previews],
  )

  return (
    <section className="shell pt-8 sm:pt-10" aria-labelledby="explore-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">Explore the portfolio</p>
          <h2
            id="explore-heading"
            className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
          >
            Three spaces, one engineering practice
          </h2>
        </div>
        <p className="hidden max-w-sm text-[11px] leading-5 text-muted sm:block">
          Each space has its own page and its own material: the professional portfolio, the full
          academic record, and the personal social space.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ordered.map((section) => {
          const Card = CARD_RENDERERS[section.id]
          return <Card key={section.id} section={section} />
        })}
      </div>
    </section>
  )
}
