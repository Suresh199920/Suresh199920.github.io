import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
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
import { buttonStyles } from '../common/Button'

export function Footer() {
  const { toast } = useToast()
  const { settings, social } = useSiteContent()
  const activeSocial = social.filter((link) => link.enabled).map(toSocialLink)

  return (
    <footer className="relative mt-16 overflow-hidden bg-[#1a1612] text-[#f4efe6]">
      {/* Terracotta spine */}
      <div className="h-[3px] w-full bg-[#c8452b]" aria-hidden="true" />

      {/* Blueprint grid in cream ink */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(244,239,230,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#c8452b]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        {/* Invitation band */}
        <div className="grid gap-8 border-b border-[#f4efe6]/12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2.5 font-grotesk text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#e98d72]">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Next page — start a conversation
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-[#f6f1e8]">
              Have a system that needs{' '}
              <span className="serif-accent text-[#e98d72]">tuning?</span>
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-md text-[13px] leading-7 text-[#f4efe6]/65">
              MEP and building-services roles, BMS and HVAC conversations, research
              collaboration or a photography question — the line is open.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className={buttonStyles('primary', 'md', 'btn-paper')}>
                Start a conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#f4efe6]/30 px-5 py-2.5 text-sm font-semibold text-[#f4efe6] transition duration-200 hover:border-[#f4efe6]/80 hover:bg-[#f4efe6]/10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email directly
              </a>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="relative z-10 grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.7fr_1.05fr]">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-sm text-[12.5px] leading-6 text-[#f4efe6]/60">
              {settings.footerNote ||
                'Building smarter, sustainable and connected spaces through mechanical engineering, building services and a research-led approach to operations.'}
            </p>
            <div className="mt-6 space-y-2.5 text-[12px]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 text-[#f4efe6]/75 transition hover:text-[#e98d72]"
              >
                <Mail className="h-3.5 w-3.5 text-[#e98d72]" aria-hidden="true" />
                <span className="truncate">{CONTACT_EMAIL}</span>
              </a>
              <a
                href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-[#f4efe6]/75 transition hover:text-[#e98d72]"
              >
                <Phone className="h-3.5 w-3.5 text-[#e98d72]" aria-hidden="true" />
                {CONTACT_PHONE}
              </a>
              <a
                href={CONTACT_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#f4efe6]/75 transition hover:text-[#e98d72]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#e98d72]" aria-hidden="true" />
                {CONTACT_LOCATION}
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-grotesk text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#f4efe6]/45">
              Contents
            </h2>
            <ul className="mt-4">
              {footerNavigation.map((item) => (
                <li key={item.label} className="border-b border-[#f4efe6]/10">
                  {item.external ? (
                    isConfiguredUrl(item.to) ? (
                      <a
                        href={item.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-2.5 text-[13px] text-[#f4efe6]/80 transition hover:text-[#e98d72]"
                      >
                        {item.label}
                        <ExternalLink className="h-3 w-3 opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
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
                        className="flex w-full items-center justify-between py-2.5 text-left text-[13px] text-[#f4efe6]/80 transition hover:text-[#e98d72]"
                      >
                        {item.label}
                      </button>
                    )
                  ) : (
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between py-2.5 text-[13px] text-[#f4efe6]/80 transition hover:text-[#e98d72]"
                    >
                      {item.label}
                      <ArrowRight
                        className="h-3 w-3 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-70"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-grotesk text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#f4efe6]/45">
              Connect
            </h2>
            {activeSocial.length ? (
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
            ) : (
              <p className="mt-4 text-[11px] text-[#f4efe6]/50">
                Social profiles are being verified.
              </p>
            )}
            <div className="mt-5 rounded-[8px] border border-[#f4efe6]/15 bg-[#f4efe6]/[0.04] px-4 py-4">
              <p className="flex items-center gap-2 text-[11.5px] font-medium text-[#f6f1e8]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a2b076] opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a2b076]" />
                </span>
                Based in Riyadh, Saudi Arabia
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-[#f4efe6]/55">
                Open to MEP and building services opportunities across the GCC.
              </p>
            </div>
            <p className="mt-4 font-serif text-[19px] italic text-[#e98d72]/90">
              Learn · Innovate · Inspire
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-4 border-t border-[#f4efe6]/12 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[#f4efe6]/50">
            © {SITE_YEAR} {settings.siteTitle}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden font-grotesk text-[9px] font-medium uppercase tracking-[0.2em] text-[#f4efe6]/40 md:block">
              Engineering · Research · Photography
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-grotesk text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#f4efe6]/75 transition hover:text-[#e98d72]"
            >
              Back to top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Ghost masthead, cropped at the baseline */}
      <div
        className="pointer-events-none relative z-0 -mb-[0.16em] select-none overflow-hidden text-center font-display text-[13.4vw] font-semibold leading-[0.78] tracking-[-0.04em]"
        style={{ color: 'rgba(244, 239, 230, 0.035)', WebkitTextStroke: `1px rgba(244, 239, 230, 0.09)` }}
        aria-hidden="true"
      >
        SURESHKUMAR
      </div>
    </footer>
  )
}
