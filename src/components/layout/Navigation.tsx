import { NavLink } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { navigationItems as navigation } from '../../lib/appMode'
import { SETUP_HINTS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { navIcons } from './navIcons'
import { cn } from '../../lib/utils'

export function Navigation({ className }: { className?: string }) {
  const { toast } = useToast()

  return (
    <nav aria-label="Primary" className={cn('flex items-center gap-0.5', className)}>
      {navigation.map((item) => {
        const Icon = navIcons[item.icon]

        if (item.external) {
          const configured = isConfiguredUrl(item.to)
          if (!configured) {
            return (
              <button
                key={item.label}
                type="button"
                className="nav-pill"
                data-active="false"
                onClick={() =>
                  toast(SETUP_HINTS.professional, {
                    title: 'Professional portfolio not configured',
                    tone: 'warning',
                  })
                }
              >
                <Icon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                {item.label}
              </button>
            )
          }

          return (
            <a
              key={item.label}
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-pill group"
              data-active="false"
              aria-label={`${item.label} — opens the existing portfolio in a new tab`}
            >
              <Icon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              {item.label}
              <ExternalLink
                className="h-2.5 w-2.5 opacity-50 transition group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>
          )
        }

        return (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === '/'}
            className="nav-pill"
          >
            {({ isActive }) => (
              <>
                <Icon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                {item.label}
                <span className="sr-only">{isActive ? ' (current page)' : ''}</span>
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
