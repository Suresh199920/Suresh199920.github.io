import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Glow = 'cyan' | 'violet' | 'magenta' | 'none'

const glowClass: Record<Glow, string> = {
  cyan: 'glow-cyan',
  violet: 'glow-violet',
  magenta: 'glow-magenta',
  none: '',
}

interface GlassCardProps {
  children: ReactNode
  className?: string
  /** Legacy accent names map to terracotta / olive / ochre top rules. */
  glow?: Glow
  hover?: boolean
  as?: 'div' | 'section' | 'article' | 'li'
}

/**
 * A sheet of paper stock: flat cream surface, ink hairline, soft print shadow
 * and an optional coloured rule across the top edge.
 */
export function GlassCard({
  children,
  className,
  glow = 'none',
  hover = false,
  as: Tag = 'div',
}: GlassCardProps) {
  return (
    <Tag
      data-spotlight=""
      className={cn(
        'glass relative overflow-hidden rounded-[10px]',
        glowClass[glow],
        hover && 'card-lift',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
