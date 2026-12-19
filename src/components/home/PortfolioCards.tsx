import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, GraduationCap, Users } from 'lucide-react'
import { PROFESSIONAL_PORTFOLIO_URL, SETUP_HINTS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { SmartImage } from '../common/SmartImage'

interface CardDefinition {
  id: string
  title: string
  subtitle: string
  features: string[]
  image: string
  icon: typeof BriefcaseBusiness
  accent: string
  accentSoft: string
  to?: string
  external?: boolean
}

const cards: CardDefinition[] = [
  {
    id: 'professional',
    title: 'Professional',
    subtitle: 'Career and Engineering Portfolio',
    features: ['Experience & Skills', 'Projects & Achievements', 'Certifications'],
    image: '/assets/backgrounds/professional.jpg',
    icon: BriefcaseBusiness,
    accent: '#00B7FF',
    accentSoft: 'rgba(0,183,255,0.14)',
    to: PROFESSIONAL_PORTFOLIO_URL,
    external: true,
  },
  {
    id: 'academic',
    title: 'Academic',
    subtitle: 'Education and Research',
    features: ['Thesis & Research Papers', 'Publications', 'Academic Documents'],
    image: '/assets/academic/graduation.jpg',
    icon: GraduationCap,
    accent: '#A46BFF',
    accentSoft: 'rgba(147,59,255,0.16)',
    to: '/academic',
  },
  {
    id: 'social',
    title: 'Social',
    subtitle: 'Personal and Media',
    features: ['YouTube Channel', 'Photo Gallery', 'Blog & Interests'],
    image: '/assets/backgrounds/social.jpg',
    icon: Users,
    accent: '#F06BC4',
    accentSoft: 'rgba(240,46,172,0.15)',
    to: '/social',
  },
]

function CardBody({ card }: { card: CardDefinition }) {
  const Icon = card.icon
  return (
    <>
      <SmartImage
        src={card.image}
        alt=""
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover opacity-55 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        fallbackLabel=""
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(150deg, rgba(3,21,47,0.42) 0%, rgba(3,21,47,0.78) 45%, rgba(3,21,47,0.96) 100%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: card.accent }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 blueprint opacity-20" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <span
            className="grid h-10 w-10 place-items-center rounded-xl border backdrop-blur"
            style={{
              borderColor: `${card.accent}55`,
              background: card.accentSoft,
              color: card.accent,
              boxShadow: `0 0 26px -10px ${card.accent}`,
            }}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-white/40">
            {card.external ? 'External' : 'Section'}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              style={{ color: card.accent }}
              aria-hidden="true"
            />
          </span>
        </div>

        <div className="mt-5">
          <h3 className="font-display text-[23px] font-bold tracking-tight text-white">
            {card.title}
          </h3>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.13em] text-white/50">
            {card.subtitle}
          </p>

          <ul className="mt-3.5 space-y-1.5">
            {card.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-[12px] text-white/75">
                <span
                  className="h-1 w-1 shrink-0 rounded-full"
                  style={{ background: card.accent }}
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>

          <span
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-300 group-hover:gap-2.5"
            style={{
              borderColor: `${card.accent}45`,
              color: card.accent,
              background: card.accentSoft,
            }}
          >
            Explore More
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </>
  )
}

function CardShell({ card, children }: { card: CardDefinition; children: ReactNode }) {
  return (
    <div
      className="group relative min-h-[292px] overflow-hidden rounded-3xl border bg-[#041730] transition-all duration-500 hover:-translate-y-1 sm:min-h-[272px] lg:min-h-[252px]"
      style={{
        borderColor: `${card.accent}33`,
        boxShadow: `0 28px 60px -40px ${card.accent}66`,
      }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${card.accent}88, 0 0 45px -16px ${card.accent}` }}
        aria-hidden="true"
      />
    </div>
  )
}

export function PortfolioCards() {
  const { toast } = useToast()

  return (
    <section className="shell pt-8 sm:pt-10" aria-labelledby="explore-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">Explore the portfolio</p>
          <h2
            id="explore-heading"
            className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
          >
            Three spaces, one engineering practice
          </h2>
        </div>
        <p className="hidden max-w-sm text-[11px] leading-5 text-muted sm:block">
          Professional work lives on the existing portfolio. Academic research and
          personal media are built in here.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          if (card.external) {
            const configured = isConfiguredUrl(card.to)
            if (!configured) {
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() =>
                    toast(SETUP_HINTS.professional, {
                      title: 'Professional portfolio not configured',
                      tone: 'warning',
                    })
                  }
                  className="text-left"
                >
                  <CardShell card={card}>
                    <CardBody card={card} />
                  </CardShell>
                </button>
              )
            }
            return (
              <a
                key={card.id}
                href={card.to}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CardShell card={card}>
                  <CardBody card={card} />
                </CardShell>
              </a>
            )
          }

          return (
            <Link
              key={card.id}
              to={card.to ?? '/'}
            >
              <CardShell card={card}>
                <CardBody card={card} />
              </CardShell>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
