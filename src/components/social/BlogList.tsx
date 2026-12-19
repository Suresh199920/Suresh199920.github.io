import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import type { BlogPost } from '../../types'
import { SmartImage } from '../common/SmartImage'

export function BlogList({ posts, limit }: { posts: BlogPost[]; limit?: number }) {
  const visible = typeof limit === 'number' ? posts.slice(0, limit) : posts

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {visible.map((post) => (
        <article
          key={post.slug}
          className="group glass card-lift flex flex-col overflow-hidden rounded-[10px]"
        >
          <Link
            to={`/social/blog/${post.slug}`}
            className="relative block aspect-[16/9] overflow-hidden border-b border-line/15 bg-[#1a1612]"
            aria-label={`Read ${post.title}`}
          >
            <SmartImage
              src={post.cover}
              alt=""
              className="h-full w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/80 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/70 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#f0c36a] backdrop-blur">
              {post.category}
            </span>
          </Link>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted/65">
              <span>{post.displayDate}</span>
              <span className="h-0.5 w-0.5 rounded-full bg-muted/50" />
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3 w-3" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>

            <h3 className="mt-2 font-display text-[15px] font-semibold leading-6 tracking-[-0.01em] text-ink transition group-hover:text-magenta">
              <Link to={`/social/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="mt-2 line-clamp-3 text-[12px] leading-6 text-muted">{post.excerpt}</p>

            <Link
              to={`/social/blog/${post.slug}`}
              className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-semibold text-magenta transition hover:gap-2"
            >
              Read article
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
