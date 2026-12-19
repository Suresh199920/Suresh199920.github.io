import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import {
  Download,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, slugify } from '../../lib/utils'
import type { ContentSection } from '../../types'
import {
  AdminBadge,
  AdminEmpty,
  AdminError,
  AdminLoading,
  AdminPageHeader,
  AdminToggle,
  ConfirmDialog,
  EditorDrawer,
} from '../components/AdminUI'
import { FieldRenderer } from '../components/FieldRenderer'
import { buildEmptyRow, getAdminCollection } from '../config'
import type { AdminCollection, AdminField, AdminRow } from '../types'
import {
  deleteRow,
  errorMessage,
  fetchRows,
  importStarterCollection,
  notifyContentUpdated,
  saveRow,
} from '../services'

export function CollectionPage() {
  const { collection: slug } = useParams()
  const collection = getAdminCollection(slug)

  if (!collection) return <Navigate to="/admin" replace />
  return <CollectionWorkspace collection={collection} />
}

function cellText(value: unknown) {
  if (Array.isArray(value)) return value.length ? `${value.length} items` : '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (value && typeof value === 'object') return JSON.stringify(value)
  const text = String(value ?? '').trim()
  return text || '—'
}

function CollectionWorkspace({ collection }: { collection: AdminCollection }) {
  useDocumentMeta(`${collection.title} · Admin`)

  const { toast } = useToast()
  const [rows, setRows] = useState<AdminRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [editor, setEditor] = useState<{
    mode: 'create' | 'edit'
    row: AdminRow
    originalKey?: string
  } | null>(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminRow | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [importing, setImporting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setRows(await fetchRows(collection))
    } catch (loadError) {
      setError(errorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }, [collection])

  useEffect(() => {
    void load()
  }, [load])

  const nextSortOrder = useMemo(
    () =>
      rows.reduce((max, row) => Math.max(max, Number(row.sortOrder ?? 0)), -1) + 1,
    [rows],
  )

  const filteredRows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return rows
    return rows.filter((row) =>
      collection.searchKeys.some((key) =>
        JSON.stringify(row[key] ?? '')
          .toLowerCase()
          .includes(needle),
      ),
    )
  }, [collection.searchKeys, query, rows])

  const openCreate = () => {
    setFormError(null)
    setEditor({
      mode: 'create',
      row: buildEmptyRow(collection, nextSortOrder),
    })
  }

  const openEdit = (row: AdminRow) => {
    setFormError(null)
    setEditor({
      mode: 'edit',
      row: { ...row },
      originalKey: String(row[collection.primaryKey]),
    })
  }

  const updateField = (key: string, value: unknown) => {
    setEditor((current) =>
      current ? { ...current, row: { ...current.row, [key]: value } } : current,
    )
  }

  const validate = (row: AdminRow) => {
    for (const field of collection.fields) {
      if (!field.required) continue
      const value = row[field.key]
      const empty = Array.isArray(value)
        ? value.length === 0
        : !String(value ?? '').trim()
      if (empty) return `${field.label} is required.`
    }
    return null
  }

  const ensureKey = (row: AdminRow) => {
    const existing = String(row[collection.primaryKey] ?? '').trim()
    if (existing) {
      const cleaned = slugify(existing)
      if (cleaned) row[collection.primaryKey] = cleaned
      return String(row[collection.primaryKey])
    }

    const source = String(
      row.title ??
        row.qualification ??
        row.caption ??
        row.institution ??
        '',
    )
    const generated = slugify(source)
    if (!generated) {
      throw new Error(
        `Add a ${collection.primaryKey} or a title before saving so the record can be identified.`,
      )
    }
    row[collection.primaryKey] = generated
    return generated
  }

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!editor) return

    const row: AdminRow = { ...editor.row }
    setSaving(true)
    setFormError(null)

    try {
      ensureKey(row)
      const validationError = validate(row)
      if (validationError) throw new Error(validationError)

      await saveRow(
        collection,
        normalizeRow(collection, row),
        editor.mode,
        editor.originalKey,
      )

      toast(
        `${collection.singular} ${editor.mode === 'create' ? 'created' : 'updated'}.`,
        { tone: 'success', title: 'Saved' },
      )
      setEditor(null)
      await load()
      notifyContentUpdated()
    } catch (saveError) {
      const message = errorMessage(saveError)
      setFormError(
        /duplicate key|already exists/i.test(message)
          ? `A record with the same ${collection.primaryKey} already exists. Choose a different value.`
          : message,
      )
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteRow(collection, String(deleteTarget[collection.primaryKey]))
      toast(`${collection.singular} deleted.`, { tone: 'success', title: 'Deleted' })
      setDeleteTarget(null)
      await load()
      notifyContentUpdated()
    } catch (deleteError) {
      toast(errorMessage(deleteError), { tone: 'warning', title: 'Delete failed' })
    } finally {
      setDeleting(false)
    }
  }

  const confirmImport = async () => {
    setImporting(true)
    try {
      const count = await importStarterCollection(collection)
      toast(
        `${count} bundled ${collection.title.toLowerCase()} copied into Supabase. Matching records were updated.`,
        { tone: 'success', title: 'Starter content imported' },
      )
      setImportOpen(false)
      await load()
      notifyContentUpdated()
    } catch (importError) {
      toast(errorMessage(importError), { tone: 'warning', title: 'Import failed' })
    } finally {
      setImporting(false)
    }
  }

  const published = editor ? Boolean(editor.row[collection.publishField]) : true
  const publishLabel = collection.slug === 'videos' ? 'Visible on the site' : 'Published'

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Content"
        title={collection.title}
        description={collection.description}
        actions={
          <>
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className={buttonStyles('ghost', 'sm')}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Import starter
            </button>
            <button type="button" onClick={openCreate} className={buttonStyles('primary', 'sm')}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              New {collection.singular.toLowerCase()}
            </button>
          </>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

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
            placeholder={`Search ${collection.title.toLowerCase()}…`}
            aria-label={`Search ${collection.title}`}
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>
            {filteredRows.length} {filteredRows.length === 1 ? 'record' : 'records'}
            {query ? ` of ${rows.length}` : ''}
          </span>
          <button
            type="button"
            onClick={() => void load()}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-ink"
            aria-label="Refresh records"
          >
            <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
          </button>
        </div>
      </div>

      {loading ? (
        <AdminLoading label={`Loading ${collection.title.toLowerCase()}…`} />
      ) : rows.length === 0 ? (
        <AdminEmpty
          icon={<UploadCloud className="h-5 w-5" aria-hidden="true" />}
          title={`No ${collection.title.toLowerCase()} yet`}
          description={`Create the first ${collection.singular.toLowerCase()}, or import the bundled content that already ships with the site.`}
          action={
            <>
              <button type="button" onClick={openCreate} className={buttonStyles('primary', 'sm')}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                New {collection.singular.toLowerCase()}
              </button>
              <button
                type="button"
                onClick={() => setImportOpen(true)}
                className={buttonStyles('ghost', 'sm')}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Import starter content
              </button>
            </>
          }
        />
      ) : filteredRows.length === 0 ? (
        <AdminEmpty
          title="No matching records"
          description="Clear the search or try a different word."
          action={
            <button type="button" onClick={() => setQuery('')} className={buttonStyles('ghost', 'sm')}>
              Clear search
            </button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line/25 bg-surface/20">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left">
              <thead>
                <tr className="border-b border-line/20 bg-surface/40 text-[10px] uppercase tracking-[0.12em] text-muted">
                  {collection.listColumns.map((column) => (
                    <th
                      key={column.key}
                      scope="col"
                      className={cn('px-4 py-3 font-semibold', column.className)}
                    >
                      {column.label}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Visibility
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => {
                  const key = String(row[collection.primaryKey])
                  const isPublished = Boolean(row[collection.publishField])
                  const firstKey = collection.listColumns[0]?.key ?? collection.primaryKey
                  return (
                    <tr
                      key={key}
                      className="border-b border-line/10 text-sm text-muted transition-colors last:border-0 hover:bg-accent/[0.04]"
                    >
                      {collection.listColumns.map((column, index) => (
                        <td
                          key={column.key}
                          className={cn(
                            'px-4 py-3 align-top',
                            index === 0 && 'max-w-[320px] font-medium text-ink',
                            column.className,
                          )}
                        >
                          {cellText(row[column.key])}
                        </td>
                      ))}
                      <td className="px-4 py-3 align-top">
                        <AdminBadge tone={isPublished ? 'success' : 'warning'}>
                          {isPublished
                            ? collection.slug === 'videos'
                              ? 'Visible'
                              : 'Published'
                            : collection.slug === 'videos'
                              ? 'Hidden'
                              : 'Draft'}
                        </AdminBadge>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:border-accent/40 hover:text-accent"
                            aria-label={`Edit ${cellText(row[firstKey])}`}
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(row)}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:border-red-400/40 hover:text-red-300"
                            aria-label={`Delete ${cellText(row[firstKey])}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <EditorDrawer
        open={Boolean(editor)}
        title={
          editor
            ? `${editor.mode === 'create' ? 'New' : 'Edit'} ${collection.singular.toLowerCase()}`
            : ''
        }
        description="Changes are saved directly to Supabase and appear on the site after a refresh."
        onClose={() => {
          if (!saving) setEditor(null)
        }}
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditor(null)}
              disabled={saving}
              className={buttonStyles('ghost', 'sm')}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="collection-form"
              disabled={saving}
              className={buttonStyles('primary', 'sm')}
            >
              {saving ? 'Saving…' : `Save ${collection.singular.toLowerCase()}`}
            </button>
          </>
        }
      >
        {editor ? (
          <form id="collection-form" onSubmit={save} className="space-y-5">
            {formError ? (
              <div className="rounded-xl border border-red-400/30 bg-red-400/5 px-3 py-2.5 text-xs leading-5 text-red-200">
                {formError}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              {collection.fields.map((field) => (
                <FieldRenderer
                  key={field.key}
                  field={field}
                  value={editor.row[field.key]}
                  onChange={(value) => updateField(field.key, value)}
                  disabled={field.key === collection.primaryKey && editor.mode === 'edit'}
                  collectionSlug={collection.slug}
                />
              ))}
            </div>

            <AdminToggle
              checked={published}
              onChange={(checked) => updateField(collection.publishField, checked)}
              label={publishLabel}
              hint={
                collection.slug === 'videos'
                  ? 'Hidden videos stay in the admin but are not sent to the public site.'
                  : 'Draft records stay in the admin but are hidden from visitors.'
              }
            />
          </form>
        ) : null}
      </EditorDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete this ${collection.singular.toLowerCase()}?`}
        description="This removes the record from Supabase. It cannot be undone from the admin, though you can re-import starter content for bundled items."
        confirmLabel="Delete record"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void confirmDelete()}
      />

      <ConfirmDialog
        open={importOpen}
        title="Import bundled starter content?"
        description="This copies the content from src/data into Supabase. Records with the same id or slug are updated. Use it once on a new project, or when you want to restore an item."
        confirmLabel="Import content"
        tone="primary"
        busy={importing}
        onCancel={() => setImportOpen(false)}
        onConfirm={() => void confirmImport()}
      />
    </div>
  )
}

function normalizeRow(collection: AdminCollection, row: AdminRow): AdminRow {
  const result: AdminRow = {
    [collection.primaryKey]: row[collection.primaryKey],
    [collection.publishField]: Boolean(row[collection.publishField]),
  }

  if (collection.supportsSortOrder) {
    result.sortOrder = Number(row.sortOrder ?? 0)
  }

  for (const field of collection.fields) {
    if (field.key === collection.primaryKey) continue
    result[field.key] = normalizeField(field, row[field.key])
  }

  return result
}

function normalizeField(field: AdminField, value: unknown): unknown {
  if (field.type === 'checkbox') return Boolean(value)

  if (field.type === 'tags' || field.type === 'lines') {
    if (!Array.isArray(value)) return []
    return value.map((item) => String(item ?? '').trim()).filter(Boolean)
  }

  if (field.type === 'sections') {
    if (!Array.isArray(value)) return []
    return (value as ContentSection[])
      .map((section) => {
        const next: ContentSection = {}
        const heading = String(section.heading ?? '').trim()
        const note = String(section.note ?? '').trim()
        const paragraphs = (section.paragraphs ?? [])
          .map((item) => String(item ?? '').trim())
          .filter(Boolean)
        const bullets = (section.bullets ?? [])
          .map((item) => String(item ?? '').trim())
          .filter(Boolean)

        if (heading) next.heading = heading
        if (note) next.note = note
        if (paragraphs.length) next.paragraphs = paragraphs
        if (bullets.length) next.bullets = bullets
        return next
      })
      .filter(
        (section) =>
          section.heading ||
          section.note ||
          section.paragraphs?.length ||
          section.bullets?.length,
      )
  }

  if (field.type === 'image' || field.type === 'document' || field.type === 'url') {
    const text = String(value ?? '').trim()
    return text || null
  }

  if (field.type === 'number') {
    return value === '' || value == null ? 0 : Number(value)
  }

  if (field.type === 'select') {
    const text = String(value ?? '').trim()
    return text || null
  }

  return String(value ?? '').trim()
}
