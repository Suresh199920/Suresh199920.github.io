import type { SocialIcon, SocialLink, SocialProfileLink } from '../types'

/** Adapt an admin-managed social profile link to the public icon component. */
export function toSocialLink(link: SocialProfileLink): SocialLink {
  return {
    id: link.id,
    label: link.label,
    href: link.enabled ? link.url : null,
    icon: link.platform as SocialIcon,
    handle: link.handle,
    setupHint: `${link.label} is not configured. Add the real URL in /admin → Social links.`,
  }
}
