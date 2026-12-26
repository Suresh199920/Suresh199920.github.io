import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Link2,
  Share2,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { TechnicalDiagram } from '../components/knowledge/TechnicalDiagram'
import { EmptyState } from '../components/common/EmptyState'
import { buttonStyles } from '../components/common/Button'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useToast } from '../context/ToastProvider'
import { profile } from '../data/profile'
import { SITE_NAME, SITE_URL } from '../data/config'
import { cn } from '../lib/utils'

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { content } = useContent()
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const article = content.knowledge.find((item) => item.slug === slug)
  useDocumentMeta(
    article
      ? {
          title: article.title,
          description: article.excerpt,
          path: `/knowledge-hub/${article.slug}`,
          image: article.cover,
          type: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: article.title,
            description: article.excerpt,
            image: `${SITE_URL}${article.cover.startsWith('/') ? '' : '/'}${article.cover}`,
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: 'en',
            keywords: article.tags.join(', '),
            articleSection: article.category,
            author: {
              '@type': 'Person',
              name: profile.name,
              url: `${SITE_URL}/`,
            },
            publisher: { '@type': 'Person', name: SITE_NAME, url: `${SITE_URL}/` },
            mainEntityOfPage: `${SITE_URL}/knowledge-hub/${article.slug}`,
          },
        }
      : {
          title: 'Article not found',
          description:
            'This knowledge article may have been moved or renamed. Browse the Knowledge Hub to find the current version.',
          noindex: true,
        },
  )

  const related = article
    ? article.related
        .map((relatedSlug) => content.knowledge.find((item) => item.slug === relatedSlug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
    : []

  const headings = article
    ? article.content
        .filter((section) => section.heading)
        .map((section) => ({
          label: section.heading as string,
          id: slugifyHeading(section.heading as string),
        }))
    : []

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      toast('Article link copied to the clipboard.', { tone: 'success' })
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      toast('The link could not be copied. Copy it from the address bar instead.', {
        tone: 'warning',
      })
    }
  }

  if (!article) {
    return (
      <div className="shell py-20">
        <EmptyState
          icon={BookOpen}
          title="Article not found"
          description="This knowledge article may have been moved or renamed. Browse the library to find the current version."
          action={
            <Link to="/knowledge-hub" className={buttonStyles('primary', 'md')}>
              Browse the Knowledge Hub
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Knowledge Hub', to: '/knowledge-hub' },
          { label: article.category },
        ]}
      >
        <span className="chip">{article.level}</span>
        <span className="chip">
          <Clock3 className="h-3 w-3 text-accent" aria-hidden="true" />
          {article.readingTime}
        </span>
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-violet" aria-hidden="true" />
          {article.displayDate}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="overflow-hidden rounded-[12px] border border-line/25 bg-[#1a1612]">
          <SmartImage
            src={article.cover}
            alt=""
            eager
            className="aspect-[21/8] w-full"
            fallbackLabel="Article cover"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_286px]">
          <article className="min-w-0">
            <div className="article-body">
              {article.content.map((section, index) => {
                const headingId = section.heading ? slugifyHeading(section.heading) : undefined
                return (
                  <section
                    key={`${section.heading ?? 'intro'}-${index}`}
                    id={headingId}
                    className="scroll-mt-[110px]"
                  >
                    {section.heading ? <h2>{section.heading}</h2> : null}
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                    {section.bullets ? (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.note ? <div className="prose-note mb-5">{section.note}</div> : null}
                    {index === 0 && article.diagram ? (
                      <TechnicalDiagram kind={article.diagram} />
                    ) : null}
                  </section>
                )
              })}
            </div>

            <div className="mt-8 rounded-[10px] border border-line/25 bg-surface/40 p-5">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                References
              </h2>
              <ul className="mt-3 space-y-2">
                {article.references.map((reference) => (
                  <li
                    key={reference}
                    className="flex gap-2 text-[11px] leading-5 text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    {reference}
                  </li>
                ))}
                <li className="pt-1 text-[10px] leading-5 text-muted/55">
                  Standards are cited by title and edition family. Always confirm the
                  current edition and local authority requirements for your project.
                </li>
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/20 pt-6">
              <Link to="/knowledge-hub" className={buttonStyles('ghost', 'md')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to library
              </Link>
              <button type="button" onClick={copyLink} className={buttonStyles('primary', 'md')}>
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? 'Link copied' : 'Share article'}
              </button>
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-[100px] lg:h-fit">
            {headings.length > 0 ? (
              <GlassCard className="p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted/65">
                  On this page
                </p>
                <nav aria-label="Article contents" className="mt-2.5 space-y-0.5">
                  {headings.map((heading, index) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className="group flex items-start gap-2 rounded-lg px-2 py-1.5 text-[11px] leading-4 text-muted transition hover:bg-line/10 hover:text-ink"
                    >
                      <span className="mt-0.5 font-display text-[9px] text-accent/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {heading.label}
                    </a>
                  ))}
                </nav>
              </GlassCard>
            ) : null}

            <GlassCard className="p-4" glow="cyan">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                <UserRound className="h-3 w-3" aria-hidden="true" />
                Written by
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
                  <p className="text-[9px] text-muted">Building Services Specialist</p>
                </div>
              </div>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                MEP engineer working across HVAC, BMS and building automation in a 24/7
                healthcare facility.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-accent hover:underline"
              >
                Get in touch
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </GlassCard>

            <div className="rounded-[10px] border border-line/20 bg-surface/40 p-4">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                <Share2 className="h-3 w-3" aria-hidden="true" />
                Useful?
              </p>
              <p className="mt-2 text-[10px] leading-5 text-muted">
                Share this article with a colleague who works on building systems.
              </p>
              <button
                type="button"
                onClick={copyLink}
                className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent hover:underline"
              >
                <Link2 className="h-3 w-3" aria-hidden="true" />
                Copy link
              </button>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-14 border-t border-line/20 pt-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-ink">Related articles</h2>
              <Link
                to="/knowledge-hub"
                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent"
              >
                All articles
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/knowledge-hub/${item.slug}`}
                  className={cn(
                    'group glass flex gap-3 rounded-[10px] p-3 transition hover:border-accent/40',
                  )}
                >
                  <SmartImage
                    src={item.cover}
                    alt=""
                    className="h-16 w-20 shrink-0 rounded-lg"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="min-w-0">
                    <p className="text-[8px] uppercase tracking-[0.12em] text-accent/80">
                      {item.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-[11px] font-semibold leading-4 text-ink group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[9px] text-muted/60">{item.readingTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}
