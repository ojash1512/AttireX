
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'

export default function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[480px] flex-col items-center justify-center px-5 py-16 text-center"
    >

      <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-neutral-100">

        <ShoppingBag
          size={50}
          strokeWidth={1.2}
          className="text-brand-muted"
        />

      </div>

      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
        The AttireX Experience
      </p>

      <h2 className="font-display text-4xl sm:text-5xl">
        Your bag is empty
      </h2>

      <p className="mt-5 max-w-md text-sm leading-7 text-brand-muted">
        Your next signature look is waiting.
        Explore our collection and discover
        pieces designed for your everyday style.
      </p>

      <Link
        to="/shop"
        className="mt-8 inline-flex items-center gap-3 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
      >
        Explore Collection
        <ArrowRight size={17} />
      </Link>

      <Link
        to="/wishlist"
        className="mt-5 text-xs text-brand-muted underline underline-offset-4"
      >
        View Your Wishlist
      </Link>

    </motion.div>
  )
}
