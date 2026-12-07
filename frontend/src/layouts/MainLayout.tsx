
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MainLayout() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const element = document.getElementById(
          hash.slice(1)
        )

        element?.scrollIntoView({
          behavior: 'smooth',
        })
      })

      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }, [pathname, search, hash])

  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory">

      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

    </div>
  )
}
