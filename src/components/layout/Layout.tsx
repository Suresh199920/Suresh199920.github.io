import { Outlet, useSearchParams } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { SkipLink } from '../common/SkipLink'
import { ScrollToTop } from '../common/ScrollToTop'
import { ScrollProgress } from '../common/ScrollProgress'
import { usePointerSpotlight } from '../../hooks/usePointerSpotlight'

export function Layout() {
  const [params] = useSearchParams()
  const embed = params.get('embed') === '1'
  usePointerSpotlight()

  /**
   * `?embed=1` is used by the homepage preview iframes. It renders the page
   * without the global header and footer so the embedded section looks and
   * scrolls like a standalone website.
   */
  if (embed) {
    return (
      <div className="min-h-screen bg-page">
        <ScrollToTop />
        <main id="main-content" className="min-h-screen">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1 pt-[82px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
