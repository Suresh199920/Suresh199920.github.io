import type { ContentCollections, SearchEntry, SearchResultType } from '../types'
import type { AircondloungeSearchEntry } from '../data/aircondloungeSearch'
import { hvacActuatorsGuideArticle } from '../data/knowledge'

const weights: Record<SearchResultType, number> = {
  Research: 4,
  Publication: 3,
  Document: 2,
  Article: 3,
  Knowledge: 4,
  Summary: 2,
}

export function buildSearchIndex(content: ContentCollections): SearchEntry[] {
  const entries: SearchEntry[] = []

  for (const paper of content.research) {
    entries.push({
      id: `research-${paper.slug}`,
      type: 'Research',
      title: paper.title,
      description: paper.shortDescription,
      path: `/academic/research/${paper.slug}`,
      meta: `${paper.status} · ${paper.displayDate}`,
      keywords: [...paper.keywords, paper.area, paper.abstract].join(' '),
    })
  }

  for (const publication of content.publications) {
    entries.push({
      id: `publication-${publication.id}`,
      type: 'Publication',
      title: publication.title,
      description: publication.abstract,
      path: '/academic#publications',
      meta: `${publication.status} · ${publication.displayDate}`,
      keywords: [publication.venue, publication.title, ...publication.authors].join(' '),
    })
  }

  for (const doc of content.documents) {
    entries.push({
      id: `document-${doc.id}`,
      type: 'Document',
      title: doc.title,
      description: doc.description,
      path: '/academic#documents',
      meta: `${doc.category} · ${doc.issuedBy}`,
      keywords: [doc.category, doc.issuedBy, doc.title].join(' '),
    })
  }

  for (const post of content.blog) {
    entries.push({
      id: `blog-${post.slug}`,
      type: 'Article',
      title: post.title,
      description: post.excerpt,
      path: `/social/blog/${post.slug}`,
      meta: `${post.category} · ${post.displayDate}`,
      keywords: [post.category, ...post.tags, post.excerpt].join(' '),
    })
  }

  const knowledge = content.knowledge.some(
    (article) => article.slug === hvacActuatorsGuideArticle.slug,
  )
    ? content.knowledge
    : [hvacActuatorsGuideArticle, ...content.knowledge]

  for (const article of knowledge) {
    entries.push({
      id: `knowledge-${article.slug}`,
      type: 'Knowledge',
      title: article.title,
      description: article.excerpt,
      path: `/knowledge-hub/${article.slug}`,
      meta: `${article.category} · ${article.readingTime}`,
      keywords: [
        article.category,
        article.level,
        ...article.tags,
        article.excerpt,
        ...article.content.flatMap((section) => section.paragraphs ?? []),
      ].join(' '),
    })
  }

  return entries
}

/**
 * Converts the lazily loaded AircondLounge summary index into site-wide search
 * entries. Kept separate so the summary data is only fetched when search opens.
 */
export function aircondloungeSearchEntries(
  entries: AircondloungeSearchEntry[],
): SearchEntry[] {
  return entries.map((entry) => ({
    id: `aircondlounge-${entry.slug}`,
    type: 'Summary',
    title: entry.title,
    description: entry.summary,
    path: `/knowledge-hub/aircondlounge/${entry.slug}`,
    meta: `AircondLounge summary · ${entry.category} · ${entry.readingTime}`,
    keywords: [entry.category, entry.level, ...entry.tags, entry.summary].join(' '),
  }))
}

export function searchEntries(entries: SearchEntry[], query: string): SearchEntry[] {
  const normalized = query.trim().toLowerCase()
  if (normalized.length < 2) return []

  const tokens = normalized.split(/\s+/).filter(Boolean)

  const sorted = entries
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const description = entry.description.toLowerCase()
      const keywords = entry.keywords.toLowerCase()
      const haystack = `${title} ${description} ${keywords} ${entry.meta.toLowerCase()}`

      if (!tokens.every((token) => haystack.includes(token))) return null

      let score = weights[entry.type]
      for (const token of tokens) {
        if (title.includes(token)) score += 12
        if (title.startsWith(token)) score += 8
        if (keywords.includes(token)) score += 4
        if (description.includes(token)) score += 3
      }
      return { entry, score }
    })
    .filter((item): item is { entry: SearchEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)

  // Keep the 366 summary entries from crowding out the portfolio's own
  // research, publications, articles and knowledge pages.
  const results: SearchEntry[] = []
  const deferredSummaries: SearchEntry[] = []
  let summaryCount = 0
  for (const item of sorted) {
    if (item.entry.type === 'Summary') {
      if (summaryCount >= 6) {
        deferredSummaries.push(item.entry)
        continue
      }
      summaryCount += 1
    }
    results.push(item.entry)
    if (results.length >= 12) break
  }
  if (results.length < 12) {
    results.push(...deferredSummaries.slice(0, 12 - results.length))
  }
  return results
}
