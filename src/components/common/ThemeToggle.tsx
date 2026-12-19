import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeProvider'
import { cn } from '../../lib/utils'

interface ThemeToggleProps {
  className?: string
  withLabel?: boolean
}

export function ThemeToggle({ className, withLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!isDark}
      title={isDark ? 'Light theme' : 'Dark theme'}
      className={cn(
        'group inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line/30 bg-surface/40 text-muted transition hover:border-accent/50 hover:text-ink',
        withLabel ? 'px-3' : 'w-9',
        className,
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />
      )}
      {withLabel ? (
        <span className="text-[13px] font-medium">{isDark ? 'Light' : 'Dark'}</span>
      ) : null}
    </button>
  )
}
