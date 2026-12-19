import { cn } from '../../lib/utils'

interface StrandTickerProps {
  items: string[]
  className?: string
  /** Slow the strip down for quieter sections. */
  slow?: boolean
  reverse?: boolean
  /** Use light ink for strips that sit on an always-dark panel. */
  onDark?: boolean
}

/**
 * Editorial marquee: italic serif disciplines separated by a printed
 * terracotta asterisk. Two identical groups make the loop seamless; the
 * duplicate is hidden from assistive technology.
 */
export function StrandTicker({
  items,
  className,
  slow = false,
  reverse = false,
  onDark = false,
}: StrandTickerProps) {
  const group = (copy: number) => (
    <div
      key={copy}
      className="flex shrink-0 items-center"
      aria-hidden={copy === 1 ? 'true' : undefined}
    >
      {items.map((item, index) => (
        <span key={`${copy}-${item}-${index}`} className="flex items-center">
          <span
            className={cn(
              'whitespace-nowrap px-5 font-serif text-[21px] italic leading-none sm:px-7 sm:text-[24px]',
              onDark ? 'text-[#f4efe6]/80' : 'text-ink/80',
            )}
          >
            {item}
          </span>
          <svg
            viewBox="0 0 16 16"
            className="h-3 w-3 shrink-0 text-accent"
            aria-hidden="true"
            fill="none"
          >
            <path
              d="M8 1v14M1 8h14M3.05 3.05l9.9 9.9M12.95 3.05l-9.9 9.9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <div className={cn('marquee-mask overflow-hidden', className)}>
      <div
        className={cn(
          'marquee-track flex w-max',
          slow ? 'animate-marquee-slow' : 'animate-marquee',
          'hover:[animation-play-state:paused]',
        )}
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {group(0)}
        {group(1)}
      </div>
    </div>
  )
}
