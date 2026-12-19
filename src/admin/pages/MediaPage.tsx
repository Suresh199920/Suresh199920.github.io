import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react'
import {
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, formatBytes, formatDateTime } from '../../lib/utils'
import {
  AdminBadge,
  AdminEmpty,
  AdminError,
  AdminLoading,
  AdminPageHeader,
  AdminNotice,
  ConfirmDialog,
} from '../components/AdminUI'
import {
  deleteMedia,
  errorMessage,
  listMedia,
  uploadMedia,
  MEDIA_BUCKET,
} from '../services'
import type { MediaFile } from '../types'

export function MediaPage() {
  useDocumentMeta('Media library · Admin')

  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<MediaFile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<MediaFile | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setFiles(await listMedia())
    } catch (loadError) {
      setError(errorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return files
    return files.filter((file) => file.name.toLowerCase().includes(needle))
  }, [files, query])

  const uploadFiles = async (incoming: FileList | File[] | null) => {
    if (!incoming) return
    const list = Array.from(incoming)
    if (!list.length) return

    setUploading(true)
    let uploaded = 0
    for (const file of list) {
      try {
        await uploadMedia(file, 'media')
        uploaded += 1
      } catch (uploadError) {
        toast(`${file.name}: ${errorMessage(uploadError)}`, {
          tone: 'warning',
          title: 'Upload failed',
        })
      }
    }
    setUploading(false)

    if (uploaded) {
      toast(`${uploaded} file${uploaded === 1 ? '' : 's'} uploaded to ${MEDIA_BUCKET}.`, {
        tone: 'success',
        title: 'Upload complete',
      })
      await load()
    }
  }

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    void uploadFiles(event.dataTransfer.files)
  }

  const copyUrl = async (file: MediaFile) => {
    try {
      await navigator.clipboard.writeText(file.url)
      toast(file.name, { tone: 'success', title: 'Public URL copied' })
    } catch {
      toast(file.url, { title: 'Copy this URL' })
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteMedia(deleteTarget.name)
      setFiles((current) => current.filter((file) => file.name !== deleteTarget.name))
      setDeleteTarget(null)
      toast('File deleted from storage.', { tone: 'success', title: 'Deleted' })
    } catch (deleteError) {
      toast(errorMessage(deleteError), { tone: 'warning', title: 'Delete failed' })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Engagement"
        title="Media library"
        description="Images and PDFs used by content records. Files are public once uploaded, so never store private documents here."
        actions={
          <>
            <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
              <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className={buttonStyles('primary', 'sm')}
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {uploading ? 'Uploading…' : 'Upload files'}
            </button>
          </>
        }
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        multiple
        className="sr-only"
        onChange={(event) => {
          void uploadFiles(event.target.files)
          event.target.value = ''
        }}
        aria-hidden="true"
        tabIndex={-1}
      />

      <AdminNotice tone="warning" title="Public bucket">
        The <strong className="text-ink">{MEDIA_BUCKET}</strong> bucket is publicly readable
        so the site can display images and PDFs. Upload only material you are happy to
        publish. Maximum file size is 20 MB.
      </AdminNotice>

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition',
          dragging
            ? 'border-accent/60 bg-accent/10'
            : 'border-line/30 bg-surface/20',
        )}
      >
        <UploadCloud className="h-6 w-6 text-accent" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-ink">Drop files here</p>
        <p className="mt-1 text-xs text-muted">
          JPEG, PNG, WebP, AVIF, GIF or PDF · up to 20 MB each
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className={buttonStyles('ghost', 'sm', 'mt-3')}
        >
          Choose files
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70"
            aria-hidden="true"
          />
          <input
            className="field pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search files…"
            aria-label="Search media"
          />
        </div>
        <p className="text-xs text-muted">
          {filtered.length} of {files.length} files
        </p>
      </div>

      {loading ? (
        <AdminLoading label="Loading media…" />
      ) : files.length === 0 ? (
        <AdminEmpty
          icon={<FolderOpen className="h-5 w-5" aria-hidden="true" />}
          title="The media library is empty"
          description="Upload an image or PDF, then copy its public URL into a content record. You can also keep using files under public/assets/."
          action={
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={buttonStyles('primary', 'sm')}
            >
              <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
              Upload the first file
            </button>
          }
        />
      ) : filtered.length === 0 ? (
        <AdminEmpty
          title="No matching files"
          description="Try a different search term."
          action={
            <button type="button" onClick={() => setQuery('')} className={buttonStyles('ghost', 'sm')}>
              Clear search
            </button>
          }
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((file) => {
            const isImage =
              Boolean(file.mimeType?.startsWith('image/')) ||
              /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/i.test(file.name)

            return (
              <article
                key={file.name}
                className="overflow-hidden rounded-2xl border border-line/25 bg-surface/20"
              >
                <div className="relative h-36 bg-page/60">
                  {isImage ? (
                    <img
                      src={file.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <div className="grid h-full place-items-center">
                      <FileText className="h-9 w-9 text-accent/70" aria-hidden="true" />
                    </div>
                  )}
                  <span className="absolute left-2 top-2">
                    <AdminBadge tone="info">
                      {isImage ? (
                        <>
                          <ImageIcon className="h-3 w-3" aria-hidden="true" />
                          Image
                        </>
                      ) : (
                        <>
                          <FileText className="h-3 w-3" aria-hidden="true" />
                          PDF
                        </>
                      )}
                    </AdminBadge>
                  </span>
                </div>

                <div className="p-3">
                  <p className="truncate text-[13px] font-medium text-ink" title={file.name}>
                    {file.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {formatBytes(file.size)} · {formatDateTime(file.createdAt) || '—'}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => void copyUrl(file)}
                      className="inline-flex items-center gap-1 rounded-lg border border-line/25 px-2 py-1.5 text-[11px] font-medium text-muted transition hover:text-ink"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy URL
                    </button>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-line/25 px-2 py-1.5 text-[11px] font-medium text-muted transition hover:text-ink"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      Open
                    </a>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(file)}
                      className="inline-flex items-center gap-1 rounded-lg border border-line/25 px-2 py-1.5 text-[11px] font-medium text-muted transition hover:border-red-400/40 hover:text-red-300"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this file?"
        description={
          deleteTarget
            ? `${deleteTarget.name} will be removed from storage. Any content record still pointing to it will show a broken file.`
            : ''
        }
        confirmLabel="Delete file"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  )
}
