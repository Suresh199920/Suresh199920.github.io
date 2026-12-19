import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Search } from 'lucide-react'
import { Logo } from '../common/Logo'
import { ThemeToggle } from '../common/ThemeToggle'
import { SearchDialog } from '../common/SearchDialog'
import { Navigation } from './Navigation'
import { MobileMenu } from './MobileMenu'
import { buttonStyles } from '../common/Button'
import { cn } from '../../lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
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
      <header className="fixed inset-x-0 top-0 z-[60]">
        <div
          className={cn(
            'border-b transition-all duration-300',
            scrolled
              ? 'border-line/25 bg-[color:rgb(var(--header)/0.94)] shadow-[0_20px_44px_-38px_rgba(50,35,20,0.6)] backdrop-blur-xl'
              : 'border-line/15 bg-[color:rgb(var(--header)/0.8)] backdrop-blur-md',
          )}
        >
          <div className="mx-auto flex h-[74px] w-full max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center">
              <Logo className="min-w-0" subtitle="MEP · BMS · Research" />
            </div>

            <Navigation className="hidden xl:flex" />

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden h-9 items-center gap-2 rounded-full px-2.5 text-muted transition hover:text-ink sm:inline-flex"
                title="Search the portfolio (Ctrl + K)"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Search
                </span>
                <kbd
                  aria-hidden="true"
                  className="rounded-[4px] border border-line/30 px-1.5 py-0.5 font-mono text-[9px] text-muted/70"
                >
                  ⌘K
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:text-ink sm:hidden"
                aria-label="Search the portfolio"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <ThemeToggle className="h-9 w-9 border-line/25" />

              <Link
                to="/contact"
                className={buttonStyles('primary', 'sm', 'ml-1 hidden lg:inline-flex')}
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="grid h-9 w-9 place-items-center rounded-full border border-line/30 text-muted transition hover:border-line/70 hover:text-ink xl:hidden"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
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
