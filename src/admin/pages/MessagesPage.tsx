import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Check,
  Copy,
  Inbox,
  Mail,
  MailOpen,
  RefreshCw,
  Reply,
  Search,
  Trash2,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, formatDateTime } from '../../lib/utils'
import {
  AdminBadge,
  AdminEmpty,
  AdminError,
  AdminLoading,
  AdminPageHeader,
  ConfirmDialog,
  EditorDrawer,
} from '../components/AdminUI'
import {
  deleteMessage,
  errorMessage,
  fetchMessages,
  updateMessage,
} from '../services'
import type { AdminMessage } from '../types'

export function MessagesPage() {
  useDocumentMeta('Messages · Admin')

  const { toast } = useToast()
  const [messages, setMessages] = useState<AdminMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [selected, setSelected] = useState<AdminMessage | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminMessage | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setMessages(await fetchMessages())
    } catch (loadError) {
      setError(errorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const unreadCount = messages.filter((message) => !message.isRead).length

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return messages.filter((message) => {
      if (filter === 'unread' && message.isRead) return false
      if (!needle) return true
      return [message.fullName, message.email, message.subject, message.message]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    })
  }, [filter, messages, query])

  const updateLocal = (id: string, isRead: boolean) => {
    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, isRead } : message)),
    )
    setSelected((current) =>
      current && current.id === id ? { ...current, isRead } : current,
    )
  }

  const setReadState = async (message: AdminMessage, isRead: boolean) => {
    updateLocal(message.id, isRead)
    try {
      await updateMessage(message.id, { isRead })
    } catch (updateError) {
      updateLocal(message.id, !isRead)
      toast(errorMessage(updateError), { tone: 'warning', title: 'Could not update message' })
    }
  }

  const openMessage = (message: AdminMessage) => {
    setSelected(message)
    if (!message.isRead) void setReadState(message, true)
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteMessage(deleteTarget.id)
      setMessages((current) => current.filter((message) => message.id !== deleteTarget.id))
      if (selected?.id === deleteTarget.id) setSelected(null)
      setDeleteTarget(null)
      toast('Message deleted.', { tone: 'success', title: 'Deleted' })
    } catch (deleteError) {
      toast(errorMessage(deleteError), { tone: 'warning', title: 'Delete failed' })
    } finally {
      setDeleting(false)
    }
  }

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      toast(email, { tone: 'success', title: 'Email copied' })
    } catch {
      toast(email, { title: 'Copy this email address' })
    }
  }

  const replyHref = selected
    ? `mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`
    : '#'

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Engagement"
        title="Messages"
        description="Enquiries submitted through the contact form. Reply opens your email app; the message stays in the database until you delete it."
        actions={
          <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
            <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
            Refresh
          </button>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-xl border border-line/25 bg-surface/30 p-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition',
              filter === 'all' ? 'bg-accent/15 text-ink' : 'text-muted hover:text-ink',
            )}
          >
            All <span className="ml-1 text-muted/70">{messages.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition',
              filter === 'unread' ? 'bg-accent/15 text-ink' : 'text-muted hover:text-ink',
            )}
          >
            Unread <span className="ml-1 text-muted/70">{unreadCount}</span>
          </button>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70"
            aria-hidden="true"
          />
          <input
            className="field pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email or subject…"
            aria-label="Search messages"
          />
        </div>
      </div>

      {loading ? (
        <AdminLoading label="Loading messages…" />
      ) : messages.length === 0 ? (
        <AdminEmpty
          icon={<Inbox className="h-5 w-5" aria-hidden="true" />}
          title="No messages yet"
          description="When a visitor submits the contact form with Supabase connected, the enquiry will appear here."
        />
      ) : filtered.length === 0 ? (
        <AdminEmpty
          title="No matching messages"
          description="Clear the search or switch back to All."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setFilter('all')
              }}
              className={buttonStyles('ghost', 'sm')}
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <ul className="space-y-2">
          {filtered.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                onClick={() => openMessage(message)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition',
                  message.isRead
                    ? 'border-line/20 bg-surface/20 hover:border-line/35'
                    : 'border-accent/25 bg-accent/[0.06] hover:border-accent/40',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border',
                    message.isRead
                      ? 'border-line/25 bg-surface/40 text-muted'
                      : 'border-accent/30 bg-accent/10 text-accent',
                  )}
                >
                  {message.isRead ? (
                    <MailOpen className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{message.fullName}</span>
                    {!message.isRead ? <AdminBadge tone="info">New</AdminBadge> : null}
                    <span className="ml-auto text-[11px] text-muted/70">
                      {formatDateTime(message.createdAt)}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] font-medium text-ink/90">
                    {message.subject}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted">
                    {message.message}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <EditorDrawer
        open={Boolean(selected)}
        title={selected?.subject ?? 'Message'}
        description={selected ? `From ${selected.fullName} · ${selected.email}` : undefined}
        onClose={() => setSelected(null)}
        footer={
          selected ? (
            <>
              <button
                type="button"
                onClick={() => void setReadState(selected, !selected.isRead)}
                className={buttonStyles('ghost', 'sm')}
              >
                {selected.isRead ? (
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {selected.isRead ? 'Mark unread' : 'Mark read'}
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(selected)}
                className={cn(buttonStyles('ghost', 'sm'), 'hover:border-red-400/40 hover:text-red-300')}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
              <a href={replyHref} className={buttonStyles('primary', 'sm')}>
                <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                Reply
              </a>
            </>
          ) : null
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <AdminBadge tone={selected.isRead ? 'neutral' : 'info'}>
                {selected.isRead ? 'Read' : 'Unread'}
              </AdminBadge>
              <span className="text-xs text-muted">{formatDateTime(selected.createdAt)}</span>
            </div>

            <div className="grid gap-2 rounded-2xl border border-line/20 bg-page/40 p-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Name
                </p>
                <p className="mt-1 text-sm text-ink">{selected.fullName}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Email
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <a
                    href={`mailto:${selected.email}`}
                    className="truncate text-sm text-accent hover:underline"
                  >
                    {selected.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyEmail(selected.email)}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-ink"
                    aria-label="Copy email address"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Message
              </p>
              <p className="mt-2 whitespace-pre-wrap rounded-2xl border border-line/20 bg-page/40 p-4 text-sm leading-7 text-ink/90">
                {selected.message}
              </p>
            </div>
          </div>
        ) : null}
      </EditorDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this message?"
        description={
          deleteTarget
            ? `The enquiry from ${deleteTarget.fullName} will be permanently removed.`
            : ''
        }
        confirmLabel="Delete message"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  )
}
