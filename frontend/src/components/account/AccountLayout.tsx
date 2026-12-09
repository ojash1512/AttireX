
import {
  Link,
  Outlet,
} from 'react-router-dom'

import {
  ChevronRight,
  Info,
} from 'lucide-react'

import AccountSidebar from './AccountSidebar'

export default function AccountLayout() {
  return (
    <section className="mx-auto min-h-[75vh] max-w-[1600px] px-5 pb-20 pt-10 sm:px-8 lg:px-12">

      {/* Breadcrumb */}

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-xs text-brand-muted"
      >

        <Link to="/">
          Home
        </Link>

        <ChevronRight size={14} />

        <span className="text-brand-black">
          My Account
        </span>

      </nav>

      {/* Page Heading */}

      <div className="border-b border-neutral-200 pb-8">

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
          Your Personal Space
        </p>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
          My Account
        </h1>

        <p className="mt-4 text-sm text-brand-muted">
          Manage your personal AttireX experience.
        </p>

      </div>

      {/* Demo Notice */}

      <div className="mt-6 flex items-start gap-3 border border-neutral-200 bg-neutral-100 p-4">

        <Info
          size={19}
          className="shrink-0"
        />

        <p className="text-xs leading-6 text-brand-muted">
          This is a local demo account.
          Profile information, addresses and orders
          are stored on this browser.
          Real authentication and private customer
          accounts will be added during backend
          development.
        </p>

      </div>

      {/* Dashboard Layout */}

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-12">

        <div className="lg:sticky lg:top-36">

          <AccountSidebar />

        </div>

        <div className="min-w-0">

          <Outlet />

        </div>

      </div>

    </section>
  )
}
