import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import type { PreviewSection, SiteSettings } from '../../types'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn } from '../../lib/utils'
import { PREVIEW_ROUTES } from '../../lib/previews'
import {
  AdminBadge,
  AdminError,
  AdminLoading,
  AdminNotice,
  AdminPageHeader,
  ConfirmDialog,
} from '../components/AdminUI'
import {
  deletePreviewSection,
  errorMessage,
  fetchPreviewSections,
  fetchSiteSettings,
  importStarterSiteContent,
  notifyEverythingUpdated,
  savePreviewSections,
  saveSiteSettings,
} from '../services'

const inputClass = 'field'
const labelClass = 'text-[11px] font-semibold uppercase tracking-[0.12em] text-muted'
const MAX_HIGHLIGHTS = 6

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block space-y-1.5">
      <span className={labelClass}>{label}</span>
      {children}
      {hint ? <span className="block text-[11px] leading-5 text-muted/70">{hint}</span> : null}
    </label>
  )
}

function sameValue(a: unknown, b: unknown) {
  return JSON.stringify(a) === JSON.stringify(b)
}

export function SiteContentPage() {
  useDocumentMeta('Site content · Admin')

  const { toast } = useToast()
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [savedSettings, setSavedSettings] = useState<SiteSettings | null>(null)
  const [sections, setSections] = useState<PreviewSection[]>([])
  const [savedSections, setSavedSections] = useState<PreviewSection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [savingSettings, setSavingSettings] = useState(false)
  const [busySection, setBusySection] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PreviewSection | null>(null)
  const [restoreOpen, setRestoreOpen] = useState(false)
  const [restoring, setRestoring] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [nextSettings, nextSections] = await Promise.all([
        fetchSiteSettings(),
        fetchPreviewSections(),
      ])
      setSettings(nextSettings)
      setSavedSettings(nextSettings)
      setSections(nextSections)
      setSavedSections(nextSections)
    } catch (loadError) {
      setError(
        `${errorMessage(loadError)} — run supabase/schema.sql if the homepage tables do not exist yet.`,
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const settingsDirty = useMemo(
    () => Boolean(settings && savedSettings && !sameValue(settings, savedSettings)),
    [settings, savedSettings],
  )

  const updateSetting = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setSettings((current) => (current ? { ...current, [key]: value } : current))
  }

  const saveSettings = async () => {
    if (!settings) return
    setSavingSettings(true)
    try {
      await saveSiteSettings(settings)
      setSavedSettings(settings)
      notifyEverythingUpdated()
      toast('Homepage copy saved and live.', { tone: 'success', title: 'Saved' })
    } catch (saveError) {
      toast(errorMessage(saveError), { tone: 'warning', title: 'Save failed' })
    } finally {
      setSavingSettings(false)
    }
  }

  const updateSection = (id: string, patch: Partial<PreviewSection>) => {
    setSections((current) =>
      current.map((section) => (section.id === id ? { ...section, ...patch } : section)),
    )
  }

  const persistSection = async (id: string, patch?: Partial<PreviewSection>) => {
    setBusySection(id)
    try {
      const target = sections.map((section) =>
        section.id === id ? { ...section, ...patch } : section,
      )
      const section = target.find((item) => item.id === id)
      if (!section) throw new Error('Section not found.')
      await savePreviewSections([section])
      setSections(target)
      setSavedSections((current) =>
        current.map((item) => (item.id === id ? section : item)),
      )
      notifyEverythingUpdated()
      toast(`${section.name} updated.`, { tone: 'success', title: 'Saved' })
    } catch (saveError) {
      toast(errorMessage(saveError), { tone: 'warning', title: 'Save failed' })
    } finally {
      setBusySection(null)
    }
  }

  const removeSection = async () => {
    if (!deleteTarget) return
    setBusySection(deleteTarget.id)
    try {
      await deletePreviewSection(deleteTarget.id)
      setSections((current) => current.filter((item) => item.id !== deleteTarget.id))
      setSavedSections((current) => current.filter((item) => item.id !== deleteTarget.id))
      notifyEverythingUpdated()
      toast(`${deleteTarget.name} removed from the site.`, {
        tone: 'success',
        title: 'Section deleted',
      })
      setDeleteTarget(null)
    } catch (deleteError) {
      toast(errorMessage(deleteError), { tone: 'warning', title: 'Delete failed' })
    } finally {
      setBusySection(null)
    }
  }

  const restore = async () => {
    setRestoring(true)
    try {
      await importStarterSiteContent()
      setRestoreOpen(false)
      await load()
      notifyEverythingUpdated()
      toast('Bundled homepage content restored.', { tone: 'success', title: 'Restored' })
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
        title="Site content"
        description="Edit the homepage hero copy and the Professional preview page. Academic and Social open their full content pages; their card title, subtitle and highlights still drive the homepage cards."
        actions={
          <>
            <Link to="/" target="_blank" className={buttonStyles('ghost', 'sm')}>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Preview site
            </Link>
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

      {loading ? (
        <AdminLoading label="Loading homepage content…" />
      ) : (
        <>
          <section className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-ink">
                  Homepage copy
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Hero heading, description, images and the footer note.
                </p>
              </div>
              <AdminBadge tone={settingsDirty ? 'warning' : 'success'}>
                {settingsDirty ? 'Unsaved changes' : 'Saved'}
              </AdminBadge>
            </div>

            {settings ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Site title">
                  <input
                    className={inputClass}
                    value={settings.siteTitle}
                    onChange={(event) => updateSetting('siteTitle', event.target.value)}
                  />
                </Field>
                <Field label="Hero heading">
                  <input
                    className={inputClass}
                    value={settings.heroHeading}
                    onChange={(event) => updateSetting('heroHeading', event.target.value)}
                  />
                </Field>
                <Field label="Hero description" hint="Shown under the name in the hero.">
                  <textarea
                    className={cn(inputClass, 'min-h-[92px]')}
                    value={settings.heroDescription}
                    onChange={(event) => updateSetting('heroDescription', event.target.value)}
                  />
                </Field>
                <Field label="Footer note">
                  <textarea
                    className={cn(inputClass, 'min-h-[92px]')}
                    value={settings.footerNote}
                    onChange={(event) => updateSetting('footerNote', event.target.value)}
                  />
                </Field>
                <Field label="Profile image URL">
                  <input
                    className={inputClass}
                    value={settings.profileImage}
                    onChange={(event) => updateSetting('profileImage', event.target.value)}
                    placeholder="/assets/images/profile.jpg"
                  />
                </Field>
                <Field label="Hero image URL">
                  <input
                    className={inputClass}
                    value={settings.heroImage}
                    onChange={(event) => updateSetting('heroImage', event.target.value)}
                    placeholder="/assets/backgrounds/hero.jpg"
                  />
                </Field>
              </div>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void saveSettings()}
                disabled={!settingsDirty || savingSettings}
                className={buttonStyles('primary', 'sm')}
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                {savingSettings ? 'Saving…' : 'Save homepage'}
              </button>
              <button
                type="button"
                onClick={() => setSettings(savedSettings)}
                disabled={!settingsDirty}
                className={buttonStyles('ghost', 'sm')}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Cancel
              </button>
              <Link to="/" target="_blank" className={buttonStyles('ghost', 'sm')}>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Preview homepage
              </Link>
            </div>
          </section>

          <div className="space-y-4">
            {sections.map((section) => (
              <SectionEditor
                key={section.id}
                section={section}
                saved={savedSections.find((item) => item.id === section.id)}
                busy={busySection === section.id}
                onChange={(patch) => updateSection(section.id, patch)}
                onSave={() => void persistSection(section.id)}
                onCancel={() => {
                  const original = savedSections.find((item) => item.id === section.id)
                  if (original) {
                    setSections((current) =>
                      current.map((item) => (item.id === section.id ? original : item)),
                    )
                  }
                }}
                onPublish={() => void persistSection(section.id, { visible: true })}
                onUnpublish={() => void persistSection(section.id, { visible: false })}
                onDelete={() => setDeleteTarget(section)}
              />
            ))}
            {!sections.length ? (
              <AdminNotice tone="warning" title="No preview sections">
                The homepage has no sections stored. Use Restore defaults to bring back
                Professional, Academic and Social.
              </AdminNotice>
            ) : null}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.name ?? 'section'}?`}
        description="The card disappears from the homepage and its page (/professional, /academic or /social) stops being available. You can bring it back with Restore defaults, but any copy you wrote for it will be lost."
        confirmLabel="Delete section"
        busy={Boolean(deleteTarget && busySection === deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void removeSection()}
      />

      <ConfirmDialog
        open={restoreOpen}
        title="Restore bundled homepage content?"
        description="This overwrites the homepage copy, all three dedicated preview pages and the bundled social links with the values from src/data/site.ts."
        confirmLabel="Restore defaults"
        tone="primary"
        busy={restoring}
        onCancel={() => setRestoreOpen(false)}
        onConfirm={() => void restore()}
      />
    </div>
  )
}

function SectionEditor({
  section,
  saved,
  busy,
  onChange,
  onSave,
  onCancel,
  onPublish,
  onUnpublish,
  onDelete,
}: {
  section: PreviewSection
  saved?: PreviewSection
  busy: boolean
  onChange: (patch: Partial<PreviewSection>) => void
  onSave: () => void
  onCancel: () => void
  onPublish: () => void
  onUnpublish: () => void
  onDelete: () => void
}) {
  const dirty = Boolean(saved && !sameValue(section, saved))

  const updateHighlight = (index: number, patch: Partial<PreviewSection['highlights'][number]>) => {
    onChange({
      highlights: section.highlights.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    })
  }

  const updateLink = (index: number, patch: Partial<PreviewSection['links'][number]>) => {
    onChange({
      links: section.links.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    })
  }

  return (
    <section className="glass rounded-2xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-base font-semibold text-ink">{section.name}</h2>
            <AdminBadge tone={section.visible ? 'success' : 'neutral'}>
              {section.visible ? 'Published' : 'Draft / hidden'}
            </AdminBadge>
            {dirty ? <AdminBadge tone="warning">Unsaved changes</AdminBadge> : null}
          </div>
          <p className="mt-0.5 text-xs text-muted">
            {section.visible
              ? 'Published — the homepage card and its dedicated page are live.'
              : 'Hidden — the homepage card and page are not public until you publish.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {section.visible ? (
            <button type="button" onClick={onUnpublish} disabled={busy} className={buttonStyles('ghost', 'sm')}>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              Unpublish
            </button>
          ) : (
            <button type="button" onClick={onPublish} disabled={busy} className={buttonStyles('primary', 'sm')}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Publish
            </button>
          )}
          <button type="button" onClick={onDelete} disabled={busy} className={cn(buttonStyles('ghost', 'sm'), 'hover:border-red-400/40 hover:text-red-300')}>
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Card title">
          <input
            className={inputClass}
            value={section.name}
            onChange={(event) => onChange({ name: event.target.value })}
          />
        </Field>
        <Field label="Card subtitle">
          <input
            className={inputClass}
            value={section.subtitle}
            onChange={(event) => onChange({ subtitle: event.target.value })}
          />
        </Field>
        <Field
          label="Page title"
          hint="Heading at the top of the dedicated page, e.g. Academic Portfolio."
        >
          <input
            className={inputClass}
            value={section.pageTitle ?? ''}
            onChange={(event) => onChange({ pageTitle: event.target.value })}
            placeholder="Professional Portfolio"
          />
        </Field>
        <Field label="Page subtitle" hint="Shown under the page heading.">
          <input
            className={inputClass}
            value={section.pageSubtitle ?? ''}
            onChange={(event) => onChange({ pageSubtitle: event.target.value })}
            placeholder="Career and Engineering Portfolio"
          />
        </Field>
        <Field
          label="Preview URL"
          hint="Website shown inside the Professional iframe: an external https:// address, or an internal embed path such as /academic/portfolio?embed=1."
        >
          <input
            className={inputClass}
            value={section.url ?? ''}
            onChange={(event) => onChange({ url: event.target.value.trim() || null })}
            placeholder="https://example.com or /academic/portfolio?embed=1"
          />
        </Field>
        <Field label="Card image URL">
          <input
            className={inputClass}
            value={section.image}
            onChange={(event) => onChange({ image: event.target.value })}
            placeholder="/assets/backgrounds/professional.jpg"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field
            label="About this section"
            hint={`${section.introduction.trim().split(/\s+/).filter(Boolean).length} words — a few sentences, roughly 40 to 120 words.`}
          >
            <textarea
              className={cn(inputClass, 'min-h-[128px]')}
              value={section.introduction}
              onChange={(event) => onChange({ introduction: event.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line/20 bg-page/35 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Highlights — intro page
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  highlights: [...section.highlights, { title: '', description: '' }],
                })
              }
              disabled={section.highlights.length >= MAX_HIGHLIGHTS}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              Add
            </button>
          </div>

          <p className="mt-1 text-[10.5px] leading-5 text-muted/65">
            {section.highlights.length} of {MAX_HIGHLIGHTS} — the page shows up to six
            highlight cards under the introduction.
          </p>

          <div className="mt-3 space-y-2.5">
            {section.highlights.map((highlight, index) => (
              <div key={index} className="rounded-xl border border-line/20 bg-page/40 p-2.5">
                <div className="flex items-center gap-2">
                  <input
                    className={cn(inputClass, 'py-1.5 text-[12px]')}
                    value={highlight.title}
                    placeholder="Highlight title"
                    onChange={(event) => updateHighlight(index, { title: event.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        highlights: section.highlights.filter((_, itemIndex) => itemIndex !== index),
                      })
                    }
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-red-300"
                    aria-label={`Remove highlight ${index + 1}`}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <textarea
                  className={cn(inputClass, 'mt-2 min-h-[54px] py-1.5 text-[12px]')}
                  value={highlight.description}
                  placeholder="One sentence of detail"
                  onChange={(event) =>
                    updateHighlight(index, { description: event.target.value })
                  }
                />
              </div>
            ))}
            {!section.highlights.length ? (
              <p className="text-[11px] text-muted/70">No highlights yet.</p>
            ) : null}
          </div>
        </div>

        <div className="rounded-2xl border border-line/20 bg-page/35 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Related links
            </h3>
            <button
              type="button"
              onClick={() => onChange({ links: [...section.links, { label: '', url: null }] })}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-accent"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              Add
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {section.links.map((link, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  className={cn(inputClass, 'py-1.5 text-[12px]')}
                  value={link.label}
                  placeholder="Label"
                  onChange={(event) => updateLink(index, { label: event.target.value })}
                />
                <input
                  className={cn(inputClass, 'py-1.5 text-[12px]')}
                  value={link.url ?? ''}
                  placeholder="https://…"
                  onChange={(event) =>
                    updateLink(index, { url: event.target.value.trim() || null })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      links: section.links.filter((_, itemIndex) => itemIndex !== index),
                    })
                  }
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-red-300"
                  aria-label={`Remove link ${index + 1}`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
            {!section.links.length ? (
              <p className="text-[11px] text-muted/70">No related links yet.</p>
            ) : null}
          </div>

          <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-5 text-muted/65">
            <ImageIcon className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            Links without a real URL are hidden on the public page rather than shown
            broken.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onSave} disabled={!dirty || busy} className={buttonStyles('primary', 'sm')}>
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          {busy ? 'Saving…' : 'Save section'}
        </button>
        <button type="button" onClick={onCancel} disabled={!dirty || busy} className={buttonStyles('ghost', 'sm')}>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Cancel
        </button>
        {section.visible ? (
          <Link
            to={PREVIEW_ROUTES[section.id]}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles('ghost', 'sm')}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Preview page
          </Link>
        ) : null}
      </div>
    </section>
  )
}
