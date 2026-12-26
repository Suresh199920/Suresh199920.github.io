import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Copy,
  FileText,
  FlaskConical,
  Lightbulb,
  Link2,
  Target,
  Tags,
  UserRound,
  Workflow,
} from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { PdfViewer } from '../components/common/PdfViewer'
import { EmptyState } from '../components/common/EmptyState'
import { buttonStyles } from '../components/common/Button'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useToast } from '../context/ToastProvider'
import { profile } from '../data/profile'
import { isConfiguredUrl } from '../lib/utils'

const statusStyle: Record<string, string> = {
  Published: 'border-violet/40 bg-violet/10 text-violet',
  'Under review': 'border-accent/35 bg-accent/10 text-accent',
  'In preparation': 'border-magenta/40 bg-magenta/10 text-magenta',
  Draft: 'border-line/35 bg-line/10 text-muted',
}

export function ResearchDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { content } = useContent()
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const paper = content.research.find((item) => item.slug === slug)
  useDocumentMeta(
    paper
      ? {
          title: paper.title,
          description: paper.shortDescription,
          path: `/academic/research/${paper.slug}`,
          image: paper.cover,
          type: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'ScholarlyArticle',
            headline: paper.title,
            description: paper.shortDescription,
            image: `${window.location.origin}${paper.cover}`,
            datePublished: paper.date,
            inLanguage: 'en',
            keywords: paper.keywords.join(', '),
            author: { '@type': 'Person', name: profile.name, url: `${window.location.origin}/` },
            mainEntityOfPage: `${window.location.origin}/academic/research/${paper.slug}`,
          },
        }
      : {
          title: 'Research not found',
          description: 'This research entry may have been moved or renamed.',
          noindex: true,
        },
  )

  const index = paper ? content.research.findIndex((item) => item.slug === paper.slug) : -1
  const previous = index > 0 ? content.research[index - 1] : null
  const next =
    index >= 0 && index < content.research.length - 1
      ? content.research[index + 1]
      : null
  const related = paper
    ? content.research.filter((item) => item.slug !== paper.slug).slice(0, 2)
    : []

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      toast('Research link copied to the clipboard.', { tone: 'success' })
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      toast('The link could not be copied. Copy it from the address bar instead.', {
        tone: 'warning',
      })
    }
  }

  if (!paper) {
    return (
      <div className="shell py-20">
        <EmptyState
          icon={FlaskConical}
          title="Research entry not found"
          description="This research record may have been moved or renamed. Browse the research library for the current entries."
          action={
            <Link to="/academic#research" className={buttonStyles('primary', 'md')}>
              Back to research
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div data-section="academic">
      <PageHeader
        eyebrow={`Research · ${paper.area}`}
        title={paper.title}
        subtitle={paper.shortDescription}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Academic', to: '/academic' },
          { label: 'Research' },
        ]}
        accent="violet"
        variant="academic"
      >
        <span
          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${statusStyle[paper.status]}`}
        >
          {paper.status}
        </span>
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-accent" aria-hidden="true" />
          {paper.displayDate}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="relative overflow-hidden rounded-[12px] border border-line/25 bg-[#1a1612]">
          <SmartImage
            src={paper.cover}
            alt=""
            eager
            className="aspect-[21/8] w-full"
            fallbackLabel="Research cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/85 via-[#1a1612]/10 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#f4efe6]/85 backdrop-blur">
            {paper.area}
          </span>
        </div>

        {paper.status !== 'Published' ? (
          <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-magenta/35 bg-magenta/10 px-4 py-3">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden="true" />
            <p className="text-[11px] leading-5 text-muted">
              <strong className="font-semibold text-ink">Working research.</strong>{' '}
              This entry is labelled “{paper.status}”. Findings below are preliminary or
              draft material, not a completed peer-reviewed result.
            </p>
          </div>
        ) : null}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <section className="article-body">
              <h2 className="mt-0 flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" aria-hidden="true" />
                Abstract
              </h2>
              <p>{paper.abstract}</p>
            </section>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                <Target className="h-5 w-5 text-accent" aria-hidden="true" />
                Research objectives
              </h2>
              <ul className="mt-3 space-y-2.5">
                {paper.objectives.map((objective, objectiveIndex) => (
                  <li key={objective} className="flex gap-3 text-[13px] leading-6 text-muted">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 font-display text-[9px] font-semibold text-accent">
                      {objectiveIndex + 1}
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                <Workflow className="h-5 w-5 text-violet" aria-hidden="true" />
                Methodology
              </h2>
              <ul className="mt-3 space-y-2">
                {paper.methodology.map((step) => (
                  <li key={step} className="flex gap-2.5 text-[13px] leading-6 text-muted">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                    {step}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                <FlaskConical className="h-5 w-5 text-accent" aria-hidden="true" />
                Findings &amp; observations
              </h2>
              <div className="mt-3 space-y-2.5">
                {paper.findings.map((finding) => (
                  <div
                    key={finding}
                    className="rounded-[8px] border border-line/20 bg-surface/40 px-4 py-3 text-[12px] leading-6 text-muted"
                  >
                    {finding}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-bold text-ink">
                <FileText className="h-5 w-5 text-magenta" aria-hidden="true" />
                Research document
              </h2>
              <PdfViewer
                url={paper.pdfUrl}
                title={paper.title}
                unavailableNote="The full research paper is still being prepared, so no PDF is attached yet. This page will be updated with a preview and download link when the document is ready."
              />
              {isConfiguredUrl(paper.externalUrl) ? (
                <a
                  href={paper.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent hover:underline"
                >
                  Open the external research record
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </section>

            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                <Tags className="h-4 w-4 text-accent" aria-hidden="true" />
                Keywords
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {paper.keywords.map((keyword) => (
                  <span key={keyword} className="chip">
                    {keyword}
                  </span>
                ))}
              </div>
            </section>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-line/25 bg-surface/40 px-5 py-4">
              <div>
                <p className="text-[12px] font-semibold text-ink">
                  Interested in this research?
                </p>
                <p className="mt-0.5 text-[10px] text-muted">
                  Questions, collaboration or a request for the full document are welcome.
                </p>
              </div>
              <Link to="/contact" className={buttonStyles('primary', 'sm')}>
                Start a conversation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 border-t border-line/20 pt-6 sm:grid-cols-2">
              {previous ? (
                <Link
                  to={`/academic/research/${previous.slug}`}
                  className="group glass rounded-[10px] p-4 transition hover:border-accent/40"
                >
                  <p className="flex items-center gap-1 text-[9px] uppercase tracking-[0.14em] text-muted/60">
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                    Previous research
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] font-semibold leading-5 text-ink group-hover:text-accent">
                    {previous.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  to={`/academic/research/${next.slug}`}
                  className="group glass rounded-[10px] p-4 text-right transition hover:border-accent/40"
                >
                  <p className="flex items-center justify-end gap-1 text-[9px] uppercase tracking-[0.14em] text-muted/60">
                    Next research
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] font-semibold leading-5 text-ink group-hover:text-accent">
                    {next.title}
                  </p>
                </Link>
              ) : null}
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-[100px] lg:h-fit">
            <GlassCard className="p-4" glow="violet">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted/65">
                Research record
              </p>
              <dl className="mt-3 space-y-2.5 text-[11px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted/60">Status</dt>
                  <dd className="text-right font-medium text-ink">{paper.status}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted/60">Published</dt>
                  <dd className="text-right font-medium text-ink">{paper.displayDate}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted/60">Area</dt>
                  <dd className="text-right font-medium text-ink">{paper.area}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted/60">Document</dt>
                  <dd className="text-right font-medium text-ink">
                    {isConfiguredUrl(paper.pdfUrl) ? 'PDF available' : 'Pending'}
                  </dd>
                </div>
              </dl>

              <div className="mt-3 flex gap-2 border-t border-line/15 pt-3">
                <button type="button" onClick={copyLink} className={buttonStyles('ghost', 'sm')}>
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Share'}
                </button>
                <Link to="/academic" className={buttonStyles('ghost', 'sm')}>
                  Library
                </Link>
              </div>
            </GlassCard>

            <GlassCard className="p-4">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                <UserRound className="h-3 w-3" aria-hidden="true" />
                Researcher
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <SmartImage
                  src={profile.profileImage}
                  alt="Eng. Sureshkumar"
                  className="h-10 w-10 rounded-full border border-line/25"
                  imgClassName="object-top"
                />
                <div>
                  <p className="text-[12px] font-semibold text-ink">Eng. Sureshkumar</p>
                  <p className="text-[9px] text-muted">MEP · BMS · Research</p>
                </div>
              </div>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Research informed by live hospital building operations, HVAC plant and
                BMS trend data.
              </p>
            </GlassCard>

            {related.length > 0 ? (
              <div className="rounded-[10px] border border-line/20 bg-surface/40 p-4">
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  More research
                </p>
                <div className="mt-3 space-y-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/academic/research/${item.slug}`}
                      className="group block"
                    >
                      <p className="text-[8px] uppercase tracking-[0.12em] text-violet/80">
                        {item.area}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold leading-4 text-ink group-hover:text-accent">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  )
}
