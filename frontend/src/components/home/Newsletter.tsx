
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react'
import { motion } from 'motion/react'

const STORAGE_KEY = 'attirex-newsletter'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle')

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(normalizedEmail)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }

    try {
      const storedData = localStorage.getItem(STORAGE_KEY)

      const subscribers: string[] = storedData
        ? JSON.parse(storedData)
        : []

      if (subscribers.includes(normalizedEmail)) {
        setStatus('error')
        setMessage('This email is already registered.')
        return
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...subscribers, normalizedEmail])
      )

      setStatus('success')
      setMessage('Thank you! Your email has been saved on this device.')
      setEmail('')

    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <section
      id="newsletter"
      className="border-y border-neutral-200 bg-[#eeeae3] px-5 py-20 sm:py-28"
    >

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >

        {/* Newsletter Icon */}
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-neutral-400">

          <Mail size={24} strokeWidth={1.3} />

        </div>

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted sm:text-xs">
          Become An Insider
        </p>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl">
          Join the AttireX Club
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-brand-muted sm:text-base">
          Be the first to discover new collections,
          exclusive offers and inspiration for your
          everyday style.
        </p>

        {/* Subscription Form */}
        <form
          onSubmit={handleSubscribe}
          className="mx-auto mt-9 max-w-lg"
          noValidate
        >

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">

            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setStatus('idle')
                setMessage('')
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              autoComplete="email"
              required
              className="min-w-0 flex-1 border border-neutral-300 bg-white px-5 py-4 text-sm outline-none focus:border-brand-black"
            />

            <button
              type="submit"
              className="group flex items-center justify-center gap-3 bg-brand-black px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
            >
              Subscribe

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />

            </button>

          </div>

          {/* Feedback Message */}
          {message && (
            <div
              role="status"
              className={`mt-4 flex items-center justify-center gap-2 text-xs ${
                status === 'success'
                  ? 'text-green-700'
                  : 'text-red-700'
              }`}
            >

              {status === 'success' && (
                <CheckCircle2 size={16} />
              )}

              {message}

            </div>
          )}

        </form>

        <p className="mt-5 text-[11px] leading-relaxed text-brand-muted">
          Demo subscription. Email addresses are currently
          saved locally on your device.
        </p>

      </motion.div>

    </section>
  )
}
