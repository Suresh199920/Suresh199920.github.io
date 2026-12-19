import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Rocket } from 'lucide-react'
import { liveProjects } from '../../data/projects'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'
import { StrandLines } from '../common/StrandLines'

/**
 * Homepage launchpad. Only live, verified sites appear here, and each tile
 * opens the real deployment in a new tab. The full list lives on /projects.
 *
 * Visual treatment: an ink-covered "launch board" mounted on the paper page,
 * with three cream project postcards pinned on top.
 */
export function LaunchpadPreview() {
  const featured = liveProjects.slice(0, 3)

  return (
    <section className="shell pt-16 sm:pt-20 lg:pt-24" aria-labelledby="launchpad-heading">
      <div className="flex flex-col gap-5 border-b-2 border-ink pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow mb-0">
              <Rocket className="h-3 w-3" aria-hidden="true" />
              Launchpad
            </p>
            <span className="hidden h-px w-8 bg-line/40 sm:block" aria-hidden="true" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted/60">
              02 / Live deployments
            </span>
          </div>
          <h2
            id="launchpad-heading"
            className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Websites &amp; apps <span className="serif-accent text-accent">you can use.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[13px] leading-6 text-muted">
            Live websites open in a new tab — the professional portfolio, the travel site and
            the wedding invitation. Web apps and engineering tools are lined up on the
            projects page.
          </p>
        </div>
        <Link
          to="/projects"
          className={buttonStyles('primary', 'md', 'shrink-0 self-start whitespace-nowrap lg:self-auto')}
        >
          Open all projects
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Ink launch board */}
      <div className="relative mt-8 overflow-hidden rounded-[12px] bg-[#1a1612] p-4 text-[#f4efe6] shadow-[10px_10px_0_rgba(var(--line)/0.22)] sm:p-7 lg:p-9">
        <span className="absolute inset-x-0 top-0 h-[3px] bg-[#c8452b]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(rgba(244,239,230,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#c8452b]/20 blur-3xl"
          aria-hidden="true"
        />
        <StrandLines
          subtle
          className="pointer-events-none absolute -right-10 top-1/4 hidden h-64 w-[64%] opacity-35 lg:block"
        />

        <div className="relative mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#f4efe6]/12 pb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f4efe6]/55">
          <span className="inline-flex items-center gap-2 text-[#f4efe6]/85">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a2b076]" aria-hidden="true" />
            Verified live index
          </span>
          <span className="hidden sm:inline">Updated 2026 · opens in a new tab</span>
          <span>
            {String(featured.length).padStart(2, '0')} / featured
          </span>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {featured.map((project, index) => (
            <a
              key={project.id}
              href={project.url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-[8px] border border-[#f4efe6]/15 bg-surface text-ink shadow-[5px_5px_0_rgba(200,69,43,0.85)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(200,69,43,0.95)]"
              aria-label={`Launch ${project.name} in a new tab`}
            >
              <span className="relative block aspect-[16/10] overflow-hidden border-b border-line/20 bg-[#f4efe6]">
                {project.image ? (
                  <SmartImage
                    src={project.image}
                    alt=""
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top [filter:saturate(0.88)_contrast(1.03)] transition-transform duration-700 group-hover:scale-105"
                    fallbackLabel={project.name}
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {project.name}
                  </span>
                )}
                <span
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,22,18,0.05)_0%,transparent_45%,rgba(26,22,18,0.55)_100%)]"
                  aria-hidden="true"
                />

                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/30 bg-[#1a1612]/75 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-[#f4efe6] backdrop-blur">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#a2b076] motion-safe:animate-pulse-soft"
                    aria-hidden="true"
                  />
                  Live
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/65 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#f4efe6]/80 backdrop-blur">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-full bg-[#f4efe6] text-[#1a1612] shadow-[2px_2px_0_#c8452b] transition duration-300 group-hover:bg-[#c8452b] group-hover:text-[#f4efe6]">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>

              <span className="block p-4">
                <span className="block font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {project.name}
                </span>
                <span className="mt-1.5 block font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/75">
                  {project.kind} · {project.field}
                </span>
                <span className="mt-3 flex items-center justify-between gap-2 border-t border-line/15 pt-2.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-accent">
                  Open deployment
                  <span className="font-serif text-[15px] normal-case italic tracking-normal text-muted/70">
                    {project.status}
                  </span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
