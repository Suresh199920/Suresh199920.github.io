import {
  BookOpen,
  Camera,
  Cpu,
  Lightbulb,
  Mountain,
  Plane,
  type LucideIcon,
} from 'lucide-react'
import { interests } from '../../data/social'

const icons: Record<string, LucideIcon> = {
  mountain: Mountain,
  camera: Camera,
  plane: Plane,
  cpu: Cpu,
  book: BookOpen,
  lightbulb: Lightbulb,
}

export function InterestsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {interests.map((interest, index) => {
        const Icon = icons[interest.icon] ?? Lightbulb
        return (
          <div
            key={interest.title}
            className="group glass rounded-[10px] p-4 transition hover:border-magenta/40 hover:shadow-[4px_4px_0_rgb(var(--accent-3))]"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/25 bg-page/40 text-magenta transition group-hover:border-magenta/40">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-[10px] font-semibold tracking-[0.16em] text-muted/30">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-3 font-display text-[13px] font-semibold text-ink">
              {interest.title}
            </h3>
            <p className="mt-1 text-[11px] leading-5 text-muted">{interest.description}</p>
          </div>
        )
      })}
    </div>
  )
}
