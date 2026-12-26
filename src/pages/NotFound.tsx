import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home, Search } from 'lucide-react'
import { buttonStyles } from '../components/common/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function NotFound() {
  useDocumentMeta({
    title: 'Page not found',
    description: 'The page you were looking for does not exist. Use the navigation or search to find the right page.',
    noindex: true,
  })

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blueprint opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative flex min-h-[calc(100vh-75px)] flex-col items-center justify-center py-20 text-center">
        <p
          className="font-display text-[120px] font-semibold leading-none tracking-[-0.05em] text-transparent sm:text-[170px]"
          style={{ WebkitTextStroke: '1px rgba(var(--line) / 0.35)' }}
        >
          404
        </p>
        <span
          className="pointer-events-none -mt-10 select-none font-serif text-[110px] italic leading-none text-accent/20 sm:-mt-14 sm:text-[150px]"
          aria-hidden="true"
        >
          folio
        </span>

        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
          <Compass className="h-3 w-3" aria-hidden="true" />
          Route not found
        </span>

        <h1 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          This page is <span className="serif-accent text-accent">off the drawing set.</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          The address may have changed, or the link may be incomplete. Use the main portfolio
          navigation or search the technical library instead.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Link to="/" className={buttonStyles('primary', 'md')}>
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link to="/knowledge-hub" className={buttonStyles('ghost', 'md')}>
            <Search className="h-4 w-4" aria-hidden="true" />
            Knowledge Hub
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className={buttonStyles('ghost', 'md')}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go back
          </button>
        </div>

        <p className="mt-8 font-script text-2xl text-accent/70">
          Even a missing route is a design problem.
        </p>
      </div>
    </div>
  )
}
