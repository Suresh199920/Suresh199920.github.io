import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { AboutSection } from '../components/home/AboutSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { PortfolioShowcase } from '../components/home/PortfolioShowcase'
import { LaunchpadPreview } from '../components/home/LaunchpadPreview'
import { ProfessionalPreview } from '../components/home/ProfessionalPreview'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { Reveal } from '../components/common/Reveal'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { SITE_DESCRIPTION } from '../data/config'

export function Home() {
  useDocumentMeta({
    description: SITE_DESCRIPTION,
    path: '/',
  })

  return (
    <div className="pb-4">
      <Hero />
      <PortfolioShowcase />
      <AboutSection />
      <ServicesSection />
      <LaunchpadPreview />

      <section className="shell pt-16 sm:pt-20" aria-labelledby="professional-spotlight">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Professional side</p>
            <h2
              id="professional-spotlight"
              className="font-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              From the professional{' '}
              <span className="serif-accent text-gradient">record</span>
            </h2>
          </div>
          <Link
            to="/professional"
            className="inline-flex shrink-0 items-center gap-1.5 self-start pb-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-accent transition hover:gap-2.5 sm:self-auto"
          >
            03 / Open the professional page
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-5">
          <Reveal>
            <ProfessionalPreview />
          </Reveal>
          <Reveal delay={0.06}>
            <GalleryPreview />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
