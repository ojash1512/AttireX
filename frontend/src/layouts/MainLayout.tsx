
import {
  Suspense,
  useEffect,
} from 'react'

import {
  Outlet,
  useLocation,
} from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import PageLoader from '../components/common/PageLoader'
import SEO from '../components/seo/SEO'

export default function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })

      return
    }

    let observer: MutationObserver | undefined

    const scrollToTarget = () => {
      const element = document.getElementById(
        hash.slice(1)
      )

      if (!element) {
        return false
      }

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      element.scrollIntoView({
        behavior: reduceMotion
          ? 'instant'
          : 'smooth',
      })

      return true
    }

    if (!scrollToTarget()) {
      observer = new MutationObserver(() => {
        if (scrollToTarget()) {
          observer?.disconnect()
        }
      })

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      })
    }

    return () => {
      observer?.disconnect()
    }
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory">

      <SEO />

      <a
        href="#main-content"
        className="sr-only z-[100] bg-brand-black px-5 py-3 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1"
      >

        <Suspense fallback={<PageLoader />}>

          <Outlet />

        </Suspense>

      </main>

      <Footer />

    </div>
  )
}
