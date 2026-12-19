import type { Session } from '@supabase/supabase-js'
import type { SocialProfileLink } from '../types'
import { isSupabaseConfigured } from '../services/supabase'

/**
 * Local development studio.
 *
 * While Supabase is not configured, `vite dev` exposes a lightweight
 * passcode-gated studio so the site can be managed locally (the social links
 * screen is fully wired). Edits are stored in this browser's localStorage and
 * are read back by the public pages in the same browser.
 *
 * Production builds never enable this mode (`import.meta.env.DEV` is false),
 * so the Supabase-authenticated studio remains the only admin in production.
 */
export const isLocalAdminMode = import.meta.env.DEV && !isSupabaseConfigured

const SESSION_KEY = 'portfolio:local-admin-session'
const SOCIAL_KEY = 'portfolio:local-social-links'
const LOCAL_USER_ID = 'local-admin'

export function localAdminEmail(): string {
  return import.meta.env.VITE_LOCAL_ADMIN_EMAIL?.trim() || 'admin@local'
}

export function localAdminPassword(): string {
  return import.meta.env.VITE_LOCAL_ADMIN_PASSWORD?.trim() || ''
}

export function localAdminConfigured(): boolean {
  return Boolean(localAdminPassword())
}

export function createLocalSession(email: string): Session {
  const now = Math.floor(Date.now() / 1000)
  const iso = new Date().toISOString()
  return {
    access_token: 'local-development',
    refresh_token: 'local-development',
    expires_in: 60 * 60 * 8,
    expires_at: now + 60 * 60 * 8,
    token_type: 'bearer',
    user: {
      id: LOCAL_USER_ID,
      email,
      email_confirmed_at: iso,
      last_sign_in_at: iso,
      aud: 'authenticated',
      app_metadata: { provider: 'local' },
      user_metadata: { email },
      created_at: iso,
    },
  } as unknown as Session
}

export function loadLocalSession(): Session | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { email?: unknown }
    if (typeof parsed.email !== 'string' || !parsed.email) return null
    return createLocalSession(parsed.email)
  } catch {
    return null
  }
}

export function saveLocalSession(email: string) {
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email, signedInAt: Date.now() }))
  } catch {
    /* storage unavailable — the in-memory session still works for this tab */
  }
}

export function clearLocalSession() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* no-op */
  }
}

export function readLocalSocialLinks(): SocialProfileLink[] | null {
  try {
    const raw = window.localStorage.getItem(SOCIAL_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return null
    const links = parsed.filter(
      (item): item is SocialProfileLink =>
        Boolean(
          item &&
            typeof item === 'object' &&
            typeof (item as SocialProfileLink).id === 'string' &&
            typeof (item as SocialProfileLink).platform === 'string' &&
            typeof (item as SocialProfileLink).label === 'string',
        ),
    )
    return links.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
  } catch {
    return null
  }
}

export function writeLocalSocialLinks(links: SocialProfileLink[]) {
  try {
    window.localStorage.setItem(SOCIAL_KEY, JSON.stringify(links))
  } catch {
    /* storage unavailable or full — the UI still reflects the in-memory save */
  }
}
