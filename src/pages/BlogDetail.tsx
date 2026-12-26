import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Newspaper,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SmartImage } from '../components/common/SmartImage'
import { EmptyState } from '../components/common/EmptyState'
import { buttonStyles } from '../components/common/Button'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useToast } from '../context/ToastProvider'
import { profile } from '../data/profile'

export function BlogDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { content } = useContent()
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const post = content.blog.find((item) => item.slug === slug)
  useDocumentMeta(
    post
      ? {
          title: post.title,
          description: post.excerpt,
          path: `/social/blog/${post.slug}`,
          image: post.cover,
          type: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            image: `${window.location.origin}${post.cover}`,
            datePublished: post.date,
            inLanguage: 'en',
            articleSection: post.category,
            keywords: post.tags.join(', '),
            author: { '@type': 'Person', name: profile.name, url: `${window.location.origin}/` },
            mainEntityOfPage: `${window.location.origin}/social/blog/${post.slug}`,
          },
        }
      : {
          title: 'Article not found',
          description: 'This article may have been moved or renamed.',
          noindex: true,
        },
  )

  const more = post ? content.blog.filter((item) => item.slug !== post.slug).slice(0, 2) : []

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

  if (!post) {
    return (
      <div className="shell py-20">
        <EmptyState
          icon={Newspaper}
          title="Article not found"
          description="This article may have been moved or renamed. Browse the Social section for the current articles."
          action={
            <Link to="/social" className={buttonStyles('primary', 'md')}>
              Back to Social
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div data-section="social">
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Social', to: '/social' },
          { label: 'Blog' },
        ]}
        accent="magenta"
        variant="social"
      >
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-magenta" aria-hidden="true" />
          {post.displayDate}
        </span>
        <span className="chip">
          <Clock3 className="h-3 w-3 text-accent" aria-hidden="true" />
          {post.readingTime}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="overflow-hidden rounded-[12px] border border-line/25 bg-[#1a1612]">
          <SmartImage
            src={post.cover}
            alt=""
            eager
            className="aspect-[21/8] w-full"
            fallbackLabel="Article cover"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_286px]">
          <article className="article-body min-w-0">
            {post.content.map((section, index) => (
              <section key={`${section.heading ?? 'intro'}-${index}`}>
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
              </section>
            ))}

            <div className="mt-7 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/20 pt-6">
              <Link to="/social" className={buttonStyles('ghost', 'md')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Social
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
            <GlassCard className="p-4" glow="magenta">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-magenta">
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
                Field notes from HVAC, BMS and building automation work in a live hospital
                environment.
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
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                More writing
              </p>
              <div className="mt-3 space-y-3">
                {more.map((item) => (
                  <Link key={item.slug} to={`/social/blog/${item.slug}`} className="group block">
                    <p className="text-[8px] uppercase tracking-[0.12em] text-magenta/80">
                      {item.category}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold leading-4 text-ink group-hover:text-magenta">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {more.length > 0 ? (
          <section className="mt-14 border-t border-line/20 pt-8">
            <h2 className="font-display text-xl font-bold text-ink">Continue reading</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {more.map((item) => (
                <Link
                  key={item.slug}
                  to={`/social/blog/${item.slug}`}
                  className="group glass flex gap-3 rounded-[10px] p-3 transition hover:border-magenta/40"
                >
                  <SmartImage
                    src={item.cover}
                    alt=""
                    className="h-16 w-20 shrink-0 rounded-lg"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="min-w-0">
                    <p className="text-[8px] uppercase tracking-[0.12em] text-magenta/80">
                      {item.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-[11px] font-semibold leading-4 text-ink group-hover:text-magenta">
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
