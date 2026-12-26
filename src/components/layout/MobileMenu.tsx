import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Mail, MapPin, Search, X } from 'lucide-react'
import { navigationItems as navigation } from '../../lib/appMode'
import { CONTACT_EMAIL, CONTACT_LOCATION, SETUP_HINTS } from '../../data/config'
import { useToast } from '../../context/ToastProvider'
import { useModal } from '../../hooks/useModal'
import { isConfiguredUrl } from '../../lib/utils'
import { navIcons } from './navIcons'
import { Logo } from '../common/Logo'
import { ThemeToggle } from '../common/ThemeToggle'
import { useSiteContent } from '../../context/SiteContentProvider'
import { toSocialLink } from '../../lib/social'
import { SocialIconLink } from '../common/SocialIconLink'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  onOpenSearch: () => void
  onNavigate: () => void
}

export function MobileMenu({ open, onClose, onOpenSearch, onNavigate }: MobileMenuProps) {
  const ref = useModal<HTMLDivElement>(open, onClose)
  const { toast } = useToast()
  const { social } = useSiteContent()
  const activeSocial = social
    .filter((link) => link.enabled && isConfiguredUrl(link.url))
    .map(toSocialLink)

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[125] bg-[#14110e]/55 backdrop-blur-sm xl:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={ref}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col overflow-y-auto border-l border-line/20 bg-page px-5 pb-8 pt-5 shadow-[-24px_0_60px_-30px_rgba(30,20,10,0.5)]"
          >
            <div className="relative flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full border border-line/30 text-muted transition hover:border-line/70 hover:text-ink"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 border-y border-line/20 py-3">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  window.setTimeout(onOpenSearch, 120)
                }}
                className="flex h-10 flex-1 items-center gap-2 text-left font-grotesk text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted transition hover:text-ink"
              >
                <Search className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Search the portfolio…
              </button>
              <ThemeToggle className="h-9 w-9" />
            </div>

            <nav aria-label="Mobile" className="mt-2 flex flex-col">
              {navigation.map((item, index) => {
                const Icon = navIcons[item.icon]
                const number = String(index + 1).padStart(2, '0')
                const base =
                  'group flex items-center gap-3 border-b border-line/15 py-3.5 transition'
                const label = (
                  <>
                    <span className="w-6 font-grotesk text-[10px] font-medium tracking-[0.14em] text-muted/60 transition group-hover:text-accent">
                      {number}
                    </span>
                    <Icon className="h-4 w-4 text-accent/80" aria-hidden="true" />
                    <span className="font-display text-[21px] font-semibold tracking-[-0.015em]">
                      {item.label}
                    </span>
                  </>
                )

                if (item.external) {
                  const configured = isConfiguredUrl(item.to)
                  return configured ? (
                    <a
                      key={item.label}
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onNavigate}
                      className={`${base} text-muted hover:text-ink`}
                    >
                      {label}
                      <span className="ml-auto flex items-center gap-1 font-grotesk text-[9px] font-medium uppercase tracking-[0.14em] text-accent">
                        External
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onClose()
                        toast(SETUP_HINTS.professional, {
                          title: 'Professional portfolio not configured',
                          tone: 'warning',
                        })
                      }}
                      className={`${base} text-left text-muted hover:text-ink`}
                    >
                      {label}
                    </button>
                  )
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `${base} ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        <ArrowUpRight
                          className={`ml-auto h-4 w-4 transition ${
                            isActive ? 'text-accent' : 'text-muted/35 group-hover:text-accent'
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                )
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <div className="rounded-[8px] border border-line/25 bg-surface/60 p-4">
                <p className="font-grotesk text-[9px] font-semibold uppercase tracking-[0.2em] text-muted/70">
                  Direct line
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 flex items-center gap-2 text-xs text-muted transition hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                  {CONTACT_LOCATION}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeSocial.map((link) => (
                  <SocialIconLink
                    key={link.id}
                    link={link}
                    className="h-9 w-9"
                    iconClassName="h-5 w-5"
                  />
                ))}
                <Link
                  to="/contact"
                  onClick={onNavigate}
                  className="ml-auto rounded-full bg-ink px-3.5 py-2 text-[11px] font-semibold text-page shadow-[3px_3px_0_rgb(var(--accent))]"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
