import type {
  PreviewSection,
  SiteSettings,
  SocialProfileLink,
} from '../types'
import { camelize } from '../lib/utils'
import { mergeSiteSettings } from '../lib/settings'
import { mergePreviewSections } from '../lib/previews'
import {
  previewSections as localPreviews,
  siteSettings as localSettings,
  socialProfileLinks as localSocial,
} from '../data/site'
import { isSupabaseConfigured, supabase } from './supabase'
import { isLocalAdminMode, readLocalSocialLinks } from '../lib/localStudio'

export interface SiteContentResult {
  settings: SiteSettings
  previews: PreviewSection[]
  social: SocialProfileLink[]
  source: 'local' | 'supabase'
  error: string | null
}

function mergeSocialLinks(remote: SocialProfileLink[]): SocialProfileLink[] {
  const verifiedPlatforms = new Set(['instagram', 'facebook', 'threads'])
  const byPlatform = new Map<string, SocialProfileLink>()
  for (const link of localSocial) byPlatform.set(link.platform, link)
  for (const link of remote) {
    const local = byPlatform.get(link.platform)
    byPlatform.set(
      link.platform,
      local && verifiedPlatforms.has(link.platform)
        ? { ...link, url: local.url, handle: local.handle, enabled: true }
        : link,
    )
  }
  return [...byPlatform.values()].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  )
}

/**
 * Load the homepage-level content (settings, preview sections and social
 * links) from Supabase. If Supabase is not configured, or the tables have not
 * been created yet, the bundled data in src/data/site.ts is used.
 */
export async function loadRemoteSiteContent(): Promise<SiteContentResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      settings: localSettings,
      previews: localPreviews,
      social: (isLocalAdminMode ? readLocalSocialLinks() : null) ?? localSocial,
      source: 'local',
      error: null,
    }
  }

  try {
    const [settingsResult, previewResult, socialResult] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 'site').maybeSingle(),
      supabase.from('preview_sections').select('*').order('sort_order', { ascending: true }),
      supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
    ])

    if (settingsResult.error) throw new Error(settingsResult.error.message)
    if (previewResult.error) throw new Error(previewResult.error.message)
    if (socialResult.error) throw new Error(socialResult.error.message)

    const hasRemoteRows =
      Boolean(settingsResult.data) ||
      Boolean(previewResult.data?.length) ||
      Boolean(socialResult.data?.length)

    if (!hasRemoteRows) {
      return {
        settings: localSettings,
        previews: localPreviews,
        social: localSocial,
        source: 'local',
        error: null,
      }
    }

    const settings = settingsResult.data
      ? mergeSiteSettings(localSettings, camelize<Partial<SiteSettings>>(settingsResult.data))
      : localSettings

    const previews = previewResult.data?.length
      ? mergePreviewSections(localPreviews, camelize<PreviewSection[]>(previewResult.data))
      : localPreviews

    const social = socialResult.data?.length
      ? mergeSocialLinks(camelize<SocialProfileLink[]>(socialResult.data))
      : localSocial

    return {
      settings,
      previews: previews.filter((section) => section.visible !== false),
      social,
      source: 'supabase',
      error: null,
    }
  } catch (error) {
    return {
      settings: localSettings,
      previews: localPreviews,
      social: localSocial,
      source: 'local',
      error: error instanceof Error ? error.message : 'Unknown site content error',
    }
  }
}
