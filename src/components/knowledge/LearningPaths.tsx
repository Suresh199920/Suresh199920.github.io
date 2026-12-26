import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  RotateCcw,
} from 'lucide-react'
import {
  learningPathCount,
  learningPathStepCount,
  learningPaths,
  type LearningPathAccent,
} from '../../data/learningPaths'
import { useLearningProgress } from '../../hooks/useLearningProgress'
import { cn } from '../../lib/utils'

const accentStyles: Record<
  LearningPathAccent,
  { badge: string; bar: string; ring: string; soft: string }
> = {
  cyan: {
    badge: 'border-accent/35 bg-accent/10 text-accent',
    bar: 'bg-accent',
    ring: 'border-accent/50 bg-accent text-white',
    soft: 'bg-accent/[0.06]',
  },
  violet: {
    badge: 'border-violet/40 bg-violet/10 text-violet',
    bar: 'bg-violet',
    ring: 'border-violet/50 bg-violet text-white',
    soft: 'bg-violet/[0.06]',
  },
  magenta: {
    badge: 'border-magenta/40 bg-magenta/10 text-magenta',
    bar: 'bg-magenta',
    ring: 'border-magenta/50 bg-magenta text-white',
    soft: 'bg-magenta/[0.06]',
  },
}

export function LearningPaths() {
  const [openPathId, setOpenPathId] = useState<string | null>(learningPaths[0]?.id ?? null)
  const { isStepComplete, completedCount, toggleStep, clearPath, resetAll } =
    useLearningProgress()

  const totalCompleted = useMemo(
    () =>
      learningPaths.reduce((sum, path) => {
        const validSlugs = path.steps.map((step) => step.slug)
        return sum + completedCount(path.id, validSlugs)
      }, 0),
    [completedCount],
  )

  return (
    <section
      id="learning-paths"
      aria-labelledby="learning-paths-heading"
      className="mb-10 scroll-mt-[110px]"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-2">Guided learning paths</p>
          <h2
            id="learning-paths-heading"
            className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink"
          >
            Read in an <span className="text-gradient">order that builds</span>
          </h2>
          <p className="mt-2 text-[12px] leading-6 text-muted">
            {learningPathCount} short routes through {learningPathStepCount} article steps across the
            Knowledge Hub. Tick steps as you go — progress is saved in this browser only, with no
            account and no server.
          </p>
        </div>
        {totalCompleted > 0 ? (
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted/70">
              {totalCompleted} step{totalCompleted === 1 ? '' : 's'} complete
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-line/25 px-2.5 py-1.5 text-[10px] font-medium text-muted transition hover:border-accent/40 hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset progress
            </button>
          </div>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {learningPaths.map((path, pathIndex) => {
          const accent = accentStyles[path.accent]
          const total = path.steps.length
          const validSlugs = path.steps.map((step) => step.slug)
          const completed = completedCount(path.id, validSlugs)
          const percent = total ? Math.round((completed / total) * 100) : 0
          const nextStep = path.steps.find((step) => !isStepComplete(path.id, step.slug)) ?? path.steps[0]
          const expanded = openPathId === path.id

          return (
            <article
              key={path.id}
              className="glass card-lift flex flex-col overflow-hidden rounded-[12px] border border-line/20"
            >
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em]',
                      accent.badge,
                    )}
                  >
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    Path {String(pathIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">
                    {completed}/{total} done
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[18px] font-semibold leading-6 tracking-[-0.015em] text-ink">
                  {path.title}
                </h3>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{path.description}</p>
                <p className="mt-2 text-[10px] leading-4 text-muted/65">
                  <span className="font-semibold uppercase tracking-[0.1em] text-muted/75">
                    Best for:
                  </span>{' '}
                  {path.audience}
                </p>

                <div className="mt-4">
                  <div
                    role="progressbar"
                    aria-label={`${path.title} progress`}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={completed}
                    className="h-1.5 w-full overflow-hidden rounded-full bg-line/20"
                  >
                    <div
                      className={cn('h-full rounded-full transition-[width] duration-500', accent.bar)}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Link
                    to={`/knowledge-hub/${nextStep.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/30 bg-page/40 px-3 py-1.5 text-[10px] font-semibold text-ink transition hover:border-accent/50 hover:text-accent"
                  >
                    {completed === total
                      ? 'Review path'
                      : completed > 0
                        ? 'Continue path'
                        : 'Start path'}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenPathId(expanded ? null : path.id)}
                    aria-expanded={expanded}
                    aria-controls={`path-steps-${path.id}`}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted transition hover:text-ink"
                  >
                    {expanded ? (
                      <>
                        Hide steps
                        <ChevronUp className="h-3 w-3" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        View {total} steps
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {expanded ? (
                <div
                  id={`path-steps-${path.id}`}
                  className="border-t border-line/15 bg-page/25 px-4 py-3"
                >
                  <ol className="space-y-2">
                    {path.steps.map((step, stepIndex) => {
                      const done = isStepComplete(path.id, step.slug)
                      return (
                        <li
                          key={`${path.id}-${step.slug}`}
                          className={cn(
                            'flex items-start gap-2.5 rounded-lg px-1.5 py-1.5 transition',
                            done && accent.soft,
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => toggleStep(path.id, step.slug)}
                            aria-pressed={done}
                            aria-label={
                              done
                                ? `Mark step ${stepIndex + 1} as not complete: ${step.title}`
                                : `Mark step ${stepIndex + 1} complete: ${step.title}`
                            }
                            className={cn(
                              'mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border transition',
                              done
                                ? accent.ring
                                : 'border-line/40 bg-surface/60 text-transparent hover:border-accent/60',
                            )}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </button>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/knowledge-hub/${step.slug}`}
                              className={cn(
                                'font-display text-[11.5px] font-semibold leading-[1.4] transition hover:text-accent',
                                done ? 'text-muted line-through decoration-muted/40' : 'text-ink',
                              )}
                            >
                              {step.title}
                            </Link>
                            <p className="mt-0.5 text-[10px] leading-4 text-muted/75">{step.focus}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted/55">
                              <Clock3 className="h-2.5 w-2.5" aria-hidden="true" />
                              {step.readingTime}
                              <span aria-hidden="true">·</span>
                              Step {stepIndex + 1}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                  {completed > 0 ? (
                    <button
                      type="button"
                      onClick={() => clearPath(path.id)}
                      className="mt-2 inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.1em] text-muted/60 transition hover:text-ink"
                    >
                      <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                      Clear this path
                    </button>
                  ) : null}
                </div>
              ) : null}
            </article>
          )
        })}
      </div>
    </section>
  )
}
