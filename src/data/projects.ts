/**
 * PROJECT TAXONOMY
 * ---------------------------------------------------------------
 * Two different questions, deliberately kept apart:
 *
 *   kind  — WHAT it is: a website, a web application, or a tool.
 *   field — WHICH area it belongs to: engineering, travel, career, ...
 *
 * The old list mixed both into one filter ("Engineering", "Travel",
 * "Web app"), which is why websites and applications looked jumbled.
 *
 * Only real, verified destinations are linked. Anything without a
 * public URL stays `null` and is labelled honestly instead.
 */

export type ProjectKind = 'Website' | 'Web app' | 'Tool'
export type ProjectField =
  | 'Engineering'
  | 'Travel'
  | 'Personal'
  | 'Career'
  | 'Sports'
  | 'Automation'
  | 'Publishing'

export type ProjectStatus = 'Live' | 'Source available' | 'Local build' | 'In development'
export type ProjectAccent = 'cyan' | 'violet' | 'magenta'

export interface WebProject {
  id: string
  name: string
  tagline: string
  description: string
  /** Public, launchable URL. Never invented — `null` means it is not published. */
  url: string | null
  repoUrl: string | null
  /** A real screenshot. When absent, a designed animated preview is rendered. */
  image: string | null
  kind: ProjectKind
  field: ProjectField
  status: ProjectStatus
  /** Short stack line, shown as the small mono label under the title. */
  stack: string
  tags: string[]
  accent: ProjectAccent
  featured?: boolean
  note?: string
}

export const projects: WebProject[] = [
  /* ---------------------------------------------------------------- Websites */
  {
    id: 'professional-portfolio',
    name: 'Professional Portfolio',
    tagline: 'MEP, BMS and critical-facilities record',
    description:
      'The original engineering portfolio: experience, education, certifications, projects and contact — a fast, self-contained site built around the building-services record.',
    url: 'https://suresh199920.github.io/portfolio-site/',
    repoUrl: 'https://github.com/Suresh199920/portfolio-site',
    image: '/assets/projects/portfolio-site.jpg',
    kind: 'Website',
    field: 'Engineering',
    status: 'Live',
    stack: 'HTML · CSS · JavaScript',
    tags: ['MEP', 'BMS', 'Portfolio'],
    accent: 'cyan',
    featured: true,
  },
  {
    id: 'globetrekker-website',
    name: 'GlobeTrekkerAdventures',
    tagline: 'Travel stories, films and photography',
    description:
      'The travel website behind the GlobeTrekkerAdventures channel: destinations, galleries, videos and field notes from Sri Lanka and beyond.',
    url: 'https://suresh199920.github.io/GlobeTrekkerAdventures/',
    repoUrl: 'https://github.com/Suresh199920/GlobeTrekkerAdventures',
    image: '/assets/projects/globetrekker-site.jpg',
    kind: 'Website',
    field: 'Travel',
    status: 'Live',
    stack: 'HTML · CSS · JavaScript',
    tags: ['Travel', 'Photography', 'YouTube'],
    accent: 'magenta',
  },
  {
    id: 'wedding-invitation',
    name: 'Wedding Invitation',
    tagline: 'An interactive invitation experience',
    description:
      'A sealed envelope that opens into a full wedding invitation — a small, reusable template for a personal celebration.',
    url: 'https://suresh199920.github.io/wedding-invitation/',
    repoUrl: 'https://github.com/Suresh199920/wedding-invitation',
    image: '/assets/projects/wedding-invitation.jpg',
    kind: 'Website',
    field: 'Personal',
    status: 'Live',
    stack: 'HTML · CSS · JavaScript',
    tags: ['Event', 'Template', 'Interaction'],
    accent: 'violet',
    note: 'Demo content — the names on the page are placeholders.',
  },
  {
    id: 'this-portfolio',
    name: 'This Portfolio',
    tagline: 'Three separated spaces, one content studio',
    description:
      'The site you are reading: a professional dossier, an academic record and a social space, plus a searchable knowledge hub, a filterable gallery and a Supabase-backed admin studio.',
    url: 'https://suresh199920.github.io/',
    repoUrl: 'https://github.com/Suresh199920/Suresh199920.github.io',
    image: '/assets/projects/this-portfolio.jpg',
    kind: 'Website',
    field: 'Personal',
    status: 'Live',
    stack: 'React · Vite · Tailwind · Supabase',
    tags: ['React', 'Vite', 'Supabase'],
    accent: 'cyan',
    note: 'Live portfolio with a searchable Knowledge Hub, library and content studio.',
  },

  /* -------------------------------------------------------------- Web apps */
  {
    id: 'blog-website',
    name: 'Blog Website',
    tagline: 'Publishing platform with a full admin studio',
    description:
      'A blog, photo gallery and video library built on Next.js App Router and Supabase. A role-restricted admin studio covers posts, uploads, albums, YouTube links, messages and site settings.',
    url: null,
    repoUrl: 'https://github.com/Suresh199920/Blog-website',
    image: '/assets/projects/blog-website.jpg',
    kind: 'Web app',
    field: 'Publishing',
    status: 'Source available',
    stack: 'Next.js · Supabase · TypeScript',
    tags: ['Auth', 'Admin', 'Storage', 'Markdown'],
    accent: 'violet',
    note: 'Source is public on GitHub; the hosted build is the next step.',
  },
  {
    id: 'hub',
    name: 'Hub',
    tagline: 'Passkey-protected launcher for apps and drives',
    description:
      'A local launcher that brings your own websites, web tools, Google Drive and MEGA accounts into one passkey-protected home, with health checks, activity logs and an encrypted backup file.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Web app',
    field: 'Personal',
    status: 'Local build',
    stack: 'Next.js · WebAuthn · SQLite',
    tags: ['Passkeys', 'PWA', 'Drive', 'Privacy'],
    accent: 'violet',
    note: 'Runs entirely on the local machine — no cloud account, no telemetry.',
  },
  {
    id: 'resume-intelligence',
    name: 'Resume Intelligence',
    tagline: 'Evidence-backed resume and career workspace',
    description:
      'A self-hosted career platform: a master professional record, document extraction, job analysis, evidence matching, eleven resume templates, ATS readiness scoring and PDF/DOCX export.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Web app',
    field: 'Career',
    status: 'Local build',
    stack: 'React · Express · SQLite',
    tags: ['Auth', 'TOTP', 'ATS', 'PDF / DOCX'],
    accent: 'cyan',
    note: 'Two-factor accounts, local SQLite data and no monthly integration cap.',
  },
  {
    id: 'sports-club',
    name: 'Sports Club',
    tagline: 'Multilingual club site with an admin dashboard',
    description:
      'A complete club website — teams, players, matches, competitions, news, gallery, membership, sponsors and contact — with a Supabase-backed admin dashboard for day-to-day updates.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Web app',
    field: 'Sports',
    status: 'Local build',
    stack: 'Next.js · Supabase · next-intl',
    tags: ['i18n', 'CMS', 'Admin', 'Fixtures'],
    accent: 'magenta',
    note: 'Built as a reusable club template; content is managed from the dashboard.',
  },
  {
    id: 'ai-voice-assistant',
    name: 'AI Voice Assistant',
    tagline: 'A browser voice console for the local machine',
    description:
      'A FastAPI web app with a browser voice interface: greetings, system information, opening apps, launching websites and everyday commands, with spoken replies.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Web app',
    field: 'Automation',
    status: 'Local build',
    stack: 'Python · FastAPI · Web Speech',
    tags: ['Voice', 'FastAPI', 'Automation'],
    accent: 'violet',
    note: 'Runs locally in the browser and drives the host machine.',
  },

  /* ---------------------------------------------------------------- Tools */
  {
    id: 'mep-engineer-pro',
    name: 'MEP Engineer Pro',
    tagline: 'HVAC, electrical, plumbing and fire calculations',
    description:
      'A Python engineering engine for building services: psychrometrics, loads, ducts, cables, fault levels, fixture units, sprinklers and transient simulation, with Excel and PDF report export.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Tool',
    field: 'Engineering',
    status: 'Local build',
    stack: 'Python · Streamlit · FastAPI',
    tags: ['HVAC', 'Electrical', 'Plumbing', 'Fire'],
    accent: 'cyan',
    note: 'Formulas trace back to ASHRAE, NEC/NFPA, IPC/UPC, IEC and IS standards.',
  },
  {
    id: 'auto-job-applier',
    name: 'Auto Job Applier',
    tagline: 'Profile-driven application automation',
    description:
      'A Python automation toolkit that keeps reusable profiles, resumes and cover-letter templates, then drives configured job sites through a repeatable application workflow.',
    url: null,
    repoUrl: null,
    image: null,
    kind: 'Tool',
    field: 'Automation',
    status: 'Local build',
    stack: 'Python · Automation',
    tags: ['Automation', 'Profiles', 'Templates'],
    accent: 'violet',
    note: 'Source and site configuration are kept locally.',
  },
]

/* ------------------------------------------------------------------ Filter */

export const projectFilters = ['All', 'Websites', 'Web apps', 'Tools'] as const
export type ProjectFilter = (typeof projectFilters)[number]

const KIND_BY_FILTER: Record<Exclude<ProjectFilter, 'All'>, ProjectKind> = {
  Websites: 'Website',
  'Web apps': 'Web app',
  Tools: 'Tool',
}

export function isProjectFilter(value: string): value is ProjectFilter {
  return (projectFilters as readonly string[]).includes(value)
}

/** Projects the public can actually open or inspect. Local-only prototypes stay internal. */
export const publicProjects = projects.filter((project) => Boolean(project.url || project.repoUrl))

export function projectsForFilter(filter: ProjectFilter): WebProject[] {
  if (filter === 'All') return publicProjects
  const kind = KIND_BY_FILTER[filter]
  return publicProjects.filter((project) => project.kind === kind)
}

export const countForFilter = (filter: ProjectFilter) => projectsForFilter(filter).length

export const liveProjects = publicProjects.filter((project) => project.status === 'Live')
export const featuredProject =
  publicProjects.find((project) => project.featured) ?? publicProjects[0]
