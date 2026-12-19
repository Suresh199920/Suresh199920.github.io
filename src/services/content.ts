import type {
  AcademicDocument,
  BlogPost,
  ContentCollections,
  GalleryImage,
  KnowledgeArticle,
  Publication,
  Qualification,
  ResearchPaper,
  Video,
} from '../types'
import { camelize } from '../lib/utils'
import { isSupabaseConfigured, remoteTables, supabase } from './supabase'
import { qualifications } from '../data/academic'
import { academicDocuments } from '../data/academic'
import { publications, researchPapers } from '../data/research'
import { blogPosts, galleryImages, videos } from '../data/social'
import { knowledgeArticles } from '../data/knowledge'

export const localContent: ContentCollections = {
  qualifications,
  research: researchPapers,
  publications,
  documents: academicDocuments,
  videos,
  gallery: galleryImages,
  blog: blogPosts,
  knowledge: knowledgeArticles,
}

export type ContentSource = 'local' | 'supabase'

export interface RemoteContentResult {
  collections: Partial<ContentCollections>
  source: ContentSource
  error: string | null
}

type TableKey = keyof typeof remoteTables
type CollectionKey = keyof ContentCollections

const mapping: Record<TableKey, CollectionKey> = {
  qualifications: 'qualifications',
  research: 'research',
  publications: 'publications',
  documents: 'documents',
  videos: 'videos',
  gallery: 'gallery',
  blog: 'blog',
  knowledge: 'knowledge',
}

/**
 * Load published content from Supabase when credentials are present.
 * Any failure silently falls back to the structured local content, so the
 * site always runs in demonstration mode without Supabase.
 */
export async function loadRemoteContent(): Promise<RemoteContentResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { collections: {}, source: 'local', error: null }
  }

  try {
    const entries = await Promise.all(
      (Object.keys(remoteTables) as TableKey[]).map(async (key) => {
        const { data, error } = await supabase!
          .from(remoteTables[key])
          .select('*')
          .limit(200)
        if (error) throw new Error(`${remoteTables[key]}: ${error.message}`)
        return [mapping[key], data ?? []] as const
      }),
    )

    const collections: Partial<ContentCollections> = {}
    for (const [key, rows] of entries) {
      if (!rows.length) continue
      const mapped = camelize<unknown[]>(rows)
      switch (key) {
        case 'qualifications':
          collections.qualifications = mapped as Qualification[]
          break
        case 'research':
          collections.research = mapped as ResearchPaper[]
          break
        case 'publications':
          collections.publications = mapped as Publication[]
          break
        case 'documents':
          collections.documents = mapped as AcademicDocument[]
          break
        case 'videos':
          collections.videos = mapped as Video[]
          break
        case 'gallery':
          collections.gallery = mapped as GalleryImage[]
          break
        case 'blog':
          collections.blog = mapped as BlogPost[]
          break
        case 'knowledge':
          collections.knowledge = mapped as KnowledgeArticle[]
          break
      }
    }

    return { collections, source: 'supabase', error: null }
  } catch (error) {
    return {
      collections: {},
      source: 'local',
      error: error instanceof Error ? error.message : 'Unknown content sync error',
    }
  }
}
