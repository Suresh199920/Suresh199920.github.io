import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Briefcase } from 'lucide-react'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'

/**
 * Homepage card for the professional side. It deliberately uses professional
 * imagery and never pulls YouTube thumbnails from the Social page.
 */
export function ProfessionalPreview() {
  return (
    <GlassCard className="flex h-full flex-col p-5 sm:p-7" glow="cyan">
      <span
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[124px] font-semibold leading-none text-line/[0.08]"
        aria-hidden="true"
      >
        01
      </span>

      <div className="relative flex items-center justify-between gap-3 border-b border-line/20 pb-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[6px] bg-ink text-page shadow-[3px_3px_0_rgb(var(--accent))]">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-[19px] font-semibold leading-none tracking-[-0.02em] text-ink">
              Professional Portfolio
            </h2>
            <p className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted/70">
              Strand 01 · Career &amp; engineering
            </p>
          </div>
        </div>
        <span className="hidden rounded-full border border-line/25 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/70 sm:inline-block">
          Fig. 01
        </span>
      </div>

      <div className="relative mt-5 flex flex-1 flex-col">
        <Link
          to="/professional"
          className="group relative block w-full overflow-hidden rounded-[6px] border border-line/30 text-left shadow-[6px_6px_0_rgba(var(--line)/0.82)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(var(--line)/0.82)]"
          aria-label="Open the professional portfolio"
        >
          <SmartImage
            src="/assets/videos/bms-dashboard.jpg"
            alt="Building management system dashboard and plant controls"
            className="aspect-[16/10] w-full"
            imgClassName="transition-transform duration-700 group-hover:scale-[1.04] [filter:saturate(0.9)_contrast(1.03)]"
            fallbackLabel="BMS dashboard"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,22,18,0.08)_0%,transparent_40%,rgba(26,22,18,0.78)_100%)]"
            aria-hidden="true"
          />
          <span className="absolute left-3 top-3 rounded-full border border-[#f4efe6]/30 bg-[#1a1612]/65 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-[#f4efe6] backdrop-blur">
            BMS · HVAC · Building services
          </span>
          <span className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-[#f4efe6] text-[#1a1612] shadow-[3px_3px_0_#c8452b] transition duration-300 group-hover:scale-105 group-hover:bg-[#c8452b] group-hover:text-[#f4efe6]">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="absolute bottom-4 left-3 max-w-[60%] font-serif text-[20px] italic leading-none text-[#f4efe6]/90">
            live plant, real controls
          </span>
        </Link>

        <div className="mt-5 min-w-0 flex-1">
          <h3 className="font-display text-[21px] font-semibold leading-tight tracking-[-0.02em] text-ink">
            Controls, commissioning and energy work
          </h3>
          <p className="mt-2 max-w-md text-[12.5px] leading-6 text-muted">
            The professional record — live facilities, BMS operations, HVAC optimisation and
            building services delivery across healthcare and high-rise projects.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/65">
            <span>Riyadh, Saudi Arabia</span>
            <span className="h-0.5 w-0.5 rounded-full bg-muted/50" />
            <span>GitHub Pages</span>
            <span className="h-0.5 w-0.5 rounded-full bg-muted/50" />
            <span>Live preview</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/professional"
            className={buttonStyles('primary', 'sm', 'group')}
          >
            Explore the professional portfolio
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <span className="font-serif text-[17px] italic text-muted/65">
            one compact live frame
          </span>
        </div>
      </div>
    </GlassCard>
  )
}
