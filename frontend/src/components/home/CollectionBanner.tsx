
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { categories } from '../../data/categories'

export default function CollectionBanner() {
  const collectionImage = categories.find(
    (category) => category.slug === 'outerwear'
  )?.image

  return (
    <section className="grid overflow-hidden bg-[#24211e] lg:grid-cols-2">

      {/* Collection Image */}
      <div className="relative min-h-[420px] overflow-hidden lg:min-h-[620px]">

        <motion.img
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          src={collectionImage}
          alt="AttireX exclusive menswear collection"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

        <div className="absolute bottom-8 left-8 text-white">

          <p className="text-[10px] uppercase tracking-[0.3em]">
            AttireX Studio
          </p>

          <p className="mt-2 font-display text-3xl italic">
            The Signature Edit
          </p>

        </div>

      </div>

      {/* Collection Content */}
      <div className="flex flex-col justify-center px-8 py-20 text-white sm:px-16 lg:px-20 xl:px-28">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="mb-7 flex items-center gap-3">

            <span className="h-px w-10 bg-brand-sand" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-sand">
              The Exclusive Edit
            </p>

          </div>

          <h2 className="font-display text-5xl leading-tight sm:text-6xl xl:text-7xl">
            Beyond the
            <br />
            <span className="italic">
              Essentials.
            </span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-7 text-neutral-300 sm:text-base">
            Exceptional pieces for an extraordinary wardrobe.
            Discover refined silhouettes, thoughtful details
            and timeless designs that make every moment
            a statement.
          </p>

          <Link
            to="/collections"
            className="group mt-10 inline-flex items-center gap-5 border border-white px-7 py-4 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 hover:bg-white hover:text-brand-black"
          >
            Discover Collection

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

          <div className="mt-12 flex items-center gap-4">

            <span className="text-xs">02</span>

            <span className="h-px w-16 bg-neutral-500" />

            <span className="text-[10px] uppercase tracking-widest text-neutral-400">
              The Exclusive Collection
            </span>

          </div>

        </motion.div>

      </div>

    </section>
  )
}
