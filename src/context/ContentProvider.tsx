import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ContentCollections } from '../types'
import { localContent, loadRemoteContent, type ContentSource } from '../services/content'

interface ContentContextValue {
  content: ContentCollections
  source: ContentSource
  isSyncing: boolean
  syncError: string | null
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [remote, setRemote] = useState<Partial<ContentCollections>>({})
  const [source, setSource] = useState<ContentSource>('local')
  const [isSyncing, setIsSyncing] = useState(true)
  const [syncError, setSyncError] = useState<string | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let active = true
    setIsSyncing(true)
    loadRemoteContent().then((result) => {
      if (!active) return
      setRemote(result.collections)
      setSource(result.source)
      setSyncError(result.error)
      setIsSyncing(false)
    })
    return () => {
      active = false
    }
  }, [reloadToken])

  useEffect(() => {
    const onContentChanged = () => setReloadToken((current) => current + 1)
    window.addEventListener('portfolio:content-changed', onContentChanged)
    return () => window.removeEventListener('portfolio:content-changed', onContentChanged)
  }, [])

  /**
   * Use Supabase for every collection once at least one remote collection has
   * rows. This lets the admin delete all rows of a collection without the
   * bundled demo content silently reappearing.
   */
  const hasRemoteContent =
    source === 'supabase' &&
    Object.values(remote).some((collection) => Boolean(collection?.length))

  const content = useMemo<ContentCollections>(() => {
    if (!hasRemoteContent) return localContent

    return {
      qualifications: remote.qualifications ?? [],
      research: remote.research ?? [],
      publications: remote.publications ?? [],
      documents: remote.documents ?? [],
      videos: remote.videos ?? [],
      gallery: remote.gallery ?? [],
      blog: remote.blog ?? [],
      knowledge: remote.knowledge ?? [],
    }
  }, [hasRemoteContent, remote])

  const value = useMemo(
    () => ({ content, source, isSyncing, syncError }),
    [content, isSyncing, source, syncError],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const context = useContext(ContentContext)
  if (!context) throw new Error('useContent must be used within ContentProvider')
  return context
}
