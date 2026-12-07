
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import heroImage from '../../assets/hero.png'

export default function Hero() {
  return (
    <section className="relative grid min-h-[650px] overflow-hidden bg-[#eeeae3] lg:grid-cols-2">

      {/* Left Content */}
      <div className="relative flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-brand-black" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] sm:text-xs">
            The Modern Essentials
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-5xl leading-[1.08] tracking-tight sm:text-7xl xl:text-[88px]"
        >
          Style Beyond
          <br />

          <span className="italic">
            Ordinary.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-7 max-w-md text-sm leading-7 text-neutral-600 sm:text-base"
        >
          Discover a new perspective on everyday dressing.
          Timeless silhouettes, refined details and effortless
          style for the modern man.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <Link
            to="/shop"
            className="group flex items-center gap-5 bg-brand-black px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-neutral-700"
          >
            Shop Collection

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/new-arrivals"
            className="group flex items-center gap-2 border-b border-brand-black py-2 text-xs font-semibold uppercase tracking-widest"
          >
            New Arrivals

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Collection Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 flex items-center gap-4"
        >
          <span className="text-xs font-semibold">01</span>

          <span className="h-px w-16 bg-neutral-400" />

          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            The Signature Collection
          </span>
        </motion.div>

      </div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-[450px] overflow-hidden lg:min-h-[650px]"
      >
        <motion.img
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src={heroImage}
          alt="AttireX signature menswear collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

        {/* Image Caption */}
        <div className="absolute bottom-8 left-8 text-white sm:bottom-12 sm:left-12">

          <p className="text-[10px] font-medium uppercase tracking-[0.3em]">
            AttireX Studio
          </p>

          <p className="mt-2 font-display text-3xl italic">
            The Art of Dressing.
          </p>

        </div>

        {/* Collection Badge */}
        <div className="absolute right-6 top-6 border border-white/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white">
          Signature Edit
        </div>

      </motion.div>

    </section>
  )
}
