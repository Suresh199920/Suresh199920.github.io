import { ArrowUpRight, Globe, MonitorSmartphone, Wrench } from 'lucide-react'
import type { ProjectAccent, ProjectKind, ProjectStatus, WebProject } from '../../data/projects'
import { SmartImage } from '../common/SmartImage'
import { GitHubIcon } from '../common/BrandIcons'
import { buttonStyles } from '../common/Button'
import { ProjectPreview } from './ProjectPreview'

/** Map the legacy accent names onto the three warm print inks. */
const ACCENT_VAR: Record<ProjectAccent, string> = {
  cyan: 'var(--accent)',
  violet: 'var(--accent-2)',
  magenta: 'var(--accent-3)',
}

const KIND_ICON: Record<ProjectKind, typeof Globe> = {
  Website: Globe,
  'Web app': MonitorSmartphone,
  Tool: Wrench,
}

/** Bright ink dots that stay legible on the dark print-window overlay. */
const STATUS_DOT: Record<ProjectStatus, string> = {
  Live: '#a2b076',
  'Source available': '#e0ad58',
  'Local build': '#e98d72',
  'In development': '#c9bda8',
}

interface ProjectCardProps {
  project: WebProject
  index: number
  compact?: boolean
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const accentVar = ACCENT_VAR[project.accent]
  const accent = `rgb(${accentVar})`
  const KindIcon = KIND_ICON[project.kind]

  return (
    <article className="group glass card-lift relative flex h-full flex-col overflow-hidden rounded-[10px]">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px]"
        style={{ background: accent }}
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line/15 bg-[#1a1612]">
        {project.image ? (
          <SmartImage
            src={project.image}
            alt={`${project.name} preview`}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] [filter:saturate(0.9)_contrast(1.03)]"
            fallbackLabel={project.name}
          />
        ) : (
          <ProjectPreview project={project} accentVar={accentVar} />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1612]/85 via-[#1a1612]/5 to-transparent"
          aria-hidden="true"
        />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/20 bg-[#1a1612]/75 px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#f4efe6] backdrop-blur">
          <span
            className="h-1.5 w-1.5 rounded-full motion-safe:animate-pulse-soft"
            style={{ background: STATUS_DOT[project.status] }}
            aria-hidden="true"
          />
          {project.status}
        </span>

        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#f4efe6]/20 bg-[#1a1612]/60 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#f4efe6]/80 backdrop-blur">
          <KindIcon className="h-2.5 w-2.5" aria-hidden="true" />
          {project.kind}
        </span>

        <span className="absolute bottom-2.5 left-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#f4efe6]/55">
          {project.field} / {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
          {project.name}
        </h3>
        <p
          className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.13em]"
          style={{ color: accent }}
        >
          {project.tagline}
        </p>

        {!compact ? (
          <>
            <p className="mt-2.5 line-clamp-3 text-[11.5px] leading-[1.65] text-muted">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-line/25 bg-page/50 px-1.5 py-0.5 font-mono text-[9px] text-muted/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/50">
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
              className={buttonStyles('primary', 'sm')}
              aria-label={`Launch ${project.name} in a new tab`}
            >
              Launch site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles('primary', 'sm')}
              aria-label={`View the source of ${project.name} on GitHub`}
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              View source
            </a>
          ) : null}

          {project.url && project.repoUrl ? (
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
          <p className="mt-2 text-[10px] leading-4 text-muted/60">{project.note}</p>
        ) : null}
      </div>
    </article>
  )
}
