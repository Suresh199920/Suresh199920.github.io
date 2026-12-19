import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { PreviewSection, SiteSettings, SocialProfileLink } from '../types'
import {
  loadRemoteSiteContent,
  type SiteContentResult,
} from '../services/siteContent'
import {
  previewSections as localPreviews,
  siteSettings as localSettings,
  socialProfileLinks as localSocial,
} from '../data/site'

interface SiteContentContextValue {
  settings: SiteSettings
  previews: PreviewSection[]
  social: SocialProfileLink[]
  source: 'local' | 'supabase'
  isSyncing: boolean
  syncError: string | null
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null)

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteContentResult | null>(null)
  const [isSyncing, setIsSyncing] = useState(true)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let active = true
    setIsSyncing(true)
    loadRemoteSiteContent().then((result) => {
      if (!active) return
      setData(result)
      setIsSyncing(false)
    })
    return () => {
      active = false
    }
  }, [reloadToken])

  useEffect(() => {
    const reload = () => setReloadToken((current) => current + 1)
    window.addEventListener('portfolio:content-changed', reload)
    window.addEventListener('portfolio:site-changed', reload)
    return () => {
      window.removeEventListener('portfolio:content-changed', reload)
      window.removeEventListener('portfolio:site-changed', reload)
    }
  }, [])

  const value = useMemo<SiteContentContextValue>(() => {
    const result = data
    return {
      settings: result?.settings ?? localSettings,
      previews: result?.previews ?? localPreviews,
      social: result?.social ?? localSocial,
      source: result?.source ?? 'local',
      isSyncing,
      syncError: result?.error ?? null,
    }
  }, [data, isSyncing])

  return (
    <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  const context = useContext(SiteContentContext)
  if (!context) {
    throw new Error('useSiteContent must be used within SiteContentProvider')
  }
  return context
}
