import { useId, useState } from 'react'
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  MapPin,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { CV_FILE_LABEL, CV_URL, SETUP_HINTS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { useSiteContent } from '../../context/SiteContentProvider'
import { SmartImage } from '../common/SmartImage'
import { StrandTicker } from '../common/StrandTicker'
import { buttonStyles } from '../common/Button'

const ROLES = [
  { label: 'MEP Engineer', ink: 'rgb(var(--accent))' },
  { label: 'BMS & ELV Engineer', ink: 'rgb(var(--accent-2))' },
  { label: 'Research Enthusiast', ink: 'rgb(var(--accent-3))' },
]

const STRAND_MARQUEE = [
  'MEP Engineering',
  'BMS & Controls',
  'HVAC Optimisation',
  'Building Automation',
  'Research & Writing',
  'Photography',
  'Web Apps',
  'Field Notes',
]

export function Hero() {
  const { toast } = useToast()
  const { settings } = useSiteContent()
  const reduceMotion = useReducedMotion()
  const [heroImageFailed, setHeroImageFailed] = useState(false)
  const sealId = useId().replace(/:/g, '')

  const heroImage = settings.heroImage || profile.heroImage
  const profileImage = settings.profileImage || profile.profileImage
  const heading = (settings.heroHeading || profile.firstName).trim()
  const description = settings.heroDescription || profile.shortBio

  // A one-word name is displayed as one word, with the second half in the
  // accent serif for the same editorial contrast as the two-line masthead.
  // Multi-word names still split into given name and surname lines.
  const words = heading.split(/\s+/)
  const isSingleWord = words.length === 1
  const nameFirst = isSingleWord
    ? heading.slice(0, Math.ceil(heading.length / 2))
    : words.slice(0, -1).join(' ')
  const nameLast = isSingleWord
    ? heading.slice(Math.ceil(heading.length / 2))
    : words[words.length - 1]

  const handleCv = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isConfiguredUrl(CV_URL)) return
    event.preventDefault()
    toast(SETUP_HINTS.cv, { title: 'CV not configured', tone: 'warning' })
  }

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      className="relative overflow-hidden border-b border-line/25"
      aria-label="Introduction"
    >
      {/* Paper grid + faint warm wash */}
      <div className="pointer-events-none absolute inset-0 blueprint opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-accent/[0.07] blur-3xl"
        aria-hidden="true"
      />
      {!heroImageFailed ? (
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          onError={() => setHeroImageFailed(true)}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] w-full object-cover object-[50%_38%] opacity-[0.16] [filter:grayscale(1)_sepia(0.45)_contrast(0.95)] [mask-image:linear-gradient(to_top,#000_0%,transparent_88%)]"
        />
      ) : null}

      <div className="shell relative">
        {/* Masthead strip */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-b border-line/30 py-3 font-grotesk text-[9px] font-semibold uppercase tracking-[0.22em] text-muted sm:text-[9.5px]">
          <span className="inline-flex items-center gap-2 text-ink/80">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Vol. 04 — Portfolio 2026
          </span>
          <span className="hidden md:inline">Three strands · one practice</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
            Riyadh · 24.7136° N, 46.6753° E
          </span>
        </div>

        <div className="grid gap-12 pb-12 pt-9 sm:pb-14 sm:pt-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-8 lg:pb-16 lg:pt-14">
          {/* Left: the cover story */}
          <div className="relative">
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
              <p className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
                Hello, I&apos;m <span className="text-accent">Eng.</span>
              </p>
              <span className="hidden h-px w-10 bg-line/40 sm:block" aria-hidden="true" />
              <span className="font-serif text-[19px] italic text-muted/80">
                building services specialist
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.07)}
              aria-label={heading}
              className="mt-3 font-display leading-[0.9] tracking-[-0.04em] text-ink"
            >
              {isSingleWord ? (
                <span className="block whitespace-nowrap text-[clamp(2.5rem,7vw,6.4rem)] font-semibold">
                  {nameFirst}
                  <span className="serif-accent text-accent">{nameLast}</span>
                </span>
              ) : (
                <>
                  <span className="block text-[clamp(3.9rem,9.2vw,8.2rem)] font-semibold">
                    {nameFirst}
                  </span>
                  <span className="serif-accent -mt-1 block pb-2 text-[clamp(4.4rem,10.6vw,9.5rem)] leading-[0.82] text-accent sm:pl-1">
                    {nameLast}
                  </span>
                </>
              )}
            </motion.h1>

            <motion.ul
              {...fadeUp(0.14)}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-ink/85 sm:text-[13px]"
            >
              {ROLES.map((role) => (
                <li key={role.label} className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: role.ink }}
                    aria-hidden="true"
                  />
                  {role.label}
                </li>
              ))}
            </motion.ul>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-5 max-w-[35rem] text-[14px] leading-7 text-muted sm:text-[15px]"
            >
              {description}
            </motion.p>

            <motion.div {...fadeUp(0.27)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a href="#strands" className={buttonStyles('primary', 'md', 'group')}>
                Explore the strands
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={CV_URL ?? '#'}
                download={isConfiguredUrl(CV_URL) ? true : undefined}
                onClick={handleCv}
                className={buttonStyles('ghost', 'md')}
                aria-disabled={!isConfiguredUrl(CV_URL)}
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                Download CV
                <span className="ml-0.5 font-grotesk text-[9px] font-medium uppercase tracking-[0.14em] text-muted/70">
                  {CV_FILE_LABEL}
                </span>
              </a>
              <a
                href="#about"
                className="group inline-flex items-center gap-1.5 font-grotesk text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-accent"
              >
                About me
                <ArrowRight
                  className="h-3.5 w-3.5 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Ledger of figures */}
            <motion.dl
              {...fadeUp(0.34)}
              className="mt-10 grid max-w-lg grid-cols-3 border-t border-line/30 pt-5"
            >
              {profile.stats.slice(0, 3).map((stat, index) => (
                <div
                  key={stat.label}
                  className={index === 0 ? 'pr-4' : 'border-l border-line/25 px-4 sm:px-5'}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink sm:text-[38px]">
                      {stat.value}
                    </span>
                    <span className="mt-2 block max-w-[9rem] font-grotesk text-[8.5px] font-medium uppercase leading-[1.55] tracking-[0.16em] text-muted sm:text-[9px]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right: the plate */}
          <motion.div
            {...fadeUp(0.16)}
            className="relative mx-auto w-full max-w-[440px] pb-8 pl-6 pr-2 sm:pl-10 sm:pr-6 lg:max-w-none lg:pl-8 lg:pr-4"
          >
            <div className="relative ml-auto w-[88%] max-w-[352px]">
              {/* Flat terracotta disc behind the portrait */}
              <div
                className="absolute -right-5 -top-5 h-[72%] w-[86%] rounded-full bg-accent sm:-right-8 sm:-top-7"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -left-5 h-24 w-24 rounded-full border border-line/30 sm:-left-8"
                aria-hidden="true"
              />

              {/* Portrait plate */}
              <div className="group relative overflow-hidden rounded-[8px] border border-line/35 bg-surface shadow-[12px_12px_0_rgba(var(--line)/0.82)]">
                <SmartImage
                  src={profileImage}
                  alt="Portrait of Eng. Sureshkumar in a business suit"
                  eager
                  className="aspect-[4/5] w-full"
                  imgClassName="object-cover object-top [filter:saturate(0.9)_contrast(1.03)_sepia(0.08)]"
                  fallbackLabel="Portrait not available"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,22,18,0.08)_0%,transparent_38%,rgba(26,22,18,0.72)_100%)]"
                  aria-hidden="true"
                />

                <span className="absolute left-3 top-3 rounded-full border border-[#f4efe6]/30 bg-[#1a1612]/65 px-2.5 py-1 font-grotesk text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#f4efe6] backdrop-blur">
                  Fig. 01 · Riyadh
                </span>
                <span className="absolute right-3 top-3 rounded-full border border-[#f4efe6]/25 bg-[#1a1612]/55 px-2.5 py-1 font-grotesk text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#f4efe6]/85 backdrop-blur">
                  SK / 26
                </span>

                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <span className="rounded-[6px] border border-[#f4efe6]/25 bg-[#f4efe6] px-3 py-2 text-[#1a1612] shadow-[3px_3px_0_#c8452b]">
                    <span className="block font-grotesk text-[7.5px] font-semibold uppercase tracking-[0.2em] text-[#1a1612]/60">
                      Critical system availability
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 font-display text-[17px] font-bold leading-none">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5f6b3a]" aria-hidden="true" />
                      99.5%+
                    </span>
                  </span>
                  <span className="hidden pb-1 text-right font-script text-[22px] leading-[0.95] text-[#fff8ec] drop-shadow-[0_1px_8px_rgba(20,15,10,0.65)] sm:block">
                    Learn · Innovate
                    <br />
                    Inspire
                  </span>
                </div>
              </div>

              {/* Circular print seal */}
              <div
                className="absolute -bottom-10 -left-16 grid h-[84px] w-[84px] place-items-center rounded-full border border-line/35 bg-surface shadow-[4px_4px_0_rgb(var(--accent))] sm:-left-24 sm:h-[118px] sm:w-[118px]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 120 120" className="h-full w-full motion-safe:animate-spin-slow">
                  <defs>
                    <path
                      id={`seal-${sealId}`}
                      d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                    />
                  </defs>
                  <text className="fill-ink font-grotesk text-[9.4px] font-semibold uppercase" style={{ letterSpacing: '2.4px' }}>
                    <textPath href={`#seal-${sealId}`}>
                      MEP Engineer · BMS Specialist · Research ·&nbsp;
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-serif text-[36px] italic leading-none text-accent">
                  *
                </span>
              </div>

              {/* Caption slip */}
              <div className="absolute -bottom-3 right-4 -rotate-2 rounded-[6px] border border-line/30 bg-surface px-3 py-1.5 font-grotesk text-[8.5px] font-semibold uppercase tracking-[0.18em] text-muted shadow-[3px_3px_0_rgba(var(--line)/0.65)] sm:right-6">
                Building Services · 2026
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ruled ticker */}
      <div className="relative border-t border-line/25 bg-surface/45">
        <StrandTicker items={STRAND_MARQUEE} className="py-3" slow />
      </div>
    </section>
  )
}
