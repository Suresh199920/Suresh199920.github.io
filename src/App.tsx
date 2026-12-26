import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SOCIAL_ONLY } from './lib/appMode'
import { ThemeProvider } from './context/ThemeProvider'
import { ToastProvider } from './context/ToastProvider'
import { ContentProvider } from './context/ContentProvider'
import { SiteContentProvider } from './context/SiteContentProvider'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { isLocalAdminMode } from './lib/localStudio'

const Academic = lazy(() => import('./pages/Academic').then((m) => ({ default: m.Academic })))
const Social = lazy(() => import('./pages/Social').then((m) => ({ default: m.Social })))
const Projects = lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })))
const SectionPreviewPage = lazy(() =>
  import('./pages/SectionPreviewPage').then((m) => ({ default: m.SectionPreviewPage })),
)
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })))
const KnowledgeHub = lazy(() =>
  import('./pages/KnowledgeHub').then((m) => ({ default: m.KnowledgeHub })),
)
const HvacActuatorsGuide = lazy(() =>
  import('./pages/HvacActuatorsGuide').then((m) => ({ default: m.HvacActuatorsGuide })),
)
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const ResearchDetail = lazy(() =>
  import('./pages/ResearchDetail').then((m) => ({ default: m.ResearchDetail })),
)
const BlogDetail = lazy(() =>
  import('./pages/BlogDetail').then((m) => ({ default: m.BlogDetail })),
)
const ArticleDetail = lazy(() =>
  import('./pages/ArticleDetail').then((m) => ({ default: m.ArticleDetail })),
)
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))
const AircondloungeLibrary = lazy(() =>
  import('./pages/AircondloungeLibrary').then((module) => ({
    default: module.AircondloungeLibrary,
  })),
)
const AircondloungeAbout = lazy(() =>
  import('./pages/AircondloungeAbout').then((module) => ({
    default: module.AircondloungeAbout,
  })),
)
const AircondloungeArticle = lazy(() =>
  import('./pages/AircondloungeArticle').then((module) => ({
    default: module.AircondloungeArticle,
  })),
)

const AdminApp = lazy(() => import('./admin/AdminApp').then((m) => ({ default: m.AdminApp })))
const DashboardPage = lazy(() =>
  import('./admin/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
)
const CollectionPage = lazy(() =>
  import('./admin/pages/CollectionPage').then((m) => ({ default: m.CollectionPage })),
)
const MessagesPage = lazy(() =>
  import('./admin/pages/MessagesPage').then((m) => ({ default: m.MessagesPage })),
)
const MediaPage = lazy(() =>
  import('./admin/pages/MediaPage').then((m) => ({ default: m.MediaPage })),
)
const SettingsPage = lazy(() =>
  import('./admin/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
)
const SiteContentPage = lazy(() =>
  import('./admin/pages/SiteContentPage').then((m) => ({ default: m.SiteContentPage })),
)
const SocialLinksPage = lazy(() =>
  import('./admin/pages/SocialLinksPage').then((m) => ({ default: m.SocialLinksPage })),
)
const SecurityPage = lazy(() =>
  import('./admin/pages/SecurityPage').then((m) => ({ default: m.SecurityPage })),
)
const ResetPasswordPage = lazy(() =>
  import('./admin/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })),
)

function LibraryRouteFallback() {
  return (
    <div className="shell py-24 text-center" role="status" aria-live="polite">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
        Loading the HVAC summary library…
      </p>
    </div>
  )
}

function AdminRouteFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-page" role="status" aria-live="polite">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
        Loading the content studio…
      </p>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ContentProvider>
          <SiteContentProvider>
            <BrowserRouter>
              <ErrorBoundary>
                <Routes>
                  <Route
                    path="admin/reset"
                    element={
                      <Suspense fallback={<AdminRouteFallback />}>
                        <ResetPasswordPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="admin"
                    element={
                      <Suspense fallback={<AdminRouteFallback />}>
                        <AdminApp />
                      </Suspense>
                    }
                  >
                    <Route
                      index
                      element={
                        isLocalAdminMode ? (
                          <Navigate to="/admin/social-links" replace />
                        ) : (
                          <DashboardPage />
                        )
                      }
                    />
                    <Route path="content/:collection" element={<CollectionPage />} />
                    <Route path="messages" element={<MessagesPage />} />
                    <Route path="media" element={<MediaPage />} />
                    <Route path="site" element={<SiteContentPage />} />
                    <Route path="social-links" element={<SocialLinksPage />} />
                    <Route path="security" element={<SecurityPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="*" element={<Navigate to="/admin" replace />} />
                  </Route>

                  <Route element={<Layout />}>
                    <Route index element={SOCIAL_ONLY ? <Social /> : <Home />} />
                    <Route path="professional" element={<SectionPreviewPage sectionId="professional" />} />
                    <Route path="academic" element={<Academic />} />
                    <Route path="academic/portfolio" element={<Academic />} />
                    <Route path="academic/research/:slug" element={<ResearchDetail />} />
                    <Route path="social" element={<Social />} />
                    <Route path="social/portfolio" element={<Social />} />
                    <Route path="social/gallery" element={<Gallery />} />
                    <Route path="social/blog/:slug" element={<BlogDetail />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="knowledge-hub" element={<KnowledgeHub />} />
                    <Route
                      path="knowledge-hub/types-of-actuators-in-hvac"
                      element={<HvacActuatorsGuide />}
                    />
                    <Route
                      path="knowledge-hub/aircondlounge"
                      element={
                        <Suspense fallback={<LibraryRouteFallback />}>
                          <AircondloungeLibrary />
                        </Suspense>
                      }
                    />
                    <Route
                      path="knowledge-hub/aircondlounge/about"
                      element={
                        <Suspense fallback={<LibraryRouteFallback />}>
                          <AircondloungeAbout />
                        </Suspense>
                      }
                    />
                    <Route
                      path="knowledge-hub/aircondlounge/:slug"
                      element={
                        <Suspense fallback={<LibraryRouteFallback />}>
                          <AircondloungeArticle />
                        </Suspense>
                      }
                    />
                    <Route path="knowledge-hub/:slug" element={<ArticleDetail />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </ErrorBoundary>
            </BrowserRouter>
          </SiteContentProvider>
        </ContentProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
