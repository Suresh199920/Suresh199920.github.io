import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Download,
  FolderOpen,
  Inbox,
  Mail,
  RefreshCw,
  Settings,
  ShieldCheck,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, formatDateTime } from '../../lib/utils'
import {
  AdminBadge,
  AdminError,
  AdminLoading,
  AdminNotice,
  AdminPageHeader,
  ConfirmDialog,
} from '../components/AdminUI'
import { adminCollections } from '../config'
import {
  countUnreadMessages,
  errorMessage,
  fetchMessages,
  getCollectionCounts,
  importStarterContent,
  listMedia,
  notifyContentUpdated,
} from '../services'
import type { AdminMessage, CollectionCount } from '../types'

export function DashboardPage() {
  useDocumentMeta('Content Studio · Admin')

  const { toast } = useToast()
  const [counts, setCounts] = useState<CollectionCount[]>([])
  const [unread, setUnread] = useState(0)
  const [recent, setRecent] = useState<AdminMessage[]>([])
  const [mediaCount, setMediaCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [schemaReady, setSchemaReady] = useState(false)
  const [storageReady, setStorageReady] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [importing, setImporting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)

    const [countResult, messageResult, mediaResult] = await Promise.allSettled([
      getCollectionCounts(adminCollections),
      countUnreadMessages(),
      listMedia(),
    ])

    if (countResult.status === 'fulfilled') {
      setCounts(countResult.value)
      setSchemaReady(true)
    } else {
      setError(errorMessage(countResult.reason))
      setSchemaReady(false)
    }

    if (messageResult.status === 'fulfilled') {
      setUnread(messageResult.value)
    } else if (countResult.status === 'fulfilled') {
      setError(errorMessage(messageResult.reason))
    }

    const allMessages = await fetchMessages().catch(() => [])
    setRecent(allMessages.slice(0, 5))

    if (mediaResult.status === 'fulfilled') {
      setMediaCount(mediaResult.value.length)
      setStorageReady(true)
    } else {
      setStorageReady(false)
    }

    setLoading(false)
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

  const checklist = [
    {
      label: 'Supabase project connected',
      done: true,
      detail: 'Environment variables loaded.',
    },
    {
      label: 'Content schema reachable',
      done: schemaReady,
      detail: schemaReady
        ? 'All eight content tables responded.'
        : 'Run supabase/schema.sql in the SQL editor.',
    },
    {
      label: 'Starter content imported',
      done: total > 0,
      detail: total > 0
        ? `${total} records across ${counts.filter((item) => item.count > 0).length} collections.`
        : 'Import the bundled content to populate the site.',
    },
    {
      label: 'Media storage ready',
      done: storageReady,
      detail: storageReady
        ? `${mediaCount} file${mediaCount === 1 ? '' : 's'} in portfolio-media.`
        : 'Create the portfolio-media bucket by running the schema.',
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Content Studio"
        title="Dashboard"
        description="Manage the portfolio content, media and contact enquiries. Everything here writes to your Supabase project."
        actions={
          <>
            <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
              <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className={buttonStyles('primary', 'sm')}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Import starter
            </button>
          </>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      {total === 0 && schemaReady ? (
        <AdminNotice tone="warning" title="The tables are connected but empty">
          Import the bundled content once to populate the site, then edit it here. Until
          content exists, the public pages fall back to the files in{' '}
          <code className="rounded bg-surface/60 px-1">src/data/</code>.
        </AdminNotice>
      ) : null}

      {loading ? (
        <AdminLoading label="Loading dashboard…" />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {counts.map((item) => {
              const collection = adminCollections.find((entry) => entry.slug === item.slug)
              const Icon = collection?.icon
              return (
                <Link
                  key={item.slug}
                  to={`/admin/content/${item.slug}`}
                  className="glass group rounded-2xl p-4 transition hover:border-accent/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-accent/10 text-accent">
                      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
                    </span>
                    <span className="font-display text-2xl font-bold text-ink">{item.count}</span>
                  </div>
                  <p className="mt-3 text-[13px] font-medium text-ink">{item.label}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted transition group-hover:text-accent">
                    Manage
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Link
              to="/admin/site"
              className="glass group flex items-center gap-3 rounded-2xl p-4 transition hover:border-accent/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Settings className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-ink">Site content</span>
                <span className="block text-[11px] text-muted">
                  Hero copy, preview pages, about text
                </span>
              </span>
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted/50" aria-hidden="true" />
            </Link>
            <Link
              to="/admin/social-links"
              className="glass group flex items-center gap-3 rounded-2xl p-4 transition hover:border-accent/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-ink">Social links</span>
                <span className="block text-[11px] text-muted">
                  Official YouTube, LinkedIn, GitHub
                </span>
              </span>
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted/50" aria-hidden="true" />
            </Link>
            <Link
              to="/admin/security"
              className="glass group flex items-center gap-3 rounded-2xl p-4 transition hover:border-accent/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-ink">Security</span>
                <span className="block text-[11px] text-muted">
                  MFA, recovery codes, audit log
                </span>
              </span>
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted/50" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <section className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-ink">Recent messages</h2>
                  <p className="mt-0.5 text-xs text-muted">
                    {unread} unread {unread === 1 ? 'enquiry' : 'enquiries'}
                  </p>
                </div>
                <Link to="/admin/messages" className={buttonStyles('ghost', 'sm')}>
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Inbox
                </Link>
              </div>

              {recent.length ? (
                <ul className="mt-4 divide-y divide-line/10">
                  {recent.map((message) => (
                    <li key={message.id}>
                      <Link
                        to="/admin/messages"
                        className="flex items-start gap-3 py-3 transition hover:text-ink"
                      >
                        <span
                          className={cn(
                            'mt-1 h-2 w-2 shrink-0 rounded-full',
                            message.isRead ? 'bg-line/40' : 'bg-accent shadow-[0_0_8px_rgba(0,183,255,0.8)]',
                          )}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-medium text-ink">
                              {message.fullName}
                            </span>
                            {!message.isRead ? <AdminBadge tone="info">New</AdminBadge> : null}
                            <span className="ml-auto text-[10px] text-muted/70">
                              {formatDateTime(message.createdAt)}
                            </span>
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-muted">
                            {message.subject}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-dashed border-line/25 px-3 py-4 text-xs text-muted">
                  <Inbox className="h-4 w-4" aria-hidden="true" />
                  No messages yet.
                </div>
              )}
            </section>

            <section className="glass rounded-2xl p-5">
              <h2 className="font-display text-base font-semibold text-ink">Setup checklist</h2>
              <ul className="mt-4 space-y-3">
                {checklist.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    {item.done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-[13px] font-medium text-ink">{item.label}</p>
                      <p className="text-[11px] leading-5 text-muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/admin/settings" className={buttonStyles('ghost', 'sm', 'mt-4 w-full')}>
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                Open settings
              </Link>
            </section>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Link
              to="/admin/media"
              className="flex items-center gap-3 rounded-2xl border border-line/25 bg-surface/20 p-4 transition hover:border-accent/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-accent/10 text-accent">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-medium text-ink">Media library</span>
                <span className="block text-[11px] text-muted">
                  {mediaCount} file{mediaCount === 1 ? '' : 's'}
                </span>
              </span>
            </Link>
            <Link
              to="/admin/messages"
              className="flex items-center gap-3 rounded-2xl border border-line/25 bg-surface/20 p-4 transition hover:border-accent/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-accent/10 text-accent">
                <Inbox className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-medium text-ink">Contact inbox</span>
                <span className="block text-[11px] text-muted">{unread} unread</span>
              </span>
            </Link>
            <Link
              to="/admin/settings"
              className="flex items-center gap-3 rounded-2xl border border-line/25 bg-surface/20 p-4 transition hover:border-accent/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-accent/10 text-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13px] font-medium text-ink">Security & setup</span>
                <span className="block text-[11px] text-muted">RLS and admin access</span>
              </span>
            </Link>
          </div>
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
