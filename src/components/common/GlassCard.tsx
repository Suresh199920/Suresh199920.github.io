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
  glow?: Glow
  hover?: boolean
  as?: 'div' | 'section' | 'article' | 'li'
}

export function GlassCard({
  children,
  className,
  glow = 'none',
  hover = false,
  as: Tag = 'div',
}: GlassCardProps) {
  return (
    <Tag
      className={cn(
        'glass relative overflow-hidden rounded-3xl',
        glowClass[glow],
        hover && 'card-lift',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
