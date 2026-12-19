import type { ComponentType } from 'react'
import type { ContentCollections } from '../types'

export type AdminRow = Record<string, unknown>

export type AdminFieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'checkbox'
  | 'select'
  | 'tags'
  | 'lines'
  | 'sections'
  | 'url'
  | 'image'
  | 'document'

export interface AdminOption {
  value: string
  label: string
}

export type AdminFieldOptions = Array<string | AdminOption>

export interface AdminField {
  key: string
  label: string
  type: AdminFieldType
  required?: boolean
  placeholder?: string
  help?: string
  options?: AdminFieldOptions
  rows?: number
  wide?: boolean
}

export type AdminIcon = ComponentType<{ className?: string }>

export interface AdminCollection {
  slug: string
  table: string
  title: string
  singular: string
  description: string
  icon: AdminIcon
  primaryKey: string
  orderBy: string
  orderAscending?: boolean
  publishField: string
  localKey: keyof ContentCollections
  searchKeys: string[]
  listColumns: { key: string; label: string; className?: string }[]
  fields: AdminField[]
  defaults: AdminRow
  supportsSortOrder: boolean
}

export interface AdminMessage {
  id: string
  fullName: string
  email: string
  subject: string
  message: string
  isRead: boolean
  createdAt: string
}

export interface MediaFile {
  name: string
  id: string | null
  createdAt: string | null
  updatedAt: string | null
  size: number | null
  mimeType: string | null
  url: string
}

export interface CollectionCount {
  slug: string
  label: string
  count: number
}

export interface AuditLog {
  id: number
  userId: string | null
  email: string | null
  action: string
  detail: Record<string, unknown>
  createdAt: string
}

export interface RecoveryStatus {
  total: number
  remaining: number
}
