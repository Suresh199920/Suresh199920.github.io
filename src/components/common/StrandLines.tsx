import { useId } from 'react'
import { cn } from '../../lib/utils'

interface StrandLinesProps {
  className?: string
  /** Flip vertically for footers and lower sections. */
  flip?: boolean
  /** Draw the strands thinner and quieter. */
  subtle?: boolean
}

/**
 * Decorative filament bundle printed in the three ink colours. It echoes the
 * hero canvas in page headers and panels without adding another animation
 * loop. Colours follow the CSS tokens, so dark paper gets its own ink set.
 */
export function StrandLines({ className, flip = false, subtle = false }: StrandLinesProps) {
  const id = useId().replace(/:/g, '')
  const a = `strand-a-${id}`
  const b = `strand-b-${id}`
  const c = `strand-c-${id}`

  return (
    <svg
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
    >
      <defs>
        <linearGradient id={a} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(var(--accent))" stopOpacity="0" />
          <stop offset="0.35" stopColor="rgb(var(--accent))" stopOpacity="0.72" />
          <stop offset="0.7" stopColor="rgb(var(--accent-2))" stopOpacity="0.5" />
          <stop offset="1" stopColor="rgb(var(--accent-3))" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={b} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(var(--accent-3))" stopOpacity="0" />
          <stop offset="0.45" stopColor="rgb(var(--accent-3))" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="rgb(var(--accent-2))" stopOpacity="0.45" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={c} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(var(--accent-2))" stopOpacity="0" />
          <stop offset="0.5" stopColor="rgb(var(--accent-2))" stopOpacity="0.62" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g fill="none" strokeWidth={subtle ? 0.9 : 1.3} opacity={subtle ? 0.6 : 0.82}>
        <path
          d="M-40 250 C 240 120, 420 320, 720 180 S 1200 40, 1480 170"
          stroke={`url(#${a})`}
        />
        <path
          d="M-40 280 C 260 180, 470 330, 760 220 S 1220 110, 1480 220"
          stroke={`url(#${b})`}
        />
        <path
          d="M-40 205 C 200 80, 400 260, 700 140 S 1180 10, 1480 130"
          stroke={`url(#${c})`}
          className="strand-dash"
        />
        <path
          d="M-40 300 C 300 230, 520 320, 800 260 S 1240 180, 1480 260"
          stroke={`url(#${a})`}
          opacity="0.4"
        />
        {!subtle ? (
          <>
            <circle cx="700" cy="140" r="3.2" fill="rgb(var(--accent))" stroke="none" />
            <circle cx="700" cy="140" r="10" fill="none" stroke="rgb(var(--accent))" opacity="0.35" />
            <circle cx="1128" cy="76" r="2.6" fill="rgb(var(--accent-2))" stroke="none" />
            <circle cx="430" cy="196" r="2.6" fill="rgb(var(--accent-3))" stroke="none" />
          </>
        ) : null}
      </g>
    </svg>
  )
}
