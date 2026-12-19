import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { cn } from '../lib/utils'

type ToastTone = 'info' | 'success' | 'warning'

interface ToastItem {
  id: number
  title?: string
  message: string
  tone: ToastTone
}

interface ToastContextValue {
  toast: (message: string, options?: { title?: string; tone?: ToastTone }) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const toneStyles: Record<ToastTone, string> = {
  info: 'text-accent border-accent/35',
  success: 'text-emerald-400 border-emerald-400/35',
  warning: 'text-amber-400 border-amber-400/35',
}

const toneIcon = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const counter = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback(
    (message: string, options?: { title?: string; tone?: ToastTone }) => {
      counter.current += 1
      const id = counter.current
      setToasts((current) => [
        ...current.slice(-3),
        { id, message, title: options?.title, tone: options?.tone ?? 'info' },
      ])
      window.setTimeout(() => dismiss(id), 7000)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[120] flex flex-col items-end gap-2 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[380px]"
      >
        <AnimatePresence initial={false}>
          {toasts.map((item) => {
            const Icon = toneIcon[item.tone]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="glass pointer-events-auto flex w-full items-start gap-3 rounded-2xl px-4 py-3.5"
              >
                <Icon
                  className={cn('mt-0.5 h-4 w-4 shrink-0', toneStyles[item.tone])}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  {item.title ? (
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                      {item.title}
                    </p>
                  ) : null}
                  <p className="text-[13px] leading-5 text-muted">{item.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  className="rounded-full p-1 text-muted transition hover:bg-line/20 hover:text-ink"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
