import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/**
 * The anon (publishable) key is safe for the browser only when Row Level
 * Security is enabled. NEVER put the service-role key in a Vite env var.
 */
export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export const remoteTables = {
  qualifications: 'qualifications',
  research: 'research_papers',
  publications: 'publications',
  documents: 'academic_documents',
  videos: 'videos',
  gallery: 'gallery_images',
  blog: 'blog_posts',
  knowledge: 'knowledge_articles',
} as const
