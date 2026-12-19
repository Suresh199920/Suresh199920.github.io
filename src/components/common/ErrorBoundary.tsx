import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { buttonStyles } from '../common/Button'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio UI error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[70vh] items-center justify-center px-6 py-20">
          <div className="glass max-w-md rounded-3xl p-8 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="mt-5 font-display text-xl font-bold text-ink">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              This section failed to render. Reloading usually resolves it — no data
              has been lost.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={buttonStyles('primary', 'md', 'mt-6')}
            >
              Reload the page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
