import { useRef, useState, type ChangeEvent } from 'react'
import {
  ArrowDown,
  ArrowUp,
  FileText,
  Image as ImageIcon,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react'
import type { ContentSection } from '../../types'
import { useToast } from '../../context/ToastProvider'
import { isSupabaseConfigured } from '../../services/supabase'
import { cn } from '../../lib/utils'
import { AdminToggle } from './AdminUI'
import { errorMessage, uploadMedia } from '../services'
import type { AdminField, AdminFieldOptions } from '../types'

function optionList(options: AdminFieldOptions | undefined) {
  return (options ?? []).map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  )
}

function stringItems(value: unknown) {
  return Array.isArray(value) ? value.map((item) => String(item ?? '')) : []
}

export function FieldRenderer({
  field,
  value,
  onChange,
  disabled = false,
  collectionSlug,
}: {
  field: AdminField
  value: unknown
  onChange: (value: unknown) => void
  disabled?: boolean
  collectionSlug: string
}) {
  const id = `admin-field-${field.key}`

  if (field.type === 'checkbox') {
    return (
      <div className={cn('sm:col-span-2', field.wide && 'sm:col-span-2')}>
        <AdminToggle
          checked={Boolean(value)}
          onChange={onChange}
          label={field.label}
          hint={field.help}
          disabled={disabled}
        />
      </div>
    )
  }

  return (
    <div className={cn('space-y-1.5', field.wide && 'sm:col-span-2')}>
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
      >
        {field.label}
        {field.required ? <span className="text-accent">*</span> : null}
      </label>

      {field.type === 'textarea' ? (
        <textarea
          id={id}
          className="field min-h-[90px] resize-y"
          rows={field.rows ?? 3}
          value={String(value ?? '')}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          disabled={disabled}
        />
      ) : null}

      {field.type === 'text' || field.type === 'url' || field.type === 'number' ? (
        <input
          id={id}
          className="field"
          type={field.type === 'number' ? 'number' : 'text'}
          value={String(value ?? '')}
          onChange={(event) =>
            onChange(
              field.type === 'number' && event.target.value !== ''
                ? Number(event.target.value)
                : event.target.value,
            )
          }
          placeholder={field.placeholder}
          disabled={disabled}
        />
      ) : null}

      {field.type === 'select' ? (
        <select
          id={id}
          className="field"
          value={String(value ?? '')}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        >
          {optionList(field.options).map((option) => (
            <option key={option.value} value={option.value} className="bg-page text-ink">
              {option.label}
            </option>
          ))}
        </select>
      ) : null}

      {field.type === 'tags' || field.type === 'lines' ? (
        <StringListField
          value={stringItems(value)}
          onChange={onChange}
          multiline={field.type === 'lines'}
          addLabel={field.type === 'tags' ? 'Add tag' : 'Add line'}
        />
      ) : null}

      {field.type === 'sections' ? (
        <SectionsField
          value={Array.isArray(value) ? (value as ContentSection[]) : []}
          onChange={onChange}
        />
      ) : null}

      {field.type === 'image' || field.type === 'document' ? (
        <MediaField
          field={field}
          value={String(value ?? '')}
          onChange={onChange}
          collectionSlug={collectionSlug}
        />
      ) : null}

      {field.help ? (
        <p className="text-[11px] leading-5 text-muted/75">{field.help}</p>
      ) : null}
    </div>
  )
}

function StringListField({
  value,
  onChange,
  multiline,
  addLabel,
}: {
  value: string[]
  onChange: (value: string[]) => void
  multiline: boolean
  addLabel: string
}) {
  const update = (index: number, next: string) => {
    const copy = [...value]
    copy[index] = next
    onChange(copy)
  }

  const remove = (index: number) => {
    onChange(value.filter((_, itemIndex) => itemIndex !== index))
  }

  return (
    <div className="space-y-2">
      {value.length ? (
        value.map((item, index) => (
          <div key={`${index}-${value.length}`} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                className="field min-h-[70px] resize-y"
                rows={2}
                value={item}
                onChange={(event) => update(index, event.target.value)}
                aria-label={`Item ${index + 1}`}
              />
            ) : (
              <input
                className="field"
                value={item}
                onChange={(event) => update(index, event.target.value)}
                aria-label={`Item ${index + 1}`}
              />
            )}
            <button
              type="button"
              onClick={() => remove(index)}
              className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line/30 bg-surface/40 text-muted transition hover:border-red-400/50 hover:text-red-300"
              aria-label={`Remove item ${index + 1}`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))
      ) : (
        <p className="rounded-xl border border-dashed border-line/25 px-3 py-3 text-xs text-muted/70">
          Nothing added yet.
        </p>
      )}

      <button
        type="button"
        onClick={() => onChange([...value, ''])}
        className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] font-semibold text-accent transition hover:bg-accent/15"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        {addLabel}
      </button>
    </div>
  )
}

function SectionsField({
  value,
  onChange,
}: {
  value: ContentSection[]
  onChange: (value: ContentSection[]) => void
}) {
  const updateSection = (index: number, patch: Partial<ContentSection>) => {
    const copy = value.map((section, sectionIndex) =>
      sectionIndex === index ? { ...section, ...patch } : section,
    )
    onChange(copy)
  }

  const removeSection = (index: number) => {
    onChange(value.filter((_, sectionIndex) => sectionIndex !== index))
  }

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= value.length) return
    const copy = [...value]
    const [item] = copy.splice(index, 1)
    copy.splice(target, 0, item)
    onChange(copy)
  }

  return (
    <div className="space-y-3">
      {value.length ? (
        value.map((section, index) => (
          <div
            key={`section-${index}-${value.length}`}
            className="rounded-2xl border border-line/25 bg-page/35 p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                Section {index + 1}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveSection(index, -1)}
                  disabled={index === 0}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-ink disabled:opacity-30"
                  aria-label={`Move section ${index + 1} up`}
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(index, 1)}
                  disabled={index === value.length - 1}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-ink disabled:opacity-30"
                  aria-label={`Move section ${index + 1} down`}
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => removeSection(index)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:border-red-400/50 hover:text-red-300"
                  aria-label={`Remove section ${index + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Heading
                </label>
                <input
                  className="field"
                  value={section.heading ?? ''}
                  onChange={(event) => updateSection(index, { heading: event.target.value })}
                  placeholder="Optional section heading"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Paragraphs
                </label>
                <StringListField
                  value={section.paragraphs ?? []}
                  onChange={(paragraphs) => updateSection(index, { paragraphs })}
                  multiline
                  addLabel="Add paragraph"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Bullets
                </label>
                <StringListField
                  value={section.bullets ?? []}
                  onChange={(bullets) => updateSection(index, { bullets })}
                  multiline
                  addLabel="Add bullet"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Note
                </label>
                <textarea
                  className="field min-h-[70px] resize-y"
                  rows={2}
                  value={section.note ?? ''}
                  onChange={(event) => updateSection(index, { note: event.target.value })}
                  placeholder="Optional callout note"
                />
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="rounded-xl border border-dashed border-line/25 px-3 py-3 text-xs text-muted/70">
          No sections yet. Add the first section below.
        </p>
      )}

      <button
        type="button"
        onClick={() => onChange([...value, { paragraphs: [] }])}
        className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] font-semibold text-accent transition hover:bg-accent/15"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        Add section
      </button>
    </div>
  )
}

function MediaField({
  field,
  value,
  onChange,
  collectionSlug,
}: {
  field: AdminField
  value: string
  onChange: (value: string) => void
  collectionSlug: string
}) {
  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const isPdf = /\.pdf(\?|$)/i.test(value)
  const isImage =
    /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/i.test(value) ||
    value.startsWith('data:image/')

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!isSupabaseConfigured) {
      toast('Connect Supabase to upload files. You can still paste a public URL.', {
        tone: 'warning',
        title: 'Upload unavailable',
      })
      return
    }

    setUploading(true)
    try {
      const url = await uploadMedia(file, `${collectionSlug}-${field.key}`)
      onChange(url)
      toast('File uploaded to the portfolio-media bucket.', {
        tone: 'success',
        title: 'Upload complete',
      })
    } catch (error) {
      toast(errorMessage(error), { tone: 'warning', title: 'Upload failed' })
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          className="field"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={
            field.type === 'image'
              ? '/assets/... or https://...'
              : '/assets/documents/... or https://...'
          }
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex h-[46px] shrink-0 items-center gap-1.5 rounded-xl border border-accent/30 bg-accent/10 px-3 text-xs font-semibold text-accent transition hover:bg-accent/15 disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {uploading ? 'Uploading…' : 'Upload'}
          </button>
          {value ? (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex h-[46px] shrink-0 items-center rounded-xl border border-line/30 px-3 text-xs font-medium text-muted transition hover:text-ink"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={field.type === 'image' ? 'image/*' : 'image/*,application/pdf'}
        onChange={onFile}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />

      {value && isImage ? (
        <div className="overflow-hidden rounded-xl border border-line/25 bg-page/40">
          <img
            src={value}
            alt=""
            className="h-32 w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        </div>
      ) : null}

      {value && isPdf ? (
        <a
          href={value}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-line/25 bg-page/40 px-3 py-2 text-xs text-muted transition hover:text-ink"
        >
          <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
          Open uploaded PDF
        </a>
      ) : null}

      {value && !isImage && !isPdf ? (
        <p className="inline-flex items-center gap-1.5 text-[11px] text-muted/75">
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          External or local file reference
        </p>
      ) : null}

      {!isSupabaseConfigured ? (
        <p className="text-[11px] leading-5 text-amber-300/90">
          Uploads need Supabase Storage. Paste a public URL or an existing{' '}
          <code className="rounded bg-surface/60 px-1">/assets/</code> path meanwhile.
        </p>
      ) : null}
    </div>
  )
}
