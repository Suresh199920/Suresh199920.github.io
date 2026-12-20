import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/common/BrandIcons'
import { PageHeader } from '../components/common/PageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { ContactForm } from '../components/contact/ContactForm'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useToast } from '../context/ToastProvider'
import { profile } from '../data/profile'
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_MAP_URL,
  CONTACT_PHONE,
  CONTACT_TIMEZONE,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../data/config'
import { isConfiguredUrl } from '../lib/utils'

const copyText = async (value: string) => {
  await navigator.clipboard.writeText(value)
}

export function Contact() {
  const { toast } = useToast()
  useDocumentMeta(
    'Contact',
    'Contact Eng. Sureshkumar for MEP, building services, BMS and research enquiries.',
  )

  const handleCopy = async (value: string, label: string) => {
    try {
      await copyText(value)
      toast(`${label} copied to the clipboard.`, { tone: 'success' })
    } catch {
      toast(`Could not copy the ${label.toLowerCase()}. Please select it manually.`, {
        tone: 'warning',
      })
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about{' '}
            <span className="text-gradient">building systems</span>
          </>
        }
        subtitle="For MEP and building services opportunities, BMS and HVAC discussions, research collaboration, or a photography question — use the details below or send a message."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        accent="cyan"
      >
        <span className="chip">
          <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
          {CONTACT_LOCATION}
        </span>
        <span className="chip">
          <Clock3 className="h-3 w-3 text-violet" aria-hidden="true" />
          {CONTACT_TIMEZONE}
        </span>
      </PageHeader>

      <div className="shell py-10 sm:py-12">
        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-4">
            <GlassCard className="p-5 sm:p-6" glow="cyan">
              <p className="eyebrow mb-2">Professional introduction</p>
              <h2 className="font-display text-xl font-bold leading-tight text-ink">
                MEP engineer, BMS specialist and research enthusiast.
              </h2>
              <p className="mt-3 text-[12px] leading-6 text-muted">
                I work where mechanical systems, controls and daily operations meet —
                currently working as a BMS & ELV Engineer in Riyadh with Johnson Controls
                Metasys/FX, plus earlier BMS operations experience in a 24/7 hospital facility.
                I am open to MEP and building services opportunities across the GCC, and
                always happy to discuss HVAC energy, building automation or research.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {profile.expertise.slice(0, 8).map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="glass flex items-start gap-3 rounded-2xl p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted/60">Email</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-1 block truncate text-[12px] font-medium text-ink transition hover:text-accent"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_EMAIL, 'Email address')}
                      className="inline-flex items-center gap-1 text-[9px] font-medium text-muted transition hover:text-accent"
                    >
                      <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                      Copy
                    </button>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-1 text-[9px] font-medium text-accent hover:underline"
                    >
                      Email now
                      <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass flex items-start gap-3 rounded-2xl p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-violet">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted/60">Phone</p>
                  <a
                    href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                    className="mt-1 block text-[12px] font-medium text-ink transition hover:text-accent"
                  >
                    {CONTACT_PHONE}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_PHONE, 'Phone number')}
                    className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-medium text-muted transition hover:text-accent"
                  >
                    <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                    Copy number
                  </button>
                </div>
              </div>

              <div className="glass flex items-start gap-3 rounded-2xl p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-magenta">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted/60">Location</p>
                  <a
                    href={CONTACT_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[12px] font-medium text-ink transition hover:text-accent"
                  >
                    {CONTACT_LOCATION}
                  </a>
                  <a
                    href={CONTACT_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-medium text-accent hover:underline"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="glass flex items-start gap-3 rounded-2xl p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                  <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted/60">
                    Availability
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-ink">
                    {profile.availability}
                  </p>
                  <p className="mt-1 text-[9px] text-muted/60">
                    24/7 facility experience · GCC mobility
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {isConfiguredUrl(LINKEDIN_URL) ? (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line/30 bg-surface/30 px-3.5 py-2 text-[11px] font-medium text-muted transition hover:border-accent/50 hover:text-ink"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              ) : null}
              {isConfiguredUrl(GITHUB_URL) ? (
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line/30 bg-surface/30 px-3.5 py-2 text-[11px] font-medium text-muted transition hover:border-accent/50 hover:text-ink"
                >
                  <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-line/30 bg-surface/30 px-3.5 py-2 text-[11px] font-medium text-muted transition hover:border-accent/50 hover:text-ink"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  )
}
