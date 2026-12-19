import { Outlet, useSearchParams } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { SkipLink } from '../common/SkipLink'
import { ScrollToTop } from '../common/ScrollToTop'

export function Layout() {
  const [params] = useSearchParams()
  const embed = params.get('embed') === '1'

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
      <Header />
      <main id="main-content" className="flex-1 pt-[75px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
