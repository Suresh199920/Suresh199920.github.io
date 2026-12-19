import { camelize, snakeize } from '../lib/utils'
import { mergeSiteSettings } from '../lib/settings'
import { mergePreviewSections } from '../lib/previews'
import { localContent } from '../services/content'
import { isSupabaseConfigured, supabase } from '../services/supabase'
import {
  isLocalAdminMode,
  readLocalSocialLinks,
  writeLocalSocialLinks,
} from '../lib/localStudio'
import {
  previewSections as localPreviewSections,
  siteSettings as localSiteSettings,
  socialProfileLinks as localSocialLinks,
} from '../data/site'
import { adminCollections } from './config'
import type {
  AdminCollection,
  AdminMessage,
  AdminRow,
  AuditLog,
  CollectionCount,
  MediaFile,
  RecoveryStatus,
} from './types'
import type { PreviewSection, SiteSettings, SocialProfileLink } from '../types'

export const MEDIA_BUCKET = 'portfolio-media'
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024

export function getAdminClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env, then restart the dev server.',
    )
  }
  return supabase
}

export function notifyContentUpdated() {
  window.dispatchEvent(new Event('portfolio:content-changed'))
}

export function notifySiteUpdated() {
  window.dispatchEvent(new Event('portfolio:site-changed'))
}

export function notifyEverythingUpdated() {
  notifyContentUpdated()
  notifySiteUpdated()
}

export function errorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string' && error) return error
  return 'Something went wrong. Please try again.'
}

export async function checkAdminAccess(userId: string) {
  const client = getAdminClient()
  const { data, error } = await client
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) {
    if (error.code === '42P01') {
      throw new Error(
        'The admin_users table does not exist. Run supabase/schema.sql in the Supabase SQL editor.',
      )
    }
    throw new Error(error.message)
  }

  return Boolean(data)
}

export async function fetchRows(collection: AdminCollection): Promise<AdminRow[]> {
  const client = getAdminClient()
  const { data, error } = await client
    .from(collection.table)
    .select('*')
    .order(collection.orderBy, { ascending: collection.orderAscending ?? true })
    .limit(500)

  if (error) throw new Error(error.message)
  return camelize<AdminRow[]>(data ?? [])
}

export async function saveRow(
  collection: AdminCollection,
  values: AdminRow,
  mode: 'create' | 'edit',
  originalKey?: string,
) {
  const client = getAdminClient()
  const payload = snakeize<Record<string, unknown>>(values)

  delete payload.created_at
  delete payload.updated_at
  if (!collection.supportsSortOrder) delete payload.sort_order

  const key = String(values[collection.primaryKey] ?? '')
  if (!key) throw new Error(`${collection.primaryKey} is required.`)

  if (mode === 'create') {
    const { error } = await client.from(collection.table).insert(payload)
    if (error) throw new Error(error.message)
    await safeLogAudit('content_created', {
      table: collection.table,
      key,
    })
    return
  }

  const { error } = await client
    .from(collection.table)
    .update(payload)
    .eq(collection.primaryKey, originalKey ?? key)

  if (error) throw new Error(error.message)
  await safeLogAudit('content_updated', {
    table: collection.table,
    key: originalKey ?? key,
    published: Boolean(values[collection.publishField]),
  })
}

export async function deleteRow(collection: AdminCollection, key: string) {
  const client = getAdminClient()
  const { error } = await client
    .from(collection.table)
    .delete()
    .eq(collection.primaryKey, key)
  if (error) throw new Error(error.message)
  await safeLogAudit('content_deleted', { table: collection.table, key })
}

function starterPayload(collection: AdminCollection, item: AdminRow, index: number) {
  const payload = snakeize<Record<string, unknown>>({ ...item })
  delete payload.created_at
  delete payload.updated_at
  delete payload.sort_order

  if (collection.supportsSortOrder) payload.sort_order = index
  if (collection.slug === 'videos') {
    payload.is_visible = true
  } else {
    payload.published = true
  }
  return payload
}

export async function importStarterCollection(collection: AdminCollection) {
  const client = getAdminClient()
  const source = localContent[collection.localKey] as unknown as AdminRow[]
  if (!source.length) return 0

  const rows = source.map((item, index) => starterPayload(collection, item, index))
  const { error } = await client
    .from(collection.table)
    .upsert(rows, { onConflict: collection.primaryKey })

  if (error) throw new Error(error.message)
  await safeLogAudit('content_imported', {
    table: collection.table,
    count: rows.length,
  })
  return rows.length
}

export async function importStarterContent() {
  const counts: Record<string, number> = {}
  for (const collection of adminCollections) {
    counts[collection.slug] = await importStarterCollection(collection)
  }
  return counts
}

export async function fetchMessages(): Promise<AdminMessage[]> {
  const client = getAdminClient()
  const { data, error } = await client
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(300)

  if (error) throw new Error(error.message)
  return camelize<AdminMessage[]>(data ?? [])
}

export async function updateMessage(id: string, values: Partial<Pick<AdminMessage, 'isRead'>>) {
  const client = getAdminClient()
  const payload: Record<string, unknown> = {}
  if (typeof values.isRead === 'boolean') payload.is_read = values.isRead

  const { error } = await client.from('contact_messages').update(payload).eq('id', id)
  if (error) throw new Error(error.message)
  await safeLogAudit('message_updated', { id, isRead: values.isRead })
}

export async function deleteMessage(id: string) {
  const client = getAdminClient()
  const { error } = await client.from('contact_messages').delete().eq('id', id)
  if (error) throw new Error(error.message)
  await safeLogAudit('message_deleted', { id })
}

export async function countRows(
  table: string,
  filter?: { column: string; value: string | boolean },
) {
  const client = getAdminClient()
  let query = client.from(table).select('*', { count: 'exact', head: true })
  if (filter) query = query.eq(filter.column, filter.value)
  const { count, error } = await query
  if (error) throw new Error(error.message)
  return count ?? 0
}

export async function countUnreadMessages() {
  return countRows('contact_messages', { column: 'is_read', value: false })
}

export async function getCollectionCounts(collections: AdminCollection[]): Promise<CollectionCount[]> {
  const results = await Promise.all(
    collections.map(async (collection) => ({
      slug: collection.slug,
      label: collection.title,
      count: await countRows(collection.table),
    })),
  )
  return results
}

export async function listMedia(): Promise<MediaFile[]> {
  const client = getAdminClient()
  const { data, error } = await client.storage
    .from(MEDIA_BUCKET)
    .list('', { limit: 300, sortBy: { column: 'created_at', order: 'desc' } })

  if (error) throw new Error(error.message)

  return (data ?? []).map((file) => {
    const metadata = file.metadata as { size?: number; mimetype?: string } | null
    const { data: publicUrl } = client.storage
      .from(MEDIA_BUCKET)
      .getPublicUrl(file.name)

    return {
      name: file.name,
      id: file.id ?? null,
      createdAt: file.created_at ?? null,
      updatedAt: file.updated_at ?? null,
      size: typeof metadata?.size === 'number' ? metadata.size : null,
      mimeType: metadata?.mimetype ?? null,
      url: publicUrl.publicUrl,
    }
  })
}

export async function uploadMedia(file: File, prefix?: string) {
  const client = getAdminClient()

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('The file is larger than 20 MB. Compress it before uploading.')
  }

  const allowed =
    file.type.startsWith('image/') || file.type === 'application/pdf'
  if (!allowed) {
    throw new Error('Only images (JPEG, PNG, WebP, AVIF, GIF) and PDF files are allowed.')
  }

  const safeName =
    file.name
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'upload'

  const path = `${prefix ? `${prefix}-` : ''}${Date.now()}-${safeName}`
  const { error } = await client.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: '31536000',
    contentType: file.type || undefined,
    upsert: false,
  })

  if (error) throw new Error(error.message)
  await safeLogAudit('media_uploaded', {
    path,
    size: file.size,
    type: file.type,
  })
  return client.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl
}

export async function deleteMedia(name: string) {
  const client = getAdminClient()
  const { error } = await client.storage.from(MEDIA_BUCKET).remove([name])
  if (error) throw new Error(error.message)
  await safeLogAudit('media_deleted', { name })
}

export async function exportContent(collections: AdminCollection[]) {
  const result: Record<string, AdminRow[]> = {}
  for (const collection of collections) {
    result[collection.slug] = await fetchRows(collection)
  }
  return result
}

/* --------------------------------------------------------------------------
 * Homepage / site content
 * ------------------------------------------------------------------------ */

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const client = getAdminClient()
  const { data, error } = await client
    .from('site_settings')
    .select('*')
    .eq('id', 'site')
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
    ? mergeSiteSettings(localSiteSettings, camelize<Partial<SiteSettings>>(data))
    : localSiteSettings
}

export async function saveSiteSettings(settings: SiteSettings) {
  const client = getAdminClient()
  const payload = snakeize<Record<string, unknown>>({ ...settings, id: 'site' })
  delete payload.updated_at
  const { error } = await client
    .from('site_settings')
    .upsert(payload, { onConflict: 'id' })
  if (error) throw new Error(error.message)
  await safeLogAudit('site_settings_updated', { siteTitle: settings.siteTitle })
}

export async function fetchPreviewSections(): Promise<PreviewSection[]> {
  const client = getAdminClient()
  const { data, error } = await client
    .from('preview_sections')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw new Error(error.message)
  if (!data?.length) return localPreviewSections
  return mergePreviewSections(localPreviewSections, camelize<PreviewSection[]>(data))
}

export async function savePreviewSections(sections: PreviewSection[]) {
  const client = getAdminClient()
  const payload = sections.map((section, index) => {
    const row = snakeize<Record<string, unknown>>({
      ...section,
      sortOrder: section.sortOrder ?? index,
    })
    delete row.updated_at
    return row
  })

  const { error } = await client
    .from('preview_sections')
    .upsert(payload, { onConflict: 'id' })
  if (error) throw new Error(error.message)
  await safeLogAudit('preview_sections_updated', {
    ids: sections.map((section) => section.id),
    visible: sections.filter((section) => section.visible).length,
  })
}

export async function deletePreviewSection(id: string) {
  const client = getAdminClient()
  const { error } = await client.from('preview_sections').delete().eq('id', id)
  if (error) throw new Error(error.message)
  await safeLogAudit('preview_section_deleted', { id })
}

function bundledSocialLinks(): SocialProfileLink[] {
  return localSocialLinks.map((link) => ({ ...link }))
}

export async function fetchSocialLinks(): Promise<SocialProfileLink[]> {
  if (isLocalAdminMode) {
    return readLocalSocialLinks() ?? bundledSocialLinks()
  }
  const client = getAdminClient()
  const { data, error } = await client
    .from('social_links')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw new Error(error.message)
  if (!data?.length) return localSocialLinks
  return camelize<SocialProfileLink[]>(data)
}

export async function saveSocialLinks(links: SocialProfileLink[]) {
  if (isLocalAdminMode) {
    const merged = new Map<string, SocialProfileLink>(
      (readLocalSocialLinks() ?? bundledSocialLinks()).map((link) => [link.id, link]),
    )
    links.forEach((link, index) => {
      const existing = merged.get(link.id)
      merged.set(link.id, {
        ...existing,
        ...link,
        sortOrder: link.sortOrder ?? existing?.sortOrder ?? index,
      })
    })
    const next = Array.from(merged.values()).sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
    )
    writeLocalSocialLinks(next)
    return
  }
  const client = getAdminClient()
  const payload = links.map((link, index) => {
    const row = snakeize<Record<string, unknown>>({
      ...link,
      sortOrder: link.sortOrder ?? index,
    })
    delete row.updated_at
    return row
  })

  const { error } = await client
    .from('social_links')
    .upsert(payload, { onConflict: 'id' })
  if (error) throw new Error(error.message)
  await safeLogAudit('social_links_updated', {
    enabled: links.filter((link) => link.enabled).length,
  })
}

export async function deleteSocialLink(id: string) {
  if (isLocalAdminMode) {
    const current = readLocalSocialLinks() ?? bundledSocialLinks()
    writeLocalSocialLinks(current.filter((link) => link.id !== id))
    return
  }
  const client = getAdminClient()
  const { error } = await client.from('social_links').delete().eq('id', id)
  if (error) throw new Error(error.message)
  await safeLogAudit('social_link_deleted', { id })
}

export async function importStarterSiteContent() {
  if (isLocalAdminMode) {
    writeLocalSocialLinks(bundledSocialLinks())
    return {
      previews: localPreviewSections.length,
      social: localSocialLinks.length,
    }
  }
  const client = getAdminClient()

  const settingsPayload = snakeize<Record<string, unknown>>({
    ...localSiteSettings,
    id: 'site',
  })
  delete settingsPayload.updated_at

  const previewPayload = localPreviewSections.map((section, index) => {
    const row = snakeize<Record<string, unknown>>({
      ...section,
      sortOrder: section.sortOrder ?? index,
    })
    delete row.updated_at
    return row
  })

  const socialPayload = localSocialLinks.map((link, index) => {
    const row = snakeize<Record<string, unknown>>({
      ...link,
      sortOrder: link.sortOrder ?? index,
    })
    delete row.updated_at
    return row
  })

  const [settingsResult, previewResult, socialResult] = await Promise.all([
    client.from('site_settings').upsert(settingsPayload, { onConflict: 'id' }),
    client.from('preview_sections').upsert(previewPayload, { onConflict: 'id' }),
    client.from('social_links').upsert(socialPayload, { onConflict: 'id' }),
  ])

  const error =
    settingsResult.error?.message ??
    previewResult.error?.message ??
    socialResult.error?.message
  if (error) throw new Error(error)

  await safeLogAudit('site_content_imported', {
    previews: previewPayload.length,
    social: socialPayload.length,
  })

  return {
    previews: previewPayload.length,
    social: socialPayload.length,
  }
}

/* --------------------------------------------------------------------------
 * Audit log and security helpers
 * ------------------------------------------------------------------------ */

/**
 * Audit logging must never block or corrupt the operation it describes.
 * Failures (for example a project that has not run the latest schema) are
 * swallowed after being reported to the console without sensitive data.
 */
export async function safeLogAudit(
  action: string,
  detail: Record<string, unknown> = {},
) {
  try {
    await logAudit(action, detail)
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn(`Audit log skipped for "${action}":`, errorMessage(error))
    }
  }
}

export async function logAudit(
  action: string,
  detail: Record<string, unknown> = {},
) {
  const client = getAdminClient()
  const { error } = await client.rpc('log_audit', {
    action,
    detail,
  })
  if (error) throw new Error(error.message)
}

export async function fetchAuditLogs(limit = 100): Promise<AuditLog[]> {
  const client = getAdminClient()
  const { data, error } = await client
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw new Error(error.message)
  return camelize<AuditLog[]>(data ?? [])
}

export async function checkMfaAccess(): Promise<boolean> {
  const client = getAdminClient()
  const { data, error } = await client.rpc('has_admin_access')
  if (error) throw new Error(error.message)
  return data === true
}

export async function getRecoveryStatus(): Promise<RecoveryStatus> {
  const client = getAdminClient()
  const { data, error } = await client.rpc('recovery_code_status')
  if (error) throw new Error(error.message)
  const row = Array.isArray(data) ? data[0] : data
  return {
    total: Number(row?.total ?? 0),
    remaining: Number(row?.remaining ?? 0),
  }
}

export async function storeRecoveryCodes(codes: string[]): Promise<void> {
  const client = getAdminClient()
  const { error } = await client.rpc('set_recovery_codes', { codes })
  if (error) throw new Error(error.message)
}

export async function redeemRecoveryCode(code: string): Promise<boolean> {
  const client = getAdminClient()
  const { data, error } = await client.rpc('redeem_recovery_code', { code })
  if (error) throw new Error(error.message)
  return data === true
}
