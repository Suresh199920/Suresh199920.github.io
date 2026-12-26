import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  MonitorSmartphone,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { Reveal, SectionHeading } from '../components/common/Reveal'
import { SmartImage } from '../components/common/SmartImage'
import { GitHubIcon } from '../components/common/BrandIcons'
import { ProjectCard } from '../components/projects/ProjectCard'
import { buttonStyles } from '../components/common/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  countForFilter,
  featuredProject,
  liveProjects,
  projectFilters,
  projectsForFilter,
  publicProjects,
  type ProjectFilter,
  type ProjectKind,
} from '../data/projects'

interface KindMeta {
  kind: ProjectKind
  filter: Exclude<ProjectFilter, 'All'>
  icon: LucideIcon
  blurb: string
  /** CSS variable holding the warm ink for this kind. */
  accent: string
}

const KIND_META: KindMeta[] = [
  {
    kind: 'Website',
    filter: 'Websites',
    icon: Globe,
    blurb: 'Published, public-facing sites you can open and read.',
    accent: '--accent',
  },
  {
    kind: 'Web app',
    filter: 'Web apps',
    icon: MonitorSmartphone,
    blurb: 'Interactive applications with sign-in, data or an admin studio.',
    accent: '--accent-2',
  },
  {
    kind: 'Tool',
    filter: 'Tools',
    icon: Wrench,
    blurb: 'Engineering and automation utilities with a written or visual output.',
    accent: '--accent-3',
  },
]

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  useDocumentMeta(
    'Projects & Launchpad',
    'Websites, web applications and engineering tools built by Eng. Sureshkumar — organised by kind and ready to launch.',
  )

  const visible = useMemo(() => projectsForFilter(filter), [filter])

  return (
    <div data-section="professional">
      <PageHeader
        eyebrow="Launchpad · projects"
        title={
          <>
            Websites, web apps and{' '}
            <span className="text-gradient">engineering tools</span>
          </>
        }
        subtitle="Three kinds of work: public websites, interactive web applications and engineering tools. Every link opens a real, live site or public repository."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        accent="cyan"
        variant="professional"
      >
        <span className="chip">
          <Rocket className="h-3 w-3 text-accent" aria-hidden="true" />
          {liveProjects.length} live sites
        </span>
        <span className="chip">
          <Layers className="h-3 w-3 text-violet" aria-hidden="true" />
          {publicProjects.length} projects
        </span>
        <span className="chip">
          <GitHubIcon className="h-3 w-3 text-magenta" aria-hidden="true" />
          Source linked where public
        </span>
      </PageHeader>

      {/* The taxonomy, stated explicitly — this is the fix for mixed categories. */}
      <section className="shell pt-8 sm:pt-10" aria-labelledby="kinds-heading">
        <h2 id="kinds-heading" className="sr-only">
          Project categories
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {KIND_META.filter((meta) => countForFilter(meta.filter) > 0).map((meta, index) => {
            const Icon = meta.icon
            const count = countForFilter(meta.filter)
            const active = filter === meta.filter
            return (
              <Reveal key={meta.kind} delay={index * 0.05} className="h-full">
                <button
                  type="button"
                  onClick={() => setFilter(meta.filter)}
                  aria-pressed={active}
                  className={`group relative flex h-full w-full items-start gap-3 overflow-hidden rounded-[10px] border p-4 text-left transition duration-300 hover:-translate-y-0.5 ${
                    active
                      ? 'glass border-ink/45 shadow-[5px_5px_0_rgb(var(--accent))]'
                      : 'border-line/20 bg-surface/55 hover:border-line/45'
                  }`}
                >
                  <span
                    className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full blur-2xl"
                    style={{ background: `rgb(var(${meta.accent}) / 0.14)` }}
                    aria-hidden="true"
                  />
                  <span
                    className="relative mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-[7px] border"
                    style={{
                      borderColor: `rgb(var(${meta.accent}) / 0.42)`,
                      background: `rgb(var(${meta.accent}) / 0.1)`,
                      color: `rgb(var(${meta.accent}))`,
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="relative min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="font-display text-[15px] font-semibold tracking-[-0.015em] text-ink">
                        {meta.kind}
                      </span>
                      <span
                        className="font-mono text-[10px] font-semibold"
                        style={{ color: `rgb(var(${meta.accent}))` }}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </span>
                    <span className="mt-1 block text-[11px] leading-5 text-muted">{meta.blurb}</span>
                    <span className="mt-2 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/55">
                      {active ? 'Filtering this kind' : 'Tap to filter'}
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </section>

      {featuredProject ? (
        <section className="shell pt-8 sm:pt-10" aria-labelledby="featured-heading">
          <article className="relative grid overflow-hidden rounded-[12px] bg-[#1a1612] text-[#f4efe6] shadow-[10px_10px_0_rgb(var(--accent))] lg:grid-cols-[1.12fr_0.88fr]">
            <div className="relative min-h-[240px] overflow-hidden border-b border-[#f4efe6]/10 lg:border-b-0 lg:border-r">
              {featuredProject.image ? (
                <SmartImage
                  src={featuredProject.image}
                  alt={`${featuredProject.name} preview`}
                  className="absolute inset-0 h-full w-full bg-[#221c17]"
                  imgClassName="h-full w-full object-cover object-top [filter:saturate(0.92)_contrast(1.02)]"
                  fallbackLabel={featuredProject.name}
                />
              ) : null}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1a1612] via-[#1a1612]/15 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(244,239,230,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.07) 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                }}
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#a2b076]/40 bg-[#14110e]/75 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c3d094] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a2b076] motion-safe:animate-pulse-soft" aria-hidden="true" />
                Live now
              </span>
              <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f4efe6]/55">
                Featured / {featuredProject.kind}
              </span>
            </div>

            <div className="relative flex flex-col justify-center p-6 sm:p-8">
              <span
                className="absolute inset-x-0 top-0 h-[3px] bg-[#e0ad58] lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[3px]"
                aria-hidden="true"
              />
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e98d72]">
                <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                Start here
              </p>
              <h2
                id="featured-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#f4efe6] sm:text-[36px]"
              >
                {featuredProject.name}
              </h2>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e0ad58]">
                {featuredProject.tagline}
              </p>
              <p className="mt-4 text-[12.5px] leading-6 text-[#f4efe6]/70">
                {featuredProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-[#f4efe6]/15 bg-[#f4efe6]/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#f4efe6]/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {featuredProject.url ? (
                  <a
                    href={featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles('primary', 'md', 'btn-paper')}
                  >
                    Launch the site
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {featuredProject.repoUrl ? (
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#f4efe6]/30 px-5 py-2.5 text-sm font-semibold text-[#f4efe6] transition hover:border-[#f4efe6]/60 hover:bg-[#f4efe6]/10"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    View source
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        </section>
      ) : null}

      <section className="shell pt-12 sm:pt-14" aria-labelledby="all-projects-heading">
        <SectionHeading
          eyebrow="Browse by kind"
          title={filter === 'All' ? 'All projects' : filter}
          subtitle="Pick a kind above or use the filters. Only launched sites and public repositories are listed — every button opens the real destination."
        />

        <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by kind">
          {projectFilters
            .filter((category) => category === 'All' || countForFilter(category) > 0)
            .map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition ${
                  active
                    ? 'border-accent/50 bg-accent/[0.12] text-accent'
                    : 'border-line/25 text-muted hover:border-line/50 hover:text-ink'
                }`}
              >
                {category}
                <span className="font-mono text-[9px] opacity-60">{countForFilter(category)}</span>
              </button>
            )
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={`${filter}-${project.id}`} delay={index * 0.04} className="h-full">
              <ProjectCard project={project} index={publicProjects.indexOf(project)} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="rounded-[10px] border border-line/25 bg-page/30 p-8 text-center">
            <p className="text-sm text-muted">No projects in this category yet.</p>
          </div>
        ) : null}
      </section>

      <section className="shell pt-12 pb-4 sm:pt-16" aria-label="Launchpad principles">
        <div className="grid gap-3 rounded-[12px] border border-line/20 bg-surface/45 p-5 sm:grid-cols-3 sm:p-6">
          {[
            {
              title: 'Kind, not topic',
              text: 'A website, a web application and a tool are different things. The filter follows what each project is, not where its content belongs.',
            },
            {
              title: 'Verified links only',
              text: 'Every button points at a real, deployed site or a public GitHub repository.',
            },
            {
              title: 'Source in the open',
              text: 'Public repositories are linked next to the project so the implementation can be inspected.',
            },
          ].map((item, index) => (
            <div key={item.title} className="rounded-[8px] border border-line/15 bg-page/40 p-4">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
                <span>0{index + 1}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-violet" aria-hidden="true" />
                {item.title}
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
