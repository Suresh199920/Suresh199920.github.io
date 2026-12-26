import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ExternalLink,
  FolderOpen,
  Globe2,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { Logo } from '../components/common/Logo'
import { cn } from '../lib/utils'
import { isLocalAdminMode } from '../lib/localStudio'
import { useAdminAuth } from './AdminAuth'
import { adminCollections } from './config'

function navClass({ isActive }: { isActive: boolean }) {
  return cn(
    'flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors duration-200',
    isActive
      ? 'bg-accent/10 text-ink shadow-[inset_0_0_0_1px_rgb(var(--accent)/0.3)]'
      : 'text-muted hover:bg-surface/50 hover:text-ink',
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { session, signOut } = useAdminAuth()

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line/20 px-4 py-4">
        <Logo subtitle="Content Studio" />
      </div>

      <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-4" aria-label="Admin">
        {!isLocalAdminMode ? (
          <div>
            <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
              Overview
            </p>
            <NavLink to="/admin" end className={navClass} onClick={onNavigate}>
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              Dashboard
            </NavLink>
          </div>
        ) : null}

        <div>
          <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
            {isLocalAdminMode ? 'Local studio' : 'Website'}
          </p>
          {!isLocalAdminMode ? (
            <NavLink to="/admin/site" className={navClass} onClick={onNavigate}>
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Site content
            </NavLink>
          ) : null}
          <NavLink to="/admin/social-links" className={navClass} onClick={onNavigate}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Social links
          </NavLink>
        </div>

        {!isLocalAdminMode ? (
          <>
            <div>
              <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
                Content
              </p>
              <div className="space-y-0.5">
                {adminCollections.map((collection) => {
                  const Icon = collection.icon
                  return (
                    <NavLink
                      key={collection.slug}
                      to={`/admin/content/${collection.slug}`}
                      className={navClass}
                      onClick={onNavigate}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {collection.title}
                    </NavLink>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
                Engagement
              </p>
              <NavLink to="/admin/messages" className={navClass} onClick={onNavigate}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Messages
              </NavLink>
              <NavLink to="/admin/media" className={navClass} onClick={onNavigate}>
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
                Media library
              </NavLink>
            </div>

            <div>
              <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
                System
              </p>
              <NavLink to="/admin/security" className={navClass} onClick={onNavigate}>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Security
              </NavLink>
              <NavLink to="/admin/settings" className={navClass} onClick={onNavigate}>
                <Settings className="h-4 w-4" aria-hidden="true" />
                Settings & setup
              </NavLink>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-magenta/35 bg-magenta/10 px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-magenta">
              Browser-local preview
            </p>
            <p className="mt-1 text-[11px] leading-5 text-muted">
              Supabase is not configured. Social link edits are saved in this browser
              only and appear on the local site.
            </p>
          </div>
        )}
      </nav>

      <div className="border-t border-line/20 p-3">
        <div className="rounded-xl border border-line/20 bg-surface/30 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isLocalAdminMode ? 'Local administrator' : 'Administrator'}
          </div>
          <p className="mt-1 truncate text-[11px] text-muted">{session?.user.email ?? ''}</p>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-line/25 px-2 py-2 text-[11px] font-medium text-muted transition hover:text-ink"
          >
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            View site
          </a>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-line/25 px-2 py-2 text-[11px] font-medium text-muted transition hover:border-accent/40 hover:text-accent"
          >
            <LogOut className="h-3 w-3" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}

export function AdminShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-page text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-line/20 bg-[rgb(var(--header))]/75 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      <div className="lg:pl-[272px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line/20 bg-[rgb(var(--header))]/85 px-4 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line/30 bg-surface/40 text-muted"
            aria-label="Open admin menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="font-display text-sm font-semibold">Content Studio</p>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="grid h-9 w-9 place-items-center rounded-full border border-line/30 bg-surface/40 text-muted"
            aria-label="View public site"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Suspense
            fallback={
              <p
                role="status"
                aria-live="polite"
                className="py-16 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70"
              >
                Loading admin page…
              </p>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#14110e]/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-label="Close admin menu"
          />
          <aside className="absolute inset-y-0 left-0 w-[286px] border-r border-line/25 bg-[rgb(var(--bg))] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-line/30 text-muted"
              aria-label="Close admin menu"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      ) : null}
    </div>
  )
}
