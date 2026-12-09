
import type { ReactNode } from 'react'

import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'

import heroImage from '../../assets/hero.png'

interface AuthLayoutProps {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export default function AuthLayout({
  eyebrow,
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <section className="mx-auto grid min-h-[780px] max-w-[1600px] lg:grid-cols-2">

      {/* Fashion Editorial */}

      <div className="relative hidden min-h-full overflow-hidden bg-[#24211e] lg:block">

        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          src={heroImage}
          alt="AttireX premium menswear collection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-10 text-white xl:p-16">

          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.4em]">
            The AttireX Experience
          </p>

          <h2 className="max-w-lg font-display text-5xl leading-tight xl:text-6xl">
            Style is a Way of Life.
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
            Discover timeless essentials,
            modern silhouettes and a more
            personal shopping experience.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-3 border-b border-white pb-2 text-xs font-semibold uppercase tracking-widest"
          >
            Explore Collection
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

      {/* Authentication Content */}

      <div className="flex items-center justify-center px-5 py-12 sm:px-12 lg:px-16 xl:px-24">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >

          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-xs text-brand-muted transition-colors hover:text-brand-black"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            to="/"
            className="block text-2xl font-extrabold tracking-[0.2em]"
          >
            ATTIREX
          </Link>

          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
            {eyebrow}
          </p>

          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-brand-muted">
            {description}
          </p>

          <div className="mt-8">
            {children}
          </div>

          <p className="mt-10 border-t border-neutral-200 pt-6 text-center text-xs leading-6 text-brand-muted">
            AttireX is currently a demonstration
            e-commerce platform. Use fictional
            information when testing.
          </p>

        </motion.div>

      </div>

    </section>
  )
}
