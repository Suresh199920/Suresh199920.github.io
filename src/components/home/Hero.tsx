import { useState } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  BadgeCheck,
  MapPin,
  Play,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { CV_FILE_LABEL, CV_URL, SETUP_HINTS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { useSiteContent } from '../../context/SiteContentProvider'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'

export function Hero() {
  const { toast } = useToast()
  const { settings } = useSiteContent()
  const reduceMotion = useReducedMotion()
  const [heroImageFailed, setHeroImageFailed] = useState(false)

  const heroImage = settings.heroImage || profile.heroImage
  const profileImage = settings.profileImage || profile.profileImage
  const heading = settings.heroHeading || profile.firstName
  const description = settings.heroDescription || profile.shortBio

  const handleCv = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isConfiguredUrl(CV_URL)) return
    event.preventDefault()
    toast(SETUP_HINTS.cv, { title: 'CV not configured', tone: 'warning' })
  }

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section className="relative px-3 pt-4 sm:px-4 sm:pt-6 lg:px-6">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="noise relative overflow-hidden rounded-[26px] border border-line/30 bg-[#041730] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)]">
          {/* Hero photography — Riyadh skyline with a dusk treatment */}
          <div className="absolute inset-0" aria-hidden="true">
            {!heroImageFailed ? (
              <img
                src={heroImage}
                alt=""
                fetchPriority="high"
                decoding="async"
                onError={() => setHeroImageFailed(true)}
                className="h-full w-full object-cover object-[60%_45%] [filter:brightness(0.52)_saturate(1.15)_contrast(1.04)_hue-rotate(-6deg)]"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_70%_30%,#0b4d7a,transparent_60%),linear-gradient(140deg,#041730,#071d3d)]" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#03152F_0%,rgba(3,21,47,0.94)_30%,rgba(3,21,47,0.62)_55%,rgba(3,21,47,0.25)_78%,rgba(3,21,47,0.7)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,21,47,0.55)_0%,transparent_35%,rgba(3,21,47,0.5)_78%,#03152F_100%)]" />
            <div className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-[#00B7FF]/15 blur-3xl" />
            <div className="absolute inset-0 blueprint opacity-[0.18]" />
          </div>

          <div className="relative grid gap-4 px-5 pb-5 pt-6 sm:px-7 sm:pb-6 sm:pt-7 lg:grid-cols-[1.12fr_0.88fr] lg:gap-2 lg:px-9 lg:pb-7 lg:pt-7">
            {/* Left: introduction */}
            <div className="relative z-10 flex flex-col justify-center">
              <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
                <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-white/60">
                  Hello, I&apos;m
                </p>
                <span className="hidden h-px w-10 bg-gradient-to-r from-[#00B7FF] to-transparent sm:block" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur">
                  <MapPin className="h-3 w-3 text-[#7FE9FF]" aria-hidden="true" />
                  Riyadh, Saudi Arabia
                </span>
              </motion.div>

              <motion.h1
                {...fadeUp(0.08)}
                className="mt-3 font-display leading-[0.95] tracking-[-0.03em]"
              >
                <span className="block text-[15px] font-semibold uppercase tracking-[0.32em] text-white/70">
                  Eng.
                </span>
                <span className="text-gradient block text-[clamp(2.6rem,5.1vw,4.35rem)] font-extrabold">
                  {heading}
                </span>
              </motion.h1>

              <motion.p
                {...fadeUp(0.16)}
                className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold tracking-wide text-[#9FD8F5] sm:text-[13px]"
              >
                <span>MEP Engineer</span>
                <span className="text-white/25" aria-hidden="true">|</span>
                <span>BMS Specialist</span>
                <span className="text-white/25" aria-hidden="true">|</span>
                <span>Research Enthusiast</span>
              </motion.p>

              <motion.p
                {...fadeUp(0.24)}
                className="mt-3 max-w-[520px] text-[13px] leading-6 text-white/70 sm:text-sm"
              >
                {description}
              </motion.p>

              <motion.div {...fadeUp(0.32)} className="mt-5 flex flex-wrap items-center gap-2.5">
                <a href="#about" className={buttonStyles('primary', 'md', 'group')}>
                  About Me
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={CV_URL ?? '#'}
                  download={isConfiguredUrl(CV_URL) ? true : undefined}
                  onClick={handleCv}
                  className={buttonStyles(
                    'ghost',
                    'md',
                    'border-white/20 bg-white/[0.06] text-white hover:border-[#00B7FF]/60 hover:bg-white/[0.1]',
                  )}
                  aria-disabled={!isConfiguredUrl(CV_URL)}
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  Download CV
                  <span className="ml-1 hidden text-[10px] font-normal text-white/40 sm:inline">
                    {CV_FILE_LABEL}
                  </span>
                </a>
              </motion.div>

              <motion.div
                {...fadeUp(0.4)}
                className="mt-5 grid max-w-md grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-4"
              >
                {profile.stats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="px-3 first:pl-0">
                    <p className="font-display text-lg font-bold leading-none text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[9px] uppercase leading-4 tracking-[0.12em] text-white/45">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: portrait */}
            <motion.div
              {...fadeUp(0.2)}
              className="relative z-10 flex items-end justify-center lg:justify-end"
            >
              <div className="relative w-[248px] sm:w-[300px] lg:w-full lg:max-w-[335px]">
                <div className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-[30px] border border-[#00B7FF]/20" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-x-6 -top-3 h-28 rounded-t-full border-t border-[#A46BFF]/25 blur-[0.5px]" aria-hidden="true" />

                <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[26px] border border-[#7FE9FF]/25 bg-[#041a33]">
                  <SmartImage
                    src={profileImage}
                    alt="Portrait of Eng. Sureshkumar in a business suit"
                    eager
                    className="aspect-[4/4.6] w-full"
                    imgClassName="object-cover object-top [filter:saturate(0.96)_contrast(1.04)]"
                    fallbackLabel="Portrait not available"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,21,47,0.18)_0%,transparent_28%,rgba(3,21,47,0.16)_64%,#03152F_100%)]" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,transparent_40%,rgba(3,21,47,0.5)_100%)]" />

                  <div className="absolute left-3 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#03152F]/60 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur">
                    <BadgeCheck className="h-3 w-3 text-[#7FE9FF]" aria-hidden="true" />
                    BMS · HVAC
                  </div>
                </div>

                <div className="absolute -left-2 bottom-16 hidden rounded-xl border border-white/15 bg-[#03152F]/75 px-3 py-2 shadow-xl backdrop-blur-md sm:block">
                  <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    System availability
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">99.5%+</p>
                </div>

                <p className="absolute -bottom-1 right-1 font-script text-[22px] font-medium leading-none text-[#A9F2FF] drop-shadow-[0_0_14px_rgba(0,183,255,0.45)] sm:text-[26px]">
                  Learn · Innovate · Inspire
                </p>
              </div>
            </motion.div>
          </div>

          {/* Thin discipline strip */}
          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/10 bg-[#03152F]/50 px-5 py-2.5 text-[9px] uppercase tracking-[0.18em] text-white/40 backdrop-blur sm:px-9">
            <span className="flex items-center gap-1.5 text-[#7FE9FF]/80">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              Building services in practice
            </span>
            <span className="hidden sm:inline">Mechanical</span>
            <span className="hidden sm:inline">Electrical</span>
            <span className="hidden sm:inline">Plumbing</span>
            <span className="hidden sm:inline">Controls</span>
            <span className="ml-auto hidden md:inline">Riyadh · Saudi Arabia</span>
          </div>
        </div>
      </div>
    </section>
  )
}
