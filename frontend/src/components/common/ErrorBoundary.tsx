
import { Component } from 'react'

import type {
  ReactNode,
  ErrorInfo,
} from 'react'

import {
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props)

    this.state = {
      hasError: false,
    }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true,
    }
  }

  componentDidCatch(
    error: Error,
    errorInfo: ErrorInfo
  ) {
    if (import.meta.env.DEV) {
      console.error(
        'AttireX application error:',
        error,
        errorInfo
      )
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-brand-ivory px-6 py-16">

          <div className="w-full max-w-lg text-center">

            <p className="text-2xl font-extrabold tracking-[0.2em]">
              ATTIREX
            </p>

            <div className="mx-auto mt-10 flex h-24 w-24 items-center justify-center rounded-full bg-[#eeeae3]">

              <AlertTriangle
                size={42}
                strokeWidth={1.3}
              />

            </div>

            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
              Unexpected Error
            </p>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl">
              Something Went Wrong.
            </h1>

            <p className="mt-5 text-sm leading-7 text-brand-muted">
              We encountered an unexpected issue
              while loading your experience.
              Please refresh the page or return
              to the homepage.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <button
                type="button"
                onClick={() =>
                  window.location.reload()
                }
                className="inline-flex items-center justify-center gap-3 bg-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white"
              >

                <RefreshCw size={17} />

                Reload Page

              </button>

              <a
                href="/"
                className="inline-flex items-center justify-center gap-3 border border-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest"
              >

                <ArrowLeft size={17} />

                Back to Home

              </a>

            </div>

          </div>

        </main>
      )
    }

    return this.props.children
  }
}
