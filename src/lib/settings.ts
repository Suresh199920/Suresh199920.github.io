import type { SiteSettings } from '../types'

/**
 * Merge a database row over the bundled defaults while ignoring blank values.
 * The schema creates the single settings row with empty strings so that it can
 * exist before the admin fills it in; blank values must not wipe the live site.
 */
export function mergeSiteSettings(
  base: SiteSettings,
  patch: Partial<SiteSettings> | null | undefined,
): SiteSettings {
  const merged = { ...base }
  if (!patch) return merged

  for (const key of Object.keys(patch) as Array<keyof SiteSettings>) {
    const value = patch[key]
    if (value === null || value === undefined) continue
    if (typeof value === 'string' && value.trim() === '') continue
    merged[key] = value as never
  }

  return merged
}
