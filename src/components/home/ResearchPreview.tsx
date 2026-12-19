import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react'
import { useContent } from '../../context/ContentProvider'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'

export function ResearchPreview() {
  const { content } = useContent()
  const items = content.research.slice(0, 2)

  return (
    <GlassCard className="flex h-full flex-col p-5" glow="cyan">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
            Latest Research &amp; Publications
          </h2>
        </div>
        <Link
          to="/academic#publications"
          className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent transition hover:gap-1.5"
        >
          View All
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-4 flex-1 divide-y divide-line/15">
        {items.map((item) => (
          <article key={item.slug} className="group py-3.5 first:pt-0 last:pb-0">
            <div className="flex gap-3">
              <Link
                to={`/academic/research/${item.slug}`}
                className="shrink-0"
                aria-label={`Read research: ${item.title}`}
              >
                <SmartImage
                  src={item.cover}
                  alt=""
                  className="h-[74px] w-[74px] rounded-xl border border-line/20 sm:h-[80px] sm:w-[80px]"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.12em]">
                  <span className="rounded-full border border-accent/25 bg-accent/10 px-1.5 py-0.5 text-accent">
                    {item.status}
                  </span>
                  <span className="text-muted/70">{item.displayDate}</span>
                </div>
                <h3 className="mt-1.5 font-display text-[13px] font-semibold leading-5 text-ink">
                  <Link
                    to={`/academic/research/${item.slug}`}
                    className="transition-colors group-hover:text-accent"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-[1.55] text-muted">
                  {item.shortDescription}
                </p>
                <Link
                  to={`/academic/research/${item.slug}`}
                  className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-accent/90 transition hover:gap-1.5 hover:text-accent"
                >
                  Read More
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </GlassCard>
  )
}
