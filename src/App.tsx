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
import { Academic } from './pages/Academic'
import { Social } from './pages/Social'
import { Projects } from './pages/Projects'
import { SectionPreviewPage } from './pages/SectionPreviewPage'
import { Gallery } from './pages/Gallery'
import { KnowledgeHub } from './pages/KnowledgeHub'
import { HvacActuatorsGuide } from './pages/HvacActuatorsGuide'
import { Contact } from './pages/Contact'
import { ResearchDetail } from './pages/ResearchDetail'
import { BlogDetail } from './pages/BlogDetail'
import { ArticleDetail } from './pages/ArticleDetail'
import { NotFound } from './pages/NotFound'
import { AdminApp } from './admin/AdminApp'
import { DashboardPage } from './admin/pages/DashboardPage'
import { CollectionPage } from './admin/pages/CollectionPage'
import { MessagesPage } from './admin/pages/MessagesPage'
import { MediaPage } from './admin/pages/MediaPage'
import { SettingsPage } from './admin/pages/SettingsPage'
import { SiteContentPage } from './admin/pages/SiteContentPage'
import { SocialLinksPage } from './admin/pages/SocialLinksPage'
import { SecurityPage } from './admin/pages/SecurityPage'
import { isLocalAdminMode } from './lib/localStudio'
import { ResetPasswordPage } from './admin/ResetPasswordPage'

const AircondloungeLibrary = lazy(() =>
  import('./pages/AircondloungeLibrary').then((module) => ({
    default: module.AircondloungeLibrary,
  })),
)
const AircondloungeArticle = lazy(() =>
  import('./pages/AircondloungeArticle').then((module) => ({
    default: module.AircondloungeArticle,
  })),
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

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ContentProvider>
          <SiteContentProvider>
            <BrowserRouter>
              <ErrorBoundary>
                <Routes>
                  <Route path="admin/reset" element={<ResetPasswordPage />} />
                  <Route path="admin" element={<AdminApp />}>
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
