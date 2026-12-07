
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <h1 className="font-display text-8xl">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="mt-4 text-brand-muted">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-brand-black px-8 py-4 text-sm text-white"
      >
        Return to Home
      </Link>

    </section>
  )
}
