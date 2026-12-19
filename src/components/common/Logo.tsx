import { useId } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface LogoProps {
  className?: string
  compact?: boolean
  subtitle?: string
}

/**
 * Custom engineering mark: a building core with a circuit trace passing
 * through it — the visual intersection of building services and controls.
 */
export function Logo({ className, compact = false, subtitle = 'Building Services Specialist' }: LogoProps) {
  const id = useId().replace(/:/g, '')
  const gradientId = `logo-gradient-${id}`
  const glowId = `logo-glow-${id}`

  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line/35 bg-page/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition group-hover:border-accent/60">
        <span className="absolute inset-0 rounded-2xl bg-accent/10 opacity-0 blur-md transition group-hover:opacity-100" />
        <svg
          viewBox="0 0 40 40"
          className="relative h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="4" y1="4" x2="36" y2="36">
              <stop stopColor="#7FE9FF" />
              <stop offset="0.55" stopColor="#00B7FF" />
              <stop offset="1" stopColor="#A46BFF" />
            </linearGradient>
            <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g filter={`url(#${glowId})`}>
            <path
              d="M9 31V16.5L14.5 13v18"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M17.5 31V8.5L24 5v26"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M27 31V20l4 2.5V31"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M5 31h30"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="24" cy="13" r="1.7" fill="#7FE9FF" />
            <path d="M24 13h6v5" stroke="#7FE9FF" strokeWidth="1.2" />
            <circle cx="30" cy="20" r="1.2" fill="#A46BFF" />
          </g>
        </svg>
      </span>

      {!compact ? (
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-display text-[15px] font-bold leading-tight tracking-tight text-ink">
            Eng. Sureshkumar
          </span>
          <span className="truncate text-[10px] font-medium uppercase tracking-[0.15em] text-muted">
            {subtitle}
          </span>
        </span>
      ) : null}
    </Link>
  )
}
