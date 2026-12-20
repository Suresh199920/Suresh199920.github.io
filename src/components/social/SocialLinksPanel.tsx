import { Share2 } from 'lucide-react'
import { useMemo } from 'react'
import { toSocialLink } from '../../lib/social'
import { useSiteContent } from '../../context/SiteContentProvider'
import { SocialIconLink } from '../common/SocialIconLink'
import { GlassCard } from '../common/GlassCard'
import { isConfiguredUrl } from '../../lib/utils'

export function SocialLinksPanel() {
  const { social } = useSiteContent()

  // Show every platform in the section; unconfigured profiles render as
  // clearly-labelled "not configured" buttons instead of invented links.
  const links = useMemo(() => social.map(toSocialLink), [social])
  const missing = links.filter((link) => !isConfiguredUrl(link.href)).length

  return (
    <GlassCard className="p-5" glow="cyan">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
          <Share2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="font-display text-sm font-semibold text-ink">Social media</h3>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted">
        Only verified profile links are activated. Missing profiles are shown as
        unconfigured rather than invented.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <SocialIconLink
            key={link.id}
            link={link}
            showHandle
            className="w-full justify-start rounded-xl py-2.5 text-left"
            iconClassName="h-6 w-6"
          />
        ))}
      </div>

      {missing > 0 ? (
        <p className="mt-3 text-[9px] leading-4 text-muted/55">
          {missing} link{missing === 1 ? '' : 's'} awaiting configuration in{' '}
          <code className="text-accent/70">/admin → Social links</code>.
        </p>
      ) : null}
    </GlassCard>
  )
}
