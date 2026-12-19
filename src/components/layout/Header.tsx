import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import { Logo } from '../common/Logo'
import { ThemeToggle } from '../common/ThemeToggle'
import { SearchDialog } from '../common/SearchDialog'
import { Navigation } from './Navigation'
import { MobileMenu } from './MobileMenu'
import { cn } from '../../lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60] h-[75px] border-b transition-all duration-300',
          scrolled
            ? 'border-line/25 bg-[rgb(var(--header))]/85 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-transparent bg-[rgb(var(--header))]/45 backdrop-blur-md',
        )}
      >
        <div className="shell flex h-full items-center justify-between gap-4">
          <div className="flex min-w-0 items-center">
            <Logo className="min-w-0" />
          </div>

          <Navigation className="hidden xl:flex" />

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-full border border-line/30 bg-surface/40 px-3 text-muted transition hover:border-accent/50 hover:text-ink sm:inline-flex"
              title="Search the portfolio (Ctrl + K)"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[11px] font-medium">Search</span>
              <span className="sr-only"> the portfolio</span>
              <kbd
                aria-hidden="true"
                className="ml-1 rounded border border-line/30 px-1 text-[9px] text-muted/70"
              >
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line/30 bg-surface/40 text-muted transition hover:border-accent/50 hover:text-ink sm:hidden"
              aria-label="Search the portfolio"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <ThemeToggle className="h-9 w-9" />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line/30 bg-surface/40 text-muted transition hover:border-accent/50 hover:text-ink xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={() => setMobileOpen(false)}
      />
    </>
  )
}
