
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

import { categories } from '../../data/categories'

export default function ShopByCategory() {
  return (
    <section className="bg-brand-ivory py-16 sm:py-24">

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted sm:text-xs">
            Explore Our Collection
          </p>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl">
            Shop by Category
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
            Find your signature style in our curated collections,
            designed for every occasion.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">

          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >
              <Link
                to={`/shop?category=${category.slug}`}
                className="group block"
              >

                {/* Category Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">

                  <img
                    src={category.image}
                    alt={`Shop men's ${category.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                  {/* Hover Button */}
                  <div className="absolute bottom-4 left-4 right-4 hidden translate-y-4 bg-white px-4 py-3 text-center text-xs font-semibold uppercase tracking-widest opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:block">
                    Explore Collection
                  </div>

                </div>

                {/* Category Information */}
                <div className="mt-4 flex items-center justify-between gap-2">

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-[11px] text-brand-muted sm:text-sm">
                      {category.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.5}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </div>

              </Link>
            </motion.div>
          ))}

        </div>

        {/* View All Collections */}
        <div className="mt-12 flex justify-center">

          <Link
            to="/collections"
            className="group flex items-center gap-3 border-b border-brand-black pb-2 text-xs font-semibold uppercase tracking-widest"
          >
            View All Collections

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>

    </section>
  )
}
