import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Rocket } from 'lucide-react'
import { liveProjects } from '../../data/projects'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'

/**
 * Homepage launchpad. Only live, verified sites appear here, and each tile
 * opens the real deployment in a new tab. The full list lives on /projects.
 */
export function LaunchpadPreview() {
  const featured = liveProjects.slice(0, 3)

  return (
    <section className="shell pt-10 sm:pt-12" aria-labelledby="launchpad-heading">
      <div className="relative overflow-hidden rounded-[2rem] border border-line/20 bg-[#041730]/70 p-5 sm:p-7">
        <div className="pointer-events-none absolute inset-0 blueprint opacity-25" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow mb-2">
              <Rocket className="h-3 w-3" aria-hidden="true" />
              Launchpad
            </p>
            <h2
              id="launchpad-heading"
              className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              Websites &amp; apps you can use
            </h2>
            <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
              Live websites, open in a new tab — the professional portfolio, the travel site and
              the wedding invitation. Web apps and engineering tools are lined up on the projects page.
            </p>
          </div>
          <Link to="/projects" className={buttonStyles('primary', 'sm')}>
            Open all projects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mt-5 grid gap-3 sm:grid-cols-3">
          {featured.map((project) => (
            <a
              key={project.id}
              href={project.url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-line/20 bg-page/40 transition hover:-translate-y-0.5 hover:border-accent/45"
              aria-label={`Launch ${project.name} in a new tab`}
            >
              <span className="relative block aspect-[16/9] overflow-hidden">
                {project.image ? (
                  <SmartImage
                    src={project.image}
                    alt=""
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    fallbackLabel={project.name}
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center bg-[#02101f] font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    {project.name}
                  </span>
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-[#041730]/80 via-transparent to-transparent" />
                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-emerald-200 backdrop-blur">
                  <span className="h-1 w-1 rounded-full bg-emerald-400" aria-hidden="true" />
                  Live
                </span>
              </span>
              <span className="flex items-center justify-between gap-2 p-3">
                <span className="min-w-0">
                  <span className="block truncate font-display text-[13px] font-semibold text-ink">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[9.5px] uppercase tracking-[0.1em] text-muted/65">
                    {project.kind} · {project.field}
                  </span>
                </span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line/30 text-muted transition group-hover:border-accent/50 group-hover:text-accent">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
