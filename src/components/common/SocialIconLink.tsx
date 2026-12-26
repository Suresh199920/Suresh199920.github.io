import { Globe2, Mail, Phone } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import type { SocialIcon, SocialLink } from '../../types'
import { cn, isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { SETUP_HINTS } from '../../data/config'
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TelegramIcon,
  ThreadsIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from './BrandIcons'

const icons: Record<SocialIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  threads: ThreadsIcon,
  x: XIcon,
  tiktok: TikTokIcon,
  telegram: TelegramIcon,
  mail: Mail,
  globe: Globe2,
  phone: Phone,
}

const hints: Record<string, string> = {
  linkedin: SETUP_HINTS.linkedin,
  github: SETUP_HINTS.github,
  youtube: SETUP_HINTS.youtubeChannel,
}

interface SocialIconLinkProps {
  link: SocialLink
  className?: string
  iconClassName?: string
  showHandle?: boolean
}

export function SocialIconLink({
  link,
  className,
  iconClassName,
  showHandle = false,
}: SocialIconLinkProps) {
  const { toast } = useToast()
  const Icon = icons[link.icon]
  const configured = isConfiguredUrl(link.href)
  const isMail = link.href?.startsWith('mailto:')

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full border border-line/30 bg-surface/30 text-muted transition hover:border-accent/55 hover:bg-accent/10 hover:text-ink',
    showHandle && 'h-auto w-auto justify-start px-3 py-2',
    className,
  )

  if (!configured) {
    return (
      <button
        type="button"
        className={classes}
        aria-label={`${link.label} — unavailable`}
        title={`${link.label} is not available yet`}
        onClick={() =>
          toast(link.setupHint ?? hints[link.id] ?? 'This profile is not available yet.', {
            title: `${link.label} unavailable`,
            tone: 'warning',
          })
        }
      >
        <Icon className={cn('h-4 w-4', iconClassName)} aria-hidden="true" />
        {showHandle ? (
          <span className="truncate text-xs font-medium">{link.label}</span>
        ) : null}
      </button>
    )
  }

  return (
    <a
      href={link.href ?? undefined}
      className={classes}
      aria-label={link.label}
      title={link.label}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      <Icon className={cn('h-4 w-4', iconClassName)} aria-hidden="true" />
      {showHandle ? (
        <span className="min-w-0">
          <span className="block truncate text-xs font-medium text-ink">{link.label}</span>
          <span className="block truncate text-[10px] text-muted">{link.handle}</span>
        </span>
      ) : null}
    </a>
  )
}
