import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  X,
} from 'lucide-react'
import { buttonStyles } from '../../components/common/Button'
import { cn } from '../../lib/utils'

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  )
}

export function AdminLoading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 text-muted">
      <Loader2 className="h-6 w-6 animate-spin text-accent" aria-hidden="true" />
      <p className="text-sm">{label}</p>
    </div>
  )
}

export function AdminError({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-red-400/30 bg-red-400/5 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
        <p className="text-sm leading-6 text-muted">{message}</p>
      </div>
      {onRetry ? (
        <button type="button" onClick={onRetry} className={buttonStyles('ghost', 'sm')}>
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      ) : null}
    </div>
  )
}

export function AdminEmpty({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line/30 bg-surface/20 px-6 py-14 text-center">
      {icon ? (
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-line/25 bg-accent/10 text-accent">
          {icon}
        </div>
      ) : null}
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  )
}

export function AdminBadge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'
}) {
  const tones = {
    neutral: 'border-line/30 bg-surface/60 text-muted',
    success: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    warning: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    danger: 'border-red-400/35 bg-red-400/10 text-red-300',
    info: 'border-accent/35 bg-accent/10 text-accent',
  } as const

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em]',
        tones[tone],
      )}
    >
      {children}
    </span>
  )
}

export function AdminToggle({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  hint?: string
  disabled?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-line/25 bg-page/40 px-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        {hint ? <p className="mt-0.5 text-xs leading-5 text-muted">{hint}</p> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-200 disabled:opacity-50',
          checked
            ? 'border-accent/50 bg-accent/70'
            : 'border-line/35 bg-line/15',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 rounded-full bg-white shadow transition-transform duration-200',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5',
          )}
          style={{ height: 18, width: 18 }}
        />
      </button>
    </div>
  )
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  tone = 'danger',
  busy = false,
  onCancel,
  onConfirm,
}: {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  tone?: 'danger' | 'primary'
  busy?: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [busy, onCancel, open])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={busy ? undefined : onCancel}
            className="absolute inset-0 bg-[#02101f]/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass relative w-full max-w-md rounded-3xl p-6"
          >
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  'grid h-10 w-10 shrink-0 place-items-center rounded-2xl border',
                  tone === 'danger'
                    ? 'border-red-400/30 bg-red-400/10 text-red-300'
                    : 'border-accent/30 bg-accent/10 text-accent',
                )}
              >
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="confirm-title" className="font-display text-lg font-semibold text-ink">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">{description}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className={buttonStyles('ghost', 'sm')}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={busy}
                className={cn(
                  buttonStyles('primary', 'sm'),
                  tone === 'danger' && '!bg-red-500 !text-white',
                )}
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : null}
                {busy ? 'Working…' : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export function EditorDrawer({
  open,
  title,
  description,
  onClose,
  footer,
  children,
}: {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  footer: ReactNode
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close editor"
            onClick={onClose}
            className="absolute inset-0 bg-[#02101f]/70 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-3xl flex-col border-l border-line/25 bg-[rgb(var(--bg))] shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-line/20 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Content editor
                </p>
                <h2 id="editor-title" className="mt-1 font-display text-xl font-bold text-ink">
                  {title}
                </h2>
                {description ? (
                  <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/30 bg-surface/40 text-muted transition hover:border-accent/50 hover:text-ink"
                aria-label="Close editor"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">{children}</div>

            <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line/20 bg-surface/20 px-5 py-4 sm:px-7">
              {footer}
            </footer>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export function AdminNotice({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'success' | 'warning'
  title: string
  children: ReactNode
}) {
  const styles = {
    info: 'border-accent/25 bg-accent/5 text-accent',
    success: 'border-emerald-400/25 bg-emerald-400/5 text-emerald-300',
    warning: 'border-amber-400/25 bg-amber-400/5 text-amber-300',
  } as const
  const Icon = tone === 'success' ? CheckCircle2 : AlertTriangle

  return (
    <div className={cn('rounded-2xl border p-4', styles[tone])}>
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em]">{title}</p>
          <div className="mt-1 text-sm leading-6 text-muted">{children}</div>
        </div>
      </div>
    </div>
  )
}
