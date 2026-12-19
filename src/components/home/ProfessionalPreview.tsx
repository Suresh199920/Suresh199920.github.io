import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase } from 'lucide-react'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'

/**
 * Homepage card for the professional side. It deliberately uses professional
 * imagery and never pulls YouTube thumbnails from the Social page.
 */
export function ProfessionalPreview() {
  return (
    <GlassCard className="flex h-full flex-col p-5" glow="cyan">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
            Professional Portfolio
          </h2>
        </div>
        <Link
          to="/professional"
          className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent transition hover:underline"
        >
          Open
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <Link
          to="/professional"
          className="group relative block w-full overflow-hidden rounded-xl border border-line/20 text-left"
          aria-label="Open the professional portfolio"
        >
          <SmartImage
            src="/assets/videos/bms-dashboard.jpg"
            alt="Building management system dashboard and plant controls"
            className="aspect-video w-full"
            imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
            fallbackLabel="BMS dashboard"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152F]/80 via-transparent to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-[#03152F]/60 text-white shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 group-hover:border-accent/70 group-hover:bg-accent">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-[#03152F]/65 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/80 backdrop-blur">
            BMS · HVAC · Building services
          </span>
        </Link>

        <div className="mt-3 min-w-0 flex-1">
          <h3 className="font-display text-[13px] font-semibold leading-5 text-ink">
            Controls, commissioning and energy work
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] leading-[1.55] text-muted">
            The professional record — live facilities, BMS operations, HVAC optimisation and
            building services delivery.
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-muted/70">
            <span>Riyadh, Saudi Arabia</span>
            <span className="h-0.5 w-0.5 rounded-full bg-muted/50" />
            <span>GitHub Pages</span>
          </p>
        </div>

        <Link to="/professional" className={buttonStyles('ghost', 'sm', 'mt-3 w-full justify-center')}>
          Explore the professional portfolio
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </GlassCard>
  )
}
