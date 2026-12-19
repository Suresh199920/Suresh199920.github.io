import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface Crumb {
  label: string
  to?: string
}

export type PageHeaderVariant = 'default' | 'professional' | 'academic' | 'social'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  subtitle: string
  crumbs?: Crumb[]
  children?: ReactNode
  accent?: 'cyan' | 'violet' | 'magenta'
  /**
   * Gives a section its own hero treatment while keeping the shared type
   * scale. Professional is technical, academic is record-like, social is
   * rounded and editorial.
   */
  variant?: PageHeaderVariant
}

const accentGlow = {
  cyan: 'from-accent/25',
  violet: 'from-violet/25',
  magenta: 'from-magenta/25',
}

const accentText = {
  cyan: 'text-accent',
  violet: 'text-violet',
  magenta: 'text-magenta',
}

const accentRule = {
  cyan: 'bg-accent',
  violet: 'bg-violet',
  magenta: 'bg-magenta',
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs,
  children,
  accent = 'cyan',
  variant = 'default',
}: PageHeaderProps) {
  const chipsBelow = variant === 'academic' || variant === 'social'

  return (
    <header
      className={cn(
        'relative overflow-hidden border-b border-line/15',
        variant === 'academic' ? 'pb-11 pt-9 sm:pb-12 sm:pt-11' : 'pb-10 pt-8 sm:pb-12 sm:pt-10',
      )}
    >
      <div className="pointer-events-none absolute inset-0 blueprint opacity-40" aria-hidden="true" />
      <div
        className={cn(
          'pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-gradient-to-b to-transparent blur-3xl',
          accentGlow[accent],
        )}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-violet/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Academic: ruled record paper and a vertical archive label. */}
      {variant === 'academic' ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, #d9c9ff 0 1px, transparent 1px 34px)',
            }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-10 right-7 hidden text-[8px] uppercase tracking-[0.42em] text-violet/35 lg:block"
            style={{ writingMode: 'vertical-rl' }}
            aria-hidden="true"
          >
            Academic record · verified documents
          </span>
        </>
      ) : null}

      {/* Social: soft media orbs and a handwritten watermark. */}
      {variant === 'social' ? (
        <>
          <div
            className="pointer-events-none absolute -left-20 top-4 h-64 w-64 rounded-full bg-magenta/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-12 top-8 h-20 w-20 rotate-12 rounded-[1.8rem] border border-magenta/25"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-32 top-24 h-10 w-10 rounded-full border border-accent/25"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-7 right-6 select-none font-script text-[72px] leading-none text-magenta/10 sm:right-10 sm:text-[92px]"
            aria-hidden="true"
          >
            personal
          </span>
        </>
      ) : null}

      {/* Professional: drawing-sheet corner brackets. */}
      {variant === 'professional' ? (
        <>
          <span
            className="pointer-events-none absolute right-5 top-5 h-7 w-7 border-r border-t border-accent/45"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-5 left-5 h-7 w-7 border-b border-l border-accent/45"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="shell relative">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-muted">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                  {index > 0 ? <ChevronRight className="h-3 w-3 opacity-40" aria-hidden="true" /> : null}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition hover:text-accent">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          className={cn(
            'flex flex-col gap-5',
            !chipsBelow && 'sm:flex-row sm:items-end sm:justify-between',
          )}
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              {variant === 'academic' ? (
                <span className={cn('h-5 w-[3px] rounded-full', accentRule[accent])} aria-hidden="true" />
              ) : null}
              <p className={cn('eyebrow mb-0', accentText[accent])}>{eyebrow}</p>
            </div>
            <h1
              className={cn(
                'mt-3 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[46px]',
                variant === 'professional' && 'uppercase tracking-[-0.01em]',
              )}
            >
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-[15px]">
              {subtitle}
            </p>

            {chipsBelow && children ? (
              <div className="mt-5 flex flex-wrap gap-2">{children}</div>
            ) : null}
          </div>

          {!chipsBelow && children ? (
            <div className="flex flex-wrap gap-2 sm:justify-end">{children}</div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
