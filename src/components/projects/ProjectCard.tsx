import { ArrowUpRight, Globe, MonitorSmartphone, Wrench } from 'lucide-react'
import type { ProjectAccent, ProjectKind, ProjectStatus, WebProject } from '../../data/projects'
import { SmartImage } from '../common/SmartImage'
import { GitHubIcon } from '../common/BrandIcons'
import { ProjectPreview } from './ProjectPreview'

const ACCENT_HEX: Record<ProjectAccent, string> = {
  cyan: '#00B7FF',
  violet: '#A46BFF',
  magenta: '#F06BC4',
}

const KIND_ICON: Record<ProjectKind, typeof Globe> = {
  Website: Globe,
  'Web app': MonitorSmartphone,
  Tool: Wrench,
}

const STATUS_STYLES: Record<ProjectStatus, { dot: string; text: string; ring: string; bg: string }> = {
  Live: {
    dot: 'bg-emerald-400',
    text: 'text-emerald-200',
    ring: 'border-emerald-300/30',
    bg: 'bg-emerald-400/10',
  },
  'Source available': {
    dot: 'bg-amber-300',
    text: 'text-amber-100',
    ring: 'border-amber-300/30',
    bg: 'bg-amber-400/10',
  },
  'Local build': {
    dot: 'bg-sky-300',
    text: 'text-sky-100',
    ring: 'border-sky-300/30',
    bg: 'bg-sky-400/10',
  },
  'In development': {
    dot: 'bg-accent',
    text: 'text-accent',
    ring: 'border-accent/30',
    bg: 'bg-accent/10',
  },
}

interface ProjectCardProps {
  project: WebProject
  index: number
  compact?: boolean
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const accent = ACCENT_HEX[project.accent]
  const status = STATUS_STYLES[project.status]
  const KindIcon = KIND_ICON[project.kind]

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/20 bg-[#041730]/85 transition duration-500 hover:-translate-y-1 hover:border-line/40"
      style={{ boxShadow: `0 24px 48px -40px ${accent}66` }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line/15 bg-[#02101f]">
        {project.image ? (
          <SmartImage
            src={project.image}
            alt={`${project.name} preview`}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            fallbackLabel={project.name}
          />
        ) : (
          <ProjectPreview project={project} accent={accent} />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041730]/80 via-transparent to-[#041730]/10"
          aria-hidden="true"
        />

        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em] backdrop-blur ${status.ring} ${status.bg} ${status.text}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full motion-safe:animate-pulse-soft ${status.dot}`} aria-hidden="true" />
          {project.status}
        </span>

        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/70 backdrop-blur">
          <KindIcon className="h-2.5 w-2.5" aria-hidden="true" />
          {project.kind}
        </span>

        <span className="absolute bottom-2.5 left-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
          {project.field} / {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[16px] font-bold tracking-tight text-ink">{project.name}</h3>
        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.12em]" style={{ color: accent }}>
          {project.tagline}
        </p>

        {!compact ? (
          <>
            <p className="mt-2.5 line-clamp-3 text-[11.5px] leading-[1.65] text-muted">{project.description}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line/25 bg-page/40 px-1.5 py-0.5 font-mono text-[9px] text-muted/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/45">
              {project.stack}
            </p>
          </>
        ) : null}

        <div className="mt-auto flex items-center gap-3 pt-4">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-[#03152F] transition hover:gap-2.5"
              style={{ background: accent }}
              aria-label={`Launch ${project.name} in a new tab`}
            >
              Launch site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-line/30 bg-page/40 px-3 py-1.5 text-[11px] font-semibold text-muted/70">
              Not published
            </span>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted transition hover:text-ink"
              aria-label={`View the source of ${project.name} on GitHub`}
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          ) : null}
        </div>

        {!compact && project.note ? (
          <p className="mt-2 text-[10px] leading-4 text-muted/55">{project.note}</p>
        ) : null}
      </div>
    </article>
  )
}
