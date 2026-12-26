import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ClipboardCheck,
  Cpu,
  Gauge,
  Layers,
} from 'lucide-react'
import { buttonStyles } from '../common/Button'
import { Reveal } from '../common/Reveal'

const services = [
  {
    icon: Cpu,
    title: 'BMS & Controls Engineering',
    text: 'Metasys / FX configuration, graphics, alarm and trend management, control-sequence review and integrations across HVAC, lighting, fire alarm, access control and energy metering.',
    tags: ['Metasys / FX', 'BACnet · Modbus · KNX', 'Alarm & trend review'],
  },
  {
    icon: Gauge,
    title: 'HVAC & Energy Optimisation',
    text: 'Chiller, VFD and air-side optimisation supported by trend analysis, setpoint and sequencing reviews, energy KPIs and practical reporting for operators.',
    tags: ['Chiller plants', 'VFD optimisation', 'KPI reporting'],
  },
  {
    icon: Layers,
    title: 'MEP & ELV Coordination',
    text: 'Coordinating mechanical, electrical, plumbing, fire and extra-low-voltage services, reviewing vendor submittals, as-built drawings and technical documentation.',
    tags: ['Coordination', 'Submittals', 'As-builts'],
  },
  {
    icon: ClipboardCheck,
    title: 'Commissioning & Handover',
    text: 'Testing and commissioning support, point-to-point checks, alarm schedules, backups, handover documentation and practical training for maintenance teams.',
    tags: ['T&C support', 'Handover docs', 'Operator training'],
  },
]

export function ServicesSection() {
  return (
    <section
      id="services"
      className="shell scroll-mt-[96px] pt-16 sm:pt-20"
      aria-labelledby="services-heading"
    >
      <Reveal>
        <div className="flex flex-col gap-5 border-b-2 border-ink pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Engagement areas</p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              Where I can <span className="serif-accent text-gradient">help</span>
            </h2>
          </div>
          <p className="max-w-sm text-[12px] leading-6 text-muted md:pb-1.5 md:text-right">
            Four areas drawn from day-to-day building services practice — from controls
            configuration and energy reviews to coordination and handover.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <Reveal key={service.title} delay={index * 0.05} className="h-full">
              <article className="glass card-lift flex h-full flex-col rounded-[10px] p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-muted/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[16px] font-semibold leading-6 tracking-[-0.01em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{service.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-line/25 bg-page/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.06em] text-muted/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <div className="mt-5 flex flex-col gap-3 rounded-[10px] border border-line/20 bg-surface/40 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-[11.5px] leading-5 text-muted">
            <span className="font-semibold text-ink">Open to MEP and building services roles across the GCC.</span>{' '}
            Have a project, role or technical challenge in mind? Send a short note and I will reply by email.
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link to="/contact" className={buttonStyles('primary', 'sm')}>
              Start a conversation
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link to="/professional" className={buttonStyles('ghost', 'sm')}>
              View the professional record
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
