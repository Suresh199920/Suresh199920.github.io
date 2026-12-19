import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import { StrandLines } from './StrandLines'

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
  /** Legacy accent names: cyan = terracotta, violet = olive, magenta = ochre. */
  accent?: 'cyan' | 'violet' | 'magenta'
  /**
   * Gives a section its own masthead treatment while keeping the shared type
   * scale. Professional is a drawing sheet, academic is ruled record paper,
   * social is a photographic contact sheet.
   */
  variant?: PageHeaderVariant
}

const accentText = {
  cyan: 'text-accent',
  violet: 'text-violet',
  magenta: 'text-magenta',
}

const variantNumber: Record<PageHeaderVariant, string> = {
  default: '',
  professional: '01',
  academic: '02',
  social: '03',
}

const variantNote: Record<PageHeaderVariant, string> = {
  default: 'The folio',
  professional: 'Career & engineering record',
  academic: 'Education, research & documents',
  social: 'Personal media & interests',
}

const variantRule: Record<PageHeaderVariant, string> = {
  default: 'bg-accent',
  professional: 'bg-accent',
  academic: 'bg-violet',
  social: 'bg-magenta',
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
  const numeral = variantNumber[variant]
  const note = variantNote[variant]
  const rule = variantRule[variant]

  return (
    <header className="relative overflow-hidden border-b border-line/25">
      {/* Printed grid + warm wash */}
      <div className="pointer-events-none absolute inset-0 blueprint opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-accent/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 top-16 h-64 w-64 rounded-full bg-violet/[0.08] blur-3xl"
        aria-hidden="true"
      />

      {/* Coloured folio rule */}
      <span className={cn('absolute inset-x-0 top-0 h-[3px]', rule)} aria-hidden="true" />

      {/* Running head strip */}
      <div className="shell relative flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line/20 py-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/70">
        <span className="inline-flex items-center gap-2 text-ink/75">
          <span className={cn('h-1.5 w-1.5 rounded-full', rule)} aria-hidden="true" />
          The folio · Vol. 04
        </span>
        <span className="hidden sm:inline">{note}</span>
        <span className="hidden md:inline">Riyadh · 24.7136° N</span>
      </div>

      {/* Ghost folio numeral */}
      {numeral ? (
        <span
          className="pointer-events-none absolute -bottom-5 right-2 hidden select-none font-display text-[clamp(9rem,19vw,15rem)] font-semibold leading-[0.75] tracking-[-0.06em] text-transparent lg:block"
          style={{ WebkitTextStroke: '1px rgba(var(--line) / 0.16)' }}
          aria-hidden="true"
        >
          {numeral}
        </span>
      ) : null}

      {/* Academic: ruled record paper and a vertical archive label. */}
      {variant === 'academic' ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(var(--accent-2) / 0.55) 0 1px, transparent 1px 34px)',
            }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute inset-y-0 left-[4.9rem] hidden w-px bg-violet/25 lg:block"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-10 right-7 hidden font-mono text-[8px] uppercase tracking-[0.42em] text-violet/55 lg:block"
            style={{ writingMode: 'vertical-rl' }}
            aria-hidden="true"
          >
            Academic record · verified documents
          </span>
        </>
      ) : null}

      {/* Social: ochre sun, script watermark and contact-sheet corner marks. */}
      {variant === 'social' ? (
        <>
          <div
            className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-magenta/[0.09] blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-16 top-24 hidden h-24 w-24 rounded-full border border-magenta/35 lg:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-28 top-36 hidden h-10 w-10 rounded-full bg-magenta/20 lg:block"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-6 right-6 hidden select-none font-script text-[84px] leading-none text-magenta/20 sm:block lg:right-52 lg:text-[108px]"
            aria-hidden="true"
          >
            personal
          </span>
        </>
      ) : null}

      {/* Professional: drawing-sheet corner brackets and dimension ticks. */}
      {variant === 'professional' ? (
        <>
          <span
            className="pointer-events-none absolute right-5 top-14 hidden h-8 w-8 border-r border-t border-accent/55 lg:block"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-5 left-5 hidden h-8 w-8 border-b border-l border-accent/55 lg:block"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-0 top-1/2 hidden h-px w-16 bg-line/25 lg:block"
            aria-hidden="true"
          />
        </>
      ) : null}

      {/* Signature filaments threaded across the lower band. */}
      <StrandLines
        subtle
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] w-full opacity-45 sm:h-[230px]"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page to-transparent"
        aria-hidden="true"
      />

      <div className="shell relative pb-11 pt-8 sm:pb-14 sm:pt-11">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/80">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight className="h-3 w-3 opacity-40" aria-hidden="true" />
                  ) : null}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition hover:text-accent">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink/85">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="relative max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className={cn('eyebrow mb-0', accentText[accent])}>{eyebrow}</p>
              <span className="hidden h-px w-8 bg-line/35 sm:block" aria-hidden="true" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted/60">
                {note}
              </span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.35rem,5.4vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl border-l-2 border-line/25 pl-4 text-[13.5px] leading-7 text-muted sm:text-[14.5px]">
              {subtitle}
            </p>
          </div>

          {children ? (
            <div className="relative flex shrink-0 flex-wrap items-center gap-2 lg:max-w-[340px] lg:justify-end">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
