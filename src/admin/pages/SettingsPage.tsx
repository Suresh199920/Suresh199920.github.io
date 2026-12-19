import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Database,
  ExternalLink,
  FileJson,
  FolderOpen,
  LogOut,
  RefreshCw,
  ShieldCheck,
  UploadCloud,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn } from '../../lib/utils'
import {
  AdminBadge,
  AdminError,
  AdminLoading,
  AdminNotice,
  AdminPageHeader,
  ConfirmDialog,
} from '../components/AdminUI'
import { useAdminAuth } from '../AdminAuth'
import { adminCollections } from '../config'
import {
  MEDIA_BUCKET,
  errorMessage,
  exportContent,
  getCollectionCounts,
  importStarterContent,
  listMedia,
  notifyContentUpdated,
} from '../services'
import type { CollectionCount } from '../types'

export function SettingsPage() {
  useDocumentMeta('Settings · Admin')

  const { session, signOut } = useAdminAuth()
  const { toast } = useToast()
  const [counts, setCounts] = useState<CollectionCount[]>([])
  const [mediaCount, setMediaCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [importOpen, setImportOpen] = useState(false)
  const [importing, setImporting] = useState(false)
  const [exporting, setExporting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [nextCounts, media] = await Promise.all([
        getCollectionCounts(adminCollections),
        listMedia().catch(() => []),
      ])
      setCounts(nextCounts)
      setMediaCount(media.length)
    } catch (loadError) {
      setError(errorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const total = useMemo(
    () => counts.reduce((sum, item) => sum + item.count, 0),
    [counts],
  )

  const importAll = async () => {
    setImporting(true)
    try {
      const result = await importStarterContent()
      const imported = Object.values(result).reduce((sum, value) => sum + value, 0)
      toast(`${imported} records copied into Supabase.`, {
        tone: 'success',
        title: 'Starter content imported',
      })
      setImportOpen(false)
      await load()
      notifyContentUpdated()
    } catch (importError) {
      toast(errorMessage(importError), { tone: 'warning', title: 'Import failed' })
    } finally {
      setImporting(false)
    }
  }

  const exportJson = async () => {
    setExporting(true)
    try {
      const data = await exportContent(adminCollections)
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `portfolio-content-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
      toast('A JSON backup of all content tables was downloaded.', {
        tone: 'success',
        title: 'Export complete',
      })
    } catch (exportError) {
      toast(errorMessage(exportError), { tone: 'warning', title: 'Export failed' })
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="System"
        title="Settings & setup"
        description="Connection status, content maintenance and the security model behind the admin."
        actions={
          <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
            <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
            Refresh
          </button>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      {loading ? (
        <AdminLoading label="Checking the connection…" />
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-ink">Connection</h2>
                  <p className="mt-0.5 text-xs text-muted">Read-only environment details</p>
                </div>
                <AdminBadge tone="success">Connected</AdminBadge>
              </div>

              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-2.5">
                  <dt className="text-muted">Project URL</dt>
                  <dd className="max-w-[60%] truncate font-mono text-[11px] text-ink" title={import.meta.env.VITE_SUPABASE_URL}>
                    {import.meta.env.VITE_SUPABASE_URL || '—'}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-2.5">
                  <dt className="text-muted">Signed in as</dt>
                  <dd className="truncate text-ink">{session?.user.email ?? '—'}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-2.5">
                  <dt className="text-muted">Content records</dt>
                  <dd className="text-ink">{total}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-2.5">
                  <dt className="text-muted">Media files</dt>
                  <dd className="text-ink">{mediaCount}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-muted">Storage bucket</dt>
                  <dd className="font-mono text-[11px] text-ink">{MEDIA_BUCKET}</dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="https://supabase.com/dashboard"
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles('ghost', 'sm')}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Supabase dashboard
                </a>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className={cn(buttonStyles('ghost', 'sm'), 'hover:border-red-400/40 hover:text-red-300')}
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </section>

            <section className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-ink">
                    Security model
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">How writes are restricted</p>
                </div>
                <ShieldCheck className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              </div>

              <ul className="mt-4 space-y-2.5 text-[13px] leading-6 text-muted">
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Row Level Security is enabled on every content table.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Anonymous visitors can read published rows only.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Writes require a signed-in user listed in{' '}
                  <code className="rounded bg-surface/60 px-1 text-[11px] text-ink">admin_users</code>{' '}
                  whose session has reached <strong className="text-ink">AAL2</strong> with a
                  verified authenticator, or a one-hour recovery session.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Sign-in requires password → email one-time code → authenticator code, in
                  that order.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  The service-role key is never used in this browser app.
                </li>
              </ul>

              <AdminNotice tone="warning" title="Keep sign-ups disabled">
                In Supabase Authentication → Providers → Email, turn off public sign-ups.
                Create administrators manually and add them to{' '}
                <code className="rounded bg-surface/60 px-1 text-ink">public.admin_users</code>.
              </AdminNotice>
            </section>
          </div>

          <section className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-ink">Content maintenance</h2>
                <p className="mt-0.5 text-xs text-muted">
                  Import the bundled starting content or download a JSON backup.
                </p>
              </div>
              <Database className="h-5 w-5 text-accent" aria-hidden="true" />
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-4">
              {counts.map((item) => (
                <div
                  key={item.slug}
                  className="rounded-xl border border-line/20 bg-page/40 px-3 py-2"
                >
                  <p className="text-[10px] uppercase tracking-[0.1em] text-muted">{item.label}</p>
                  <p className="mt-0.5 text-lg font-semibold text-ink">{item.count}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setImportOpen(true)}
                className={buttonStyles('primary', 'sm')}
              >
                <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                Import starter content
              </button>
              <button
                type="button"
                onClick={() => void exportJson()}
                disabled={exporting}
                className={buttonStyles('ghost', 'sm')}
              >
                <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                {exporting ? 'Preparing…' : 'Export JSON backup'}
              </button>
              <Link to="/admin/media" className={buttonStyles('ghost', 'sm')}>
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Media library
              </Link>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-muted">
              <strong className="text-ink">Note:</strong> the homepage copy, the three preview
              pages and the social links are edited in{' '}
              <Link to="/admin/site" className="text-accent underline decoration-accent/30 underline-offset-2">
                Site content
              </Link>{' '}
              and{' '}
              <Link
                to="/admin/social-links"
                className="text-accent underline decoration-accent/30 underline-offset-2"
              >
                Social links
              </Link>
              . Password, MFA, recovery codes and the audit log live in{' '}
              <Link
                to="/admin/security"
                className="text-accent underline decoration-accent/30 underline-offset-2"
              >
                Security
              </Link>
              .
            </p>
          </section>

          <section className="glass rounded-2xl p-5">
            <h2 className="font-display text-base font-semibold text-ink">How it fits together</h2>
            <ol className="mt-3 space-y-2.5 text-[13px] leading-6 text-muted">
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-[10px] font-bold text-accent">
                  1
                </span>
                Content edits are written to Supabase tables, not to files on the server.
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-[10px] font-bold text-accent">
                  2
                </span>
                The public site loads published rows and falls back to{' '}
                <code className="rounded bg-surface/60 px-1 text-ink">src/data/</code> when
                a collection has no records.
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-[10px] font-bold text-accent">
                  3
                </span>
                To publish, deploy the site with the same Supabase environment variables.
                The admin route stays protected by Supabase Auth.
              </li>
            </ol>
          </section>
        </>
      )}

      <ConfirmDialog
        open={importOpen}
        title="Import all starter content?"
        description="This copies every bundled collection from src/data into Supabase and updates records with the same id or slug. Existing edits with matching keys will be overwritten."
        confirmLabel="Import everything"
        tone="primary"
        busy={importing}
        onCancel={() => setImportOpen(false)}
        onConfirm={() => void importAll()}
      />
    </div>
  )
}
