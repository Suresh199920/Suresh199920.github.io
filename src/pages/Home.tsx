import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { AboutSection } from '../components/home/AboutSection'
import { PortfolioShowcase } from '../components/home/PortfolioShowcase'
import { LaunchpadPreview } from '../components/home/LaunchpadPreview'
import { ProfessionalPreview } from '../components/home/ProfessionalPreview'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { Reveal } from '../components/common/Reveal'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { SITE_DESCRIPTION } from '../data/config'

export function Home() {
  useDocumentMeta(undefined, SITE_DESCRIPTION)

  return (
    <div className="pb-4">
      <Hero />
      <PortfolioShowcase />
      <AboutSection />
      <LaunchpadPreview />

      <section className="shell pt-10 sm:pt-12" aria-labelledby="professional-spotlight">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-2">Professional side</p>
            <h2
              id="professional-spotlight"
              className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              From the professional record
            </h2>
          </div>
          <Link
            to="/professional"
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent transition hover:gap-2.5"
          >
            Open the professional page
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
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
