import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { buttonStyles } from '../components/common/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  AIRCONDLOUNGE_AUTHOR,
  AIRCONDLOUNGE_LAST_UPDATED,
  AIRCONDLOUNGE_SOURCE,
  aircondloungeStats,
} from '../data/aircondloungeMeta'

const principles = [
  {
    icon: BookOpen,
    title: 'Independent summaries, not reprints',
    text: 'Every page condenses an AircondLounge article into a short overview, a few key points, topic tags and a link to the original. The full article, figures, updates and comments stay on aircondlounge.com.',
  },
  {
    icon: UserRound,
    title: 'Clear attribution to the source author',
    text: `All ${aircondloungeStats.total} source articles were written by ${AIRCONDLOUNGE_AUTHOR} at ${AIRCONDLOUNGE_SOURCE}. Where a source cover image is used, it is credited on the summary page; calculator posts use locally drawn editorial covers instead.`,
  },
  {
    icon: Layers,
    title: 'Categorized for scanning, not for search competition',
    text: 'Summaries are grouped into topic areas and levels and are marked noindex,follow so they do not compete with the original articles in search results. The library index remains indexable.',
  },
  {
    icon: Bookmark,
    title: 'Personal study tools stay in your browser',
    text: 'Bookmarks and learning progress are saved in this browser’s local storage only. There is no account, no tracking pixel and nothing sent to a server.',
  },
]

export function AircondloungeAbout() {
  useDocumentMeta({
    title: 'About the AircondLounge Summary Library',
    description: `How the Knowledge Hub builds its ${aircondloungeStats.total} AircondLounge HVAC summaries: attribution, editorial process, indexing policy and corrections.`,
    path: '/knowledge-hub/aircondlounge/about',
  })

  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Hub · AircondLounge Library"
        title={
          <>
            How the <span className="text-gradient">summary library</span> is built
          </>
        }
        subtitle={`Method, attribution and corrections for the ${aircondloungeStats.total} HVAC guide summaries in this Knowledge Hub.`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Knowledge Hub', to: '/knowledge-hub' },
          { label: 'AircondLounge Library', to: '/knowledge-hub/aircondlounge' },
          { label: 'About' },
        ]}
        accent="cyan"
      >
        <span className="chip">
          <BookOpen className="h-3 w-3 text-accent" aria-hidden="true" />
          {aircondloungeStats.total} summaries
        </span>
        <span className="chip">
          <Layers className="h-3 w-3 text-violet" aria-hidden="true" />
          {aircondloungeStats.categories} topics
        </span>
        <span className="chip">
          <CalendarDays className="h-3 w-3 text-magenta" aria-hidden="true" />
          Updated {AIRCONDLOUNGE_LAST_UPDATED}
        </span>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="mb-6 flex flex-col gap-3 rounded-[10px] border border-line/25 bg-surface/55 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-3.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/50 text-accent">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="text-[11px] leading-5 text-muted">
                <span className="font-semibold text-ink">Not affiliated with AircondLounge.</span>{' '}
                This library is an independent study aid. Every summary credits{' '}
                {AIRCONDLOUNGE_AUTHOR} and {AIRCONDLOUNGE_SOURCE}, and every card links to the
                original article. If you need the complete guide, diagrams, updates or comments,
                read the original on aircondlounge.com.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {principles.map((item) => {
                const Icon = item.icon
                return (
                  <GlassCard key={item.title} className="p-5" glow="cyan">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 font-display text-[15px] font-semibold leading-6 text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[11.5px] leading-5 text-muted">{item.text}</p>
                  </GlassCard>
                )
              })}
            </div>

            <section className="mt-8">
              <p className="eyebrow mb-0">Editorial process</p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink">
                From source article to one-page digest
              </h2>
              <ol className="mt-4 space-y-3">
                {[
                  'Select each published post from the AircondLounge archive and record its title, URL, author and publication date.',
                  'Read the article and write a short original overview, then pull out the section headings and the few points worth remembering in the field.',
                  'Assign a primary topic, an optional second topic, a reading level and a handful of tags so the library can be filtered and searched.',
                  'Credit the source cover image where one is reused, or use a local editorial SVG cover for calculator posts, and link directly to the original article.',
                  'Re-check the library when the source publishes new posts. The count and “latest post” date shown here reflect that snapshot.',
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line/25 bg-page/40 font-mono text-[10px] font-semibold text-accent">
                      {index + 1}
                    </span>
                    <p className="text-[12px] leading-6 text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-8 rounded-[12px] border border-line/25 bg-page/25 p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <Sparkles className="h-4 w-4 text-violet" aria-hidden="true" />
                Corrections and takedown requests
              </h2>
              <p className="mt-2 text-[12px] leading-6 text-muted">
                Summaries are written carefully, but a digest can still miss nuance or become
                outdated when the source article changes. If you are the author or copyright owner
                and want a summary corrected, trimmed or removed, or if you spot an error, send a
                short note with the summary link.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/contact" className={buttonStyles('primary', 'md')}>
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Contact about a summary
                </Link>
                <a
                  href="https://aircondlounge.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('ghost', 'md')}
                >
                  Visit {AIRCONDLOUNGE_SOURCE}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/20 pt-6">
              <Link to="/knowledge-hub/aircondlounge" className={buttonStyles('ghost', 'md')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to the library
              </Link>
              <Link
                to="/knowledge-hub"
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent hover:underline"
              >
                Explore the Knowledge Hub
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-[100px] lg:h-fit">
            <GlassCard className="p-4" glow="cyan">
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                Library snapshot
              </p>
              <dl className="mt-3 space-y-2.5 text-[10.5px] leading-5">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Source</dt>
                  <dd className="text-right font-medium text-ink">{AIRCONDLOUNGE_SOURCE}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Source author</dt>
                  <dd className="text-right font-medium text-ink">{AIRCONDLOUNGE_AUTHOR}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Summaries</dt>
                  <dd className="text-right font-medium text-ink">{aircondloungeStats.total}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Topics</dt>
                  <dd className="text-right font-medium text-ink">{aircondloungeStats.categories}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted/65">Latest source post</dt>
                  <dd className="text-right font-medium text-ink">{AIRCONDLOUNGE_LAST_UPDATED}</dd>
                </div>
              </dl>
            </GlassCard>

            <div className="rounded-[10px] border border-line/20 bg-surface/40 p-4">
              <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/65">
                <Info className="h-3 w-3" aria-hidden="true" />
                What is not stored
              </p>
              <ul className="mt-2 space-y-1.5">
                {[
                  'No full article text or figures are republished.',
                  'No bookmarks or progress leave this browser.',
                  'No third-party analytics script is loaded here.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-[10px] leading-5 text-muted">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-accent/70" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
