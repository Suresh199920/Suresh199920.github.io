import clsx, { type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * A configured link is a non-empty, safe URL. Root-relative paths are allowed
 * for internal navigation; external links must use http(s), mailto or tel.
 * Anything else (notably `javascript:` and `data:`) is treated as unconfigured
 * so admin-entered values cannot become an XSS vector through an href.
 */
export function isConfiguredUrl(url: string | null | undefined): url is string {
  if (!url) return false
  const value = url.trim()
  if (!value) return false
  if (/^REPLACE_WITH/i.test(value) || value.includes('REPLACE_WITH_')) return false
  if (value.startsWith('/') && !value.startsWith('//')) return true
  if (value.startsWith('#')) return true

  try {
    const parsed = new URL(value)
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol)
  } catch {
    return false
  }
}

export function formatDate(iso: string) {
  const date = new Date(`${iso}-01T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
}

export function initials(name: string) {
  return name
    .replace(/^Eng\.\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function buildMailto({
  to,
  subject,
  body,
}: {
  to: string
  subject: string
  body: string
}) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function gmailCompose({
  to,
  subject,
  body,
}: {
  to: string
  subject: string
  body: string
}) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function snippet(text: string, length = 150) {
  if (text.length <= length) return text
  return `${text.slice(0, length).trimEnd()}…`
}

export function camelize<T>(input: unknown): T {
  if (Array.isArray(input)) {
    return input.map((item) => camelize(item)) as T
  }
  if (input && typeof input === 'object') {
    const result: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      const camelKey = key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase())
      result[camelKey] = camelize(value)
    }
    return result as T
  }
  return input as T
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

/** Turn a title into a stable slug/id. */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/**
 * Convert camelCase object keys to snake_case for Supabase writes.
 * Arrays of objects (article sections) are converted recursively.
 */
export function snakeize<T>(input: unknown): T {
  if (Array.isArray(input)) {
    return input.map((item) => snakeize(item)) as T
  }
  if (input && typeof input === 'object') {
    const result: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      const snakeKey = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
      result[snakeKey] = snakeize(value)
    }
    return result as T
  }
  return input as T
}

export function formatDateTime(value: string | null | undefined) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatBytes(bytes: number | null | undefined) {
  if (!bytes || bytes < 0) return '—'
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = units[0]
  for (let index = 0; value >= 1024 && index < units.length - 1; index += 1) {
    value /= 1024
    unit = units[index + 1]
  }
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${unit}`
}
