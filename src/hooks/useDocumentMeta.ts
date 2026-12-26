import { useEffect } from 'react'
import {
  FACEBOOK_URL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  TELEGRAM_URL,
  THREADS_URL,
  TIKTOK_URL,
  X_URL,
  YOUTUBE_CHANNEL_URL,
} from '../data/config'
import { isConfiguredUrl } from '../lib/utils'

const DEFAULT_IMAGE = '/assets/hero/riyadh-skyline.jpg'

export type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>

export interface DocumentMetaOptions {
  title?: string
  description?: string
  /** Absolute or root-relative canonical path. Defaults to the current URL. */
  path?: string
  /** Absolute, root-relative or external image URL. */
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: JsonLd
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value))
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }
  element.href = href
}

function absoluteUrl(value: string, origin: string) {
  if (/^https?:\/\//i.test(value)) return value
  return `${origin}${value.startsWith('/') ? '' : '/'}${value}`
}

function currentPath() {
  if (typeof window === 'undefined') return '/'
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

function defaultJsonLd(origin: string): JsonLd {
  const sameAs = [
    LINKEDIN_URL,
    GITHUB_URL,
    YOUTUBE_CHANNEL_URL,
    INSTAGRAM_URL,
    FACEBOOK_URL,
    THREADS_URL,
    X_URL,
    TIKTOK_URL,
    TELEGRAM_URL,
  ].filter((url): url is string => Boolean(url) && isConfiguredUrl(url) && url.startsWith('http'))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name: SITE_NAME,
        url: `${origin}/`,
        jobTitle: 'BMS & ELV Engineer',
        description: SITE_DESCRIPTION,
        ...(sameAs.length ? { sameAs } : {}),
      },
    ],
  }
}

/**
 * Keeps the document title, description, canonical URL, social cards, robots
 * directive and JSON-LD in sync with the current page. Existing callers can
 * still pass `(title, description)`; richer pages pass an options object.
 */
export function useDocumentMeta(
  titleOrOptions?: string | DocumentMetaOptions,
  description?: string,
) {
  const options: DocumentMetaOptions =
    typeof titleOrOptions === 'string' || titleOrOptions === undefined
      ? { title: titleOrOptions, description }
      : titleOrOptions

  const title = options.title
  const pageDescription = options.description ?? SITE_DESCRIPTION
  const type = options.type ?? 'website'
  const explicitNoindex = options.noindex
  const image = options.image ?? DEFAULT_IMAGE
  const explicitPath = options.path
  const serializedJsonLd = options.jsonLd ? JSON.stringify(options.jsonLd) : ''

  useEffect(() => {
    const origin =
      typeof window === 'undefined' ? SITE_URL : window.location.origin || SITE_URL
    const path = explicitPath ?? currentPath()
    const noindex = explicitNoindex ?? path.startsWith('/admin')
    const canonical = path.startsWith('http') ? path : absoluteUrl(path, origin)
    const pageTitle = title ? `${title} — ${SITE_NAME}` : SITE_TITLE
    const imageUrl = absoluteUrl(image, origin)

    document.title = pageTitle

    upsertMeta('meta[name="description"]', { name: 'description', content: pageDescription })
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large',
    })

    upsertLink('canonical', canonical)
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle })
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: pageDescription,
    })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_US' })

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle })
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: pageDescription,
    })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl })

    let script = document.head.querySelector<HTMLScriptElement>('script#sk-page-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'sk-page-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = serializedJsonLd || JSON.stringify(defaultJsonLd(origin))
  }, [title, pageDescription, type, explicitNoindex, image, explicitPath, serializedJsonLd])
}
