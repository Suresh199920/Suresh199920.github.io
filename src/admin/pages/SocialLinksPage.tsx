import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import type { SocialPlatform, SocialProfileLink } from '../../types'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, isConfiguredUrl } from '../../lib/utils'
import { isLocalAdminMode } from '../../lib/localStudio'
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
} from '../../components/common/BrandIcons'
import {
  AdminBadge,
  AdminError,
  AdminLoading,
  AdminNotice,
  AdminPageHeader,
  ConfirmDialog,
} from '../components/AdminUI'
import {
  deleteSocialLink,
  errorMessage,
  fetchSocialLinks,
  importStarterSiteContent,
  notifyEverythingUpdated,
  saveSocialLinks,
} from '../services'

const PLATFORMS: Array<{ value: SocialPlatform; label: string; icon: typeof LinkedInIcon }> = [
  { value: 'youtube', label: 'YouTube', icon: YouTubeIcon },
  { value: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon },
  { value: 'github', label: 'GitHub', icon: GitHubIcon },
  { value: 'instagram', label: 'Instagram', icon: InstagramIcon },
  { value: 'facebook', label: 'Facebook', icon: FacebookIcon },
  { value: 'threads', label: 'Threads', icon: ThreadsIcon },
  { value: 'x', label: 'X (Twitter)', icon: XIcon },
  { value: 'tiktok', label: 'TikTok', icon: TikTokIcon },
  { value: 'telegram', label: 'Telegram', icon: TelegramIcon },
]

const inputClass = 'field'

function labelClass() {
  return 'text-[11px] font-semibold uppercase tracking-[0.12em] text-muted'
}

function newLink(): SocialProfileLink {
  return {
    id: `link-${Date.now().toString(36)}`,
    platform: 'youtube',
    label: 'New link',
    url: null,
    enabled: false,
    handle: '',
  }
}

export function SocialLinksPage() {
  useDocumentMeta('Social links · Admin')

  const { toast } = useToast()
  const [links, setLinks] = useState<SocialProfileLink[]>([])
  const [saved, setSaved] = useState<SocialProfileLink[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SocialProfileLink | null>(null)
  const [restoreOpen, setRestoreOpen] = useState(false)
  const [restoring, setRestoring] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const rows = await fetchSocialLinks()
      setLinks(rows)
      setSaved(rows)
    } catch (loadError) {
      setError(
        `${errorMessage(loadError)} — run supabase/schema.sql if the social_links table does not exist yet.`,
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const dirty = useMemo(() => JSON.stringify(links) !== JSON.stringify(saved), [links, saved])

  const update = (id: string, patch: Partial<SocialProfileLink>) => {
    setLinks((current) => current.map((link) => (link.id === id ? { ...link, ...patch } : link)))
  }

  const saveAll = async () => {
    setSaving(true)
    try {
      await saveSocialLinks(links)
      setSaved(links)
      notifyEverythingUpdated()
      toast('Social links saved. Enabled links appear in the header, footer and menu.', {
        tone: 'success',
        title: 'Saved',
      })
    } catch (saveError) {
      toast(errorMessage(saveError), { tone: 'warning', title: 'Save failed' })
    } finally {
      setSaving(false)
    }
  }

  const persistOne = async (id: string, patch: Partial<SocialProfileLink>) => {
    setBusyId(id)
    try {
      const next = links.map((link) => (link.id === id ? { ...link, ...patch } : link))
      const target = next.find((link) => link.id === id)
      if (!target) throw new Error('Link not found.')
      await saveSocialLinks([target])
      setLinks(next)
      setSaved((current) => current.map((link) => (link.id === id ? target : link)))
      notifyEverythingUpdated()
      toast(
        patch.enabled === true
          ? `${target.label} published.`
          : patch.enabled === false
            ? `${target.label} hidden from the public site.`
            : `${target.label} saved.`,
        { tone: 'success', title: 'Saved' },
      )
    } catch (saveError) {
      toast(errorMessage(saveError), { tone: 'warning', title: 'Save failed' })
    } finally {
      setBusyId(null)
    }
  }

  const remove = async () => {
    if (!deleteTarget) return
    setBusyId(deleteTarget.id)
    try {
      await deleteSocialLink(deleteTarget.id)
      setLinks((current) => current.filter((link) => link.id !== deleteTarget.id))
      setSaved((current) => current.filter((link) => link.id !== deleteTarget.id))
      notifyEverythingUpdated()
      toast(`${deleteTarget.label} deleted.`, { tone: 'success', title: 'Deleted' })
      setDeleteTarget(null)
    } catch (deleteError) {
      toast(errorMessage(deleteError), { tone: 'warning', title: 'Delete failed' })
    } finally {
      setBusyId(null)
    }
  }

  const restore = async () => {
    setRestoring(true)
    try {
      await importStarterSiteContent()
      setRestoreOpen(false)
      await load()
      notifyEverythingUpdated()
      toast('Bundled social links restored.', { tone: 'success', title: 'Restored' })
    } catch (restoreError) {
      toast(errorMessage(restoreError), { tone: 'warning', title: 'Restore failed' })
    } finally {
      setRestoring(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Website"
        title="Social links"
        description="Manage the official YouTube, LinkedIn, GitHub, Instagram, Facebook, X (Twitter), TikTok and Telegram profiles. Each link keeps its authentic brand mark and opens in a new tab. Add a real profile URL and publish to show it on the public site."
        actions={
          <>
            <button type="button" onClick={() => setRestoreOpen(true)} className={buttonStyles('ghost', 'sm')}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restore defaults
            </button>
            <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
              <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
              Refresh
            </button>
          </>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      {isLocalAdminMode ? (
        <AdminNotice tone="info" title="Local studio mode">
          Supabase is not configured, so these edits are stored in this browser only and
          appear immediately on the local site. Connect Supabase to make them permanent
          and visible to other visitors.
        </AdminNotice>
      ) : null}

      {loading ? (
        <AdminLoading label="Loading social links…" />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              {links.filter((link) => link.enabled).length} of {links.length} links enabled
              {dirty ? ' — you have unsaved edits.' : '.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLinks((current) => [...current, newLink()])}
                className={buttonStyles('ghost', 'sm')}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add link
              </button>
              <button
                type="button"
                onClick={() => void saveAll()}
                disabled={!dirty || saving}
                className={buttonStyles('primary', 'sm')}
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                {saving ? 'Saving…' : 'Save all'}
              </button>
              <button
                type="button"
                onClick={() => setLinks(saved)}
                disabled={!dirty || saving}
                className={buttonStyles('ghost', 'sm')}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Cancel
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {links.map((link) => {
              const platform =
                PLATFORMS.find((item) => item.value === link.platform) ?? PLATFORMS[0]
              const Icon = platform.icon
              const configured = isConfiguredUrl(link.url)

              return (
                <section key={link.id} className="glass rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-wrap items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line/25 bg-page/50">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-sm font-semibold text-ink">
                          {link.label || platform.label}
                        </h2>
                        <AdminBadge tone={link.enabled && configured ? 'success' : link.enabled ? 'warning' : 'neutral'}>
                          {link.enabled ? (configured ? 'Published' : 'Missing URL') : 'Hidden'}
                        </AdminBadge>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-muted">
                        {configured ? link.url : 'No usable URL yet — this link stays hidden on the public site.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {configured ? (
                        <a
                          href={link.url ?? '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonStyles('ghost', 'sm')}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Preview
                        </a>
                      ) : null}
                      {link.enabled ? (
                        <button
                          type="button"
                          onClick={() => void persistOne(link.id, { enabled: false })}
                          disabled={busyId === link.id}
                          className={buttonStyles('ghost', 'sm')}
                        >
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Unpublish
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void persistOne(link.id, { enabled: true })}
                          disabled={busyId === link.id || !configured}
                          className={buttonStyles('primary', 'sm')}
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Publish
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(link)}
                        disabled={busyId === link.id}
                        className={cn(buttonStyles('ghost', 'sm'), 'hover:border-red-400/40 hover:text-red-300')}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <label className="block space-y-1.5">
                      <span className={labelClass()}>Platform</span>
                      <select
                        className={inputClass}
                        value={link.platform}
                        onChange={(event) =>
                          update(link.id, {
                            platform: event.target.value as SocialPlatform,
                          })
                        }
                      >
                        {PLATFORMS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className={labelClass()}>Label</span>
                      <input
                        className={inputClass}
                        value={link.label}
                        onChange={(event) => update(link.id, { label: event.target.value })}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className={labelClass()}>Handle</span>
                      <input
                        className={inputClass}
                        value={link.handle}
                        onChange={(event) => update(link.id, { handle: event.target.value })}
                        placeholder="e.g. Suresh199920"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className={labelClass()}>Public URL</span>
                      <input
                        className={inputClass}
                        value={link.url ?? ''}
                        onChange={(event) =>
                          update(link.id, { url: event.target.value.trim() || null })
                        }
                        placeholder="https://…"
                      />
                    </label>
                  </div>
                </section>
              )
            })}

            {!links.length ? (
              <AdminNotice tone="warning" title="No social links">
                Add a link, or restore the bundled defaults, to show official brand icons on
                the site.
              </AdminNotice>
            ) : null}
          </div>

          <AdminNotice tone="info" title="Authentic brand marks only">
            The YouTube, LinkedIn, GitHub, Instagram, Facebook, X, TikTok and Telegram
            marks are drawn locally so they do not depend on third-party scripts. Only
            enter the real profile URLs you own — never guess a handle.
          </AdminNotice>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.label ?? 'link'}?`}
        description="The link is removed from the database and disappears from the header, footer and mobile menu. This cannot be undone except by restoring defaults."
        confirmLabel="Delete link"
        busy={Boolean(deleteTarget && busyId === deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void remove()}
      />

      <ConfirmDialog
        open={restoreOpen}
        title="Restore bundled social links?"
        description={
          isLocalAdminMode
            ? 'This resets the locally stored social links to the bundled defaults. Any URLs you added in this browser are replaced.'
            : 'This overwrites the homepage settings, preview sections and social links with the bundled defaults, including the unconfigured YouTube URL.'
        }
        confirmLabel="Restore defaults"
        tone="primary"
        busy={restoring}
        onCancel={() => setRestoreOpen(false)}
        onConfirm={() => void restore()}
      />
    </div>
  )
}
