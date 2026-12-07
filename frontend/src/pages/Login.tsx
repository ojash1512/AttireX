
import { UserRound } from 'lucide-react'

export default function Login() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <UserRound size={56} strokeWidth={1} />

      <h1 className="mt-6 font-display text-4xl">
        Welcome to AttireX
      </h1>

      <p className="mt-4 text-brand-muted">
        Account registration and login are coming soon.
      </p>

    </section>
  )
}
