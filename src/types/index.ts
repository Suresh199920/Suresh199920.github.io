export type SocialIcon =
  | 'linkedin'
  | 'youtube'
  | 'github'
  | 'instagram'
  | 'facebook'
  | 'threads'
  | 'x'
  | 'tiktok'
  | 'telegram'
  | 'mail'
  | 'globe'
  | 'phone'

export interface Profile {
  name: string
  firstName: string
  honorific: string
  title: string
  tagline: string
  roleLine: string
  shortBio: string
  bio: string[]
  location: string
  email: string
  profileImage: string
  heroImage: string
  availability: string
  yearsExperience: string
  stats: Stat[]
  expertise: string[]
  languages: { name: string; level: string }[]
  memberships: string[]
  principles: { title: string; description: string; icon: string }[]
}

export interface Stat {
  value: string
  label: string
}

export interface NavItem {
  label: string
  to: string
  icon: 'home' | 'briefcase' | 'graduation' | 'users' | 'layers' | 'book' | 'mail'
  external?: boolean
  description?: string
}

export interface SocialLink {
  id: string
  label: string
  href: string | null
  icon: SocialIcon
  handle: string
  setupHint?: string
}

export interface Qualification {
  id: string
  qualification: string
  institution: string
  period: string
  description: string
  documentUrl: string | null
  documentLabel: string
  status?: string
}

export type ResearchStatus = 'In preparation' | 'Draft' | 'Under review' | 'Published'

export interface ResearchPaper {
  slug: string
  title: string
  shortDescription: string
  abstract: string
  objectives: string[]
  methodology: string[]
  findings: string[]
  keywords: string[]
  date: string
  displayDate: string
  status: ResearchStatus
  cover: string
  area: string
  pdfUrl: string | null
  externalUrl: string | null
  featured: boolean
}

export interface Publication {
  id: string
  title: string
  abstract: string
  authors: string[]
  date: string
  displayDate: string
  venue: string
  status: 'Published' | 'Under review' | 'Manuscript in preparation' | 'Proposal'
  pdfUrl: string | null
  externalUrl: string | null
}

export type DocumentCategory =
  | 'Degree Certificates'
  | 'Diplomas'
  | 'Transcripts'
  | 'Training Certificates'
  | 'Other Academic Documents'

export interface AcademicDocument {
  id: string
  title: string
  category: DocumentCategory
  issuedBy: string
  date: string
  description: string
  fileUrl: string | null
  externalUrl: string | null
  fileLabel: string
}

export interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  youtubeUrl: string | null
  views: string
  published: string
  category: string
  duration: string
  /** YouTube channel ID used to group uploads on the Social page. */
  channelId?: string
}

export type GalleryCategory =
  | 'Engineering & Buildings'
  | 'Solar & Energy'
  | 'Projects'
  | 'Nature & Landscapes'
  | 'Travel & Architecture'
  | 'Personal'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
  category: GalleryCategory
  location?: string
  span?: 'wide' | 'tall'
}

export interface ContentSection {
  heading?: string
  paragraphs?: string[]
  bullets?: string[]
  note?: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  displayDate: string
  category: string
  cover: string
  readingTime: string
  tags: string[]
  content: ContentSection[]
}

export type KnowledgeCategory =
  | 'MEP Engineering'
  | 'HVAC Systems'
  | 'Building Management Systems'
  | 'Building Automation'
  | 'Mechanical Engineering'
  | 'Fire Protection'
  | 'Electrical Systems'
  | 'Smart Buildings'
  | 'Engineering Software'
  | 'Technical Guides'

export type DiagramKind = 'bms-architecture' | 'chiller-plant' | 'bacnet-network'

export type KnowledgeLevel = 'Foundation' | 'Intermediate' | 'Advanced'

export interface KnowledgeArticle {
  slug: string
  title: string
  category: KnowledgeCategory
  excerpt: string
  cover: string
  date: string
  displayDate: string
  readingTime: string
  level: KnowledgeLevel
  tags: string[]
  diagram: DiagramKind | null
  content: ContentSection[]
  references: string[]
  related: string[]
}

export type SearchResultType =
  | 'Research'
  | 'Publication'
  | 'Document'
  | 'Article'
  | 'Knowledge'
  | 'Summary'

export interface SearchEntry {
  id: string
  type: SearchResultType
  title: string
  description: string
  path: string
  meta: string
  keywords: string
}

export interface ContactPayload {
  fullName: string
  email: string
  subject: string
  message: string
}

export interface ContentCollections {
  qualifications: Qualification[]
  research: ResearchPaper[]
  publications: Publication[]
  documents: AcademicDocument[]
  videos: Video[]
  gallery: GalleryImage[]
  blog: BlogPost[]
  knowledge: KnowledgeArticle[]
}

/* --------------------------------------------------------------------------
 * Homepage preview sections and site-level settings
 * ------------------------------------------------------------------------ */

export type PreviewSectionId = 'professional' | 'academic' | 'social'

export interface PreviewHighlight {
  title: string
  description: string
}

export interface PreviewLink {
  label: string
  url: string | null
}

export interface PreviewSection {
  id: PreviewSectionId
  name: string
  subtitle: string
  /** Heading shown at the top of the dedicated preview page. */
  pageTitle?: string
  /** Short subtitle under the preview page heading. */
  pageSubtitle?: string
  url: string | null
  introduction: string
  highlights: PreviewHighlight[]
  links: PreviewLink[]
  image: string
  visible: boolean
  sortOrder?: number
}

export interface SiteSettings {
  siteTitle: string
  heroHeading: string
  heroDescription: string
  footerNote: string
  profileImage: string
  heroImage: string
}

export type SocialPlatform =
  | 'youtube'
  | 'linkedin'
  | 'github'
  | 'instagram'
  | 'facebook'
  | 'threads'
  | 'x'
  | 'tiktok'
  | 'telegram'

export interface SocialProfileLink {
  id: string
  platform: SocialPlatform
  label: string
  url: string | null
  enabled: boolean
  handle: string
  sortOrder?: number
}
