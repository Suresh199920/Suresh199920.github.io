import { Link } from 'react-router-dom'
import {
  ArrowDownToLine,
  BookMarked,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  ScrollText,
  Sparkles,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { SectionHeading } from '../components/common/Reveal'
import { GlassCard } from '../components/common/GlassCard'
import { EducationTimeline } from '../components/academic/EducationTimeline'
import { ResearchLibrary } from '../components/academic/ResearchLibrary'
import { PublicationsList } from '../components/academic/PublicationsList'
import { DocumentLibrary } from '../components/academic/DocumentLibrary'
import { useContent } from '../context/ContentProvider'
import { useActiveSection } from '../hooks/useActiveSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { CV_URL, SETUP_HINTS, CONTACT_EMAIL } from '../data/config'
import { isConfiguredUrl } from '../lib/utils'
import { useToast } from '../context/ToastProvider'
import { buttonStyles } from '../components/common/Button'
import { profile } from '../data/profile'
import { researchAreas } from '../data/research'

const academicSections = [
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'research', label: 'Thesis & Research', icon: FlaskConical },
  { id: 'publications', label: 'Publications', icon: ScrollText },
  { id: 'documents', label: 'Academic Documents', icon: FolderOpen },
]

export function Academic() {
  const { content } = useContent()
  const { toast } = useToast()
  const active = useActiveSection(academicSections.map((section) => section.id))
  useDocumentMeta(
    'Academic Portfolio',
    'Education, research, publications and academic documents by Eng. Sureshkumar.',
  )

  const handleCv = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isConfiguredUrl(CV_URL)) return
    event.preventDefault()
    toast(SETUP_HINTS.cv, { title: 'CV not configured', tone: 'warning' })
  }

  return (
    <div data-section="academic">
      <PageHeader
        eyebrow="Academic Portfolio"
        title={
          <>
            Research, learning and{' '}
            <span className="text-gradient">academic record</span>
          </>
        }
        subtitle="Education, research, publications and academic achievements — presented with the same discipline as the engineering work, and with draft material clearly labelled."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Academic' }]}
        accent="violet"
        variant="academic"
      >
        <span className="chip">
          <GraduationCap className="h-3 w-3 text-violet" aria-hidden="true" />
          {content.qualifications.length} qualifications
        </span>
        <span className="chip">
          <FlaskConical className="h-3 w-3 text-accent" aria-hidden="true" />
          {content.research.length} research entries
        </span>
        <span className="chip">
          <FolderOpen className="h-3 w-3 text-magenta" aria-hidden="true" />
          {content.documents.length} documents
        </span>
      </PageHeader>

      <div className="sticky top-[75px] z-40 border-b border-line/20 bg-page/80 backdrop-blur-xl">
        <div className="shell no-scrollbar flex items-center gap-1 overflow-x-auto py-2.5">
          {academicSections.map((section) => {
            const Icon = section.icon
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-2.5 py-2.5 text-[11px] font-medium transition ${
                  active === section.id
                    ? 'border-violet text-violet'
                    : 'border-transparent text-muted hover:border-line/40 hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {section.label}
              </a>
            )
          })}
          <a
            href={CV_URL ?? '#'}
            download={isConfiguredUrl(CV_URL) ? true : undefined}
            onClick={handleCv}
            className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full border border-line/30 px-3 py-1.5 text-[10px] font-semibold text-muted transition hover:border-accent/50 hover:text-ink sm:inline-flex"
          >
            <ArrowDownToLine className="h-3 w-3" aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>

      <div className="shell space-y-16 py-12 sm:space-y-20 sm:py-16">
        {/* Education */}
        <section id="education" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Academic background"
            title="Education"
            subtitle="A chronological record of formal study and professional qualifications. Dates and institutions are reproduced from verified records."
          />

          <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
            <EducationTimeline qualifications={content.qualifications} />

            <div className="space-y-4">
              <GlassCard className="p-5" glow="violet">
                <p className="eyebrow mb-2 text-violet">Current focus</p>
                <h3 className="font-display text-base font-semibold text-ink">
                  B.Tech (Hons) — Mechanical Engineering
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Lincoln University College · Dec 2025 — Present
                </p>
                <p className="mt-3 text-[12px] leading-6 text-muted">
                  Studying alongside full-time building services work, with an emphasis on
                  system design, thermodynamics and analytical methods that support
                  research into HVAC and building automation.
                </p>

                <div className="mt-4 border-t border-line/15 pt-3">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted/60">
                    Research interests
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {researchAreas.map((area) => (
                      <span key={area} className="chip">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-5">
                <div className="flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-ink">
                    Professional memberships
                  </h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {profile.memberships.map((membership) => (
                    <li key={membership} className="flex gap-2 text-[11px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      {membership}
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <div className="rounded-[10px] border border-line/25 bg-surface/40 p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                  Working notes, shared openly
                </p>
                <p className="mt-1.5 text-[10px] leading-5 text-muted">
                  Draft research is published with an explicit status label. If you would
                  like to discuss a topic or request a document, get in touch.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to="/contact" className={buttonStyles('ghost', 'sm')}>
                    Contact
                  </Link>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center text-[10px] font-medium text-accent hover:underline"
                  >
                    Email directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Research */}
        <section id="research" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Research library"
            title="Thesis & Research"
            subtitle="Working research on smart HVAC, IoT-enabled BMS and building operations. Each entry has its own reading page with abstract, objectives, methodology and status."
            action={
              <span className="chip">
                <FlaskConical className="h-3 w-3 text-accent" aria-hidden="true" />
                {content.research.length} entries
              </span>
            }
          />
          <ResearchLibrary papers={content.research} />
        </section>

        {/* Publications */}
        <section id="publications" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Scholarly output"
            title="Publications"
            subtitle="A transparent record of manuscripts and proposals. Publication venues and identifiers will be added when they exist."
          />
          <PublicationsList publications={content.publications} />
        </section>

        {/* Documents */}
        <section id="documents" className="scroll-mt-[140px]">
          <SectionHeading
            eyebrow="Document library"
            title="Academic Documents"
            subtitle="Certificates, diplomas and transcripts organised by category. Preview or download where a file has been published."
          />
          <DocumentLibrary documents={content.documents} />
        </section>
      </div>
    </div>
  )
}
