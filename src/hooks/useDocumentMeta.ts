import { useEffect } from 'react'
import { SITE_DESCRIPTION, SITE_TITLE } from '../data/config'

export function useDocumentMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Eng. Sureshkumar` : SITE_TITLE

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description ?? SITE_DESCRIPTION
  }, [title, description])
}
