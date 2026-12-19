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
  const activeSocial = social.filter((link) => link.enabled).map(toSocialLink)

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
          className="fixed inset-0 z-[125] bg-[#020d1f]/70 backdrop-blur-sm xl:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-line/25 bg-page/95 px-5 pb-8 pt-5 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full border border-line/30 text-muted transition hover:border-accent/50 hover:text-ink"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  window.setTimeout(onOpenSearch, 120)
                }}
                className="flex h-10 flex-1 items-center gap-2 rounded-full border border-line/30 bg-surface/40 px-3 text-xs text-muted transition hover:border-accent/40 hover:text-ink"
              >
                <Search className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Search the portfolio…
              </button>
              <ThemeToggle className="h-10 w-10" />
            </div>

            <nav aria-label="Mobile" className="mt-7 flex flex-col gap-1.5">
              {navigation.map((item) => {
                const Icon = navIcons[item.icon]

                if (item.external) {
                  const configured = isConfiguredUrl(item.to)
                  return configured ? (
                    <a
                      key={item.label}
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onNavigate}
                      className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-sm font-medium text-muted transition hover:border-line/25 hover:bg-surface/40 hover:text-ink"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        {item.label}
                        <span className="mt-0.5 block text-[10px] font-normal uppercase tracking-[0.12em] text-muted/60">
                          Opens existing portfolio
                        </span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-muted/50" aria-hidden="true" />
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
                      className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-left text-sm font-medium text-muted transition hover:border-line/25 hover:bg-surface/40 hover:text-ink"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {item.label}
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
                      `flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'border-accent/30 bg-accent/10 text-ink'
                          : 'border-transparent text-muted hover:border-line/25 hover:bg-surface/40 hover:text-ink'
                      }`
                    }
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item.label}
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
                  </NavLink>
                )
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <div className="rounded-2xl border border-line/20 bg-page/30 p-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted/60">Contact</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 flex items-center gap-2 text-xs text-muted transition hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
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
                  className="ml-auto text-[11px] font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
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
