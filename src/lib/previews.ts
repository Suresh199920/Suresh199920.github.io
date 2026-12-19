import type { PreviewSection, PreviewSectionId } from '../types'
import { isConfiguredUrl } from './utils'

/** Public route of each dedicated preview page. */
export const PREVIEW_ROUTES: Record<PreviewSectionId, string> = {
  professional: '/professional',
  academic: '/academic',
  social: '/social',
}

/**
 * Deeper pages used when an administrator has not supplied a separate site.
 * They are rendered inside the preview frame with `?embed=1`.
 */
export const INTERNAL_SITES: Partial<Record<PreviewSectionId, string>> = {
  academic: '/academic/portfolio',
  social: '/social/portfolio',
}

/** Strip the `embed` parameter so a link opens the page with full chrome. */
export function stripEmbed(url: string) {
  if (!url.startsWith('/')) return url
  const [pathAndQuery, hash] = url.split('#')
  const [path, query = ''] = pathAndQuery.split('?')
  const params = new URLSearchParams(query)
  params.delete('embed')
  const nextQuery = params.toString()
  return `${path}${nextQuery ? `?${nextQuery}` : ''}${hash ? `#${hash}` : ''}`
}

/** Add `embed=1` to an internal path so the frame gets a chrome-free page. */
export function withEmbed(url: string) {
  if (!url.startsWith('/')) return url
  const [pathAndQuery, hash] = url.split('#')
  const [path, query = ''] = pathAndQuery.split('?')
  const params = new URLSearchParams(query)
  params.set('embed', '1')
  return `${path}?${params.toString()}${hash ? `#${hash}` : ''}`
}

export interface PreviewSource {
  configured: boolean
  /** src for the iframe (internal URLs get `embed=1`). */
  src: string
  /** Address opened by “Open full website”, with full site chrome. */
  fullUrl: string | null
  external: boolean
}

/**
 * Resolve a section's configured URL for a page at `currentPath`.
 *
 * Older database rows may point Academic/Social at the preview page itself
 * (`/academic`), which would embed the page inside itself. In that case the
 * deeper content page is used instead of recursing.
 */
export function resolvePreviewSource(
  section: PreviewSection,
  currentPath: string,
): PreviewSource {
  if (!isConfiguredUrl(section.url)) {
    return { configured: false, src: '', fullUrl: null, external: false }
  }

  let target = section.url.trim()
  if (target.startsWith('/')) {
    const path = target.split('?')[0].split('#')[0]
    const fallback = INTERNAL_SITES[section.id]
    if (path === currentPath && fallback) target = `${fallback}?embed=1`
  }

  const fullUrl = target.startsWith('/') ? stripEmbed(target) : target
  return {
    configured: true,
    src: withEmbed(target),
    fullUrl,
    external: !fullUrl.startsWith('/'),
  }
}

/**
 * Merge database rows over the bundled defaults so a blank `page_title` (from
 * a row created before those columns existed) keeps the shipped copy.
 */
export function mergePreviewSections(
  local: PreviewSection[],
  remote: PreviewSection[] | null | undefined,
): PreviewSection[] {
  if (!remote?.length) return local

  const byId = new Map(local.map((section) => [section.id, section]))
  return remote.map((section) => {
    const base = byId.get(section.id)
    if (!base) return section
    return {
      ...base,
      ...section,
      pageTitle: section.pageTitle?.trim() ? section.pageTitle : base.pageTitle,
      pageSubtitle: section.pageSubtitle?.trim()
        ? section.pageSubtitle
        : base.pageSubtitle,
    }
  })
}
