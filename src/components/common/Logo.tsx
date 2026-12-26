import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface LogoProps {
  className?: string
  compact?: boolean
  subtitle?: string
  /** Force cream-on-ink colours for the always-dark footer. */
  onDark?: boolean
}

/**
 * Editorial masthead mark: an ink block stamped with an italic serif S and
 * offset by a flat terracotta print shadow.
 */
export function Logo({
  className,
  compact = false,
  subtitle = 'Building Services Specialist',
  onDark = false,
}: LogoProps) {
  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="Eng. Sureshkumar — home"
    >
      <span
        className={cn(
          'relative grid h-10 w-10 shrink-0 place-items-center rounded-[6px] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5',
          onDark
            ? 'bg-[#f4efe6] text-[#1a1612] shadow-[3px_3px_0_#c8452b]'
            : 'bg-ink text-page shadow-[3px_3px_0_rgb(var(--accent))]',
        )}
      >
        <span className="font-serif text-[27px] italic leading-none">S</span>
      </span>

      {!compact ? (
        <span className="flex min-w-0 flex-col">
          <span
            className={cn(
              'truncate font-display text-[16px] font-bold leading-none tracking-[-0.025em]',
              onDark ? 'text-[#f6f1e8]' : 'text-ink',
            )}
          >
            Eng. Sureshkumar
          </span>
          <span
            className={cn(
              'mt-1.5 truncate font-grotesk text-[8px] font-semibold uppercase tracking-[0.22em]',
              onDark ? 'text-[#f4efe6]/55' : 'text-muted',
            )}
          >
            {subtitle}
          </span>
        </span>
      ) : null}
    </Link>
  )
}
