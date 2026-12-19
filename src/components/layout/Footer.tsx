import { Link } from 'react-router-dom'
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { footerNavigation } from '../../data/navigation'
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_MAP_URL,
  CONTACT_PHONE,
  SETUP_HINTS,
  SITE_YEAR,
} from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { toSocialLink } from '../../lib/social'
import { useToast } from '../../context/ToastProvider'
import { useSiteContent } from '../../context/SiteContentProvider'
import { Logo } from '../common/Logo'
import { SocialIconLink } from '../common/SocialIconLink'

export function Footer() {
  const { toast } = useToast()
  const { settings, social } = useSiteContent()
  const activeSocial = social.filter((link) => link.enabled).map(toSocialLink)

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-line/20 bg-page-2/60">
      <div className="pointer-events-none absolute inset-0 blueprint opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr_1.05fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[13px] leading-6 text-muted">
              {settings.footerNote ||
                'Building smarter, sustainable and connected spaces through mechanical engineering, building services and a research-led approach to operations.'}
            </p>
            <div className="mt-5 space-y-2.5 text-[12px]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                <span className="truncate">{CONTACT_EMAIL}</span>
              </a>
              <a
                href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <Phone className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                {CONTACT_PHONE}
              </a>
              <a
                href={CONTACT_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <MapPin className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                {CONTACT_LOCATION}
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerNavigation.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    isConfiguredUrl(item.to) ? (
                      <a
                        href={item.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[13px] text-muted transition hover:text-accent"
                      >
                        {item.label}
                        <ExternalLink
                          className="h-2.5 w-2.5 opacity-50 transition group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          toast(SETUP_HINTS.professional, {
                            title: 'Professional portfolio not configured',
                            tone: 'warning',
                          })
                        }
                        className="text-left text-[13px] text-muted transition hover:text-accent"
                      >
                        {item.label}
                      </button>
                    )
                  ) : (
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-[13px] text-muted transition hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Connect
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeSocial.map((link) => (
                <SocialIconLink
                  key={link.id}
                  link={link}
                  className="h-9 w-9"
                  iconClassName="h-5 w-5"
                />
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-line/20 bg-page/30 px-3.5 py-3">
              <p className="flex items-center gap-2 text-[11px] font-medium text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Based in Riyadh, Saudi Arabia
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-muted">
                Open to MEP and building services opportunities across the GCC.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-muted/80">
            © {SITE_YEAR} {settings.siteTitle}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden text-[10px] uppercase tracking-[0.16em] text-muted/50 sm:block">
              Engineering · Research · Photography
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition hover:text-accent"
            >
              Back to top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
