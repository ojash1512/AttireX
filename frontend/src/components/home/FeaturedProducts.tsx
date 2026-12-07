
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'

import { products } from '../../data/products'
import ProductCard from '../product/ProductCard'

export default function FeaturedProducts() {
  const featuredProducts = products
    .filter((product) => product.isFeatured)
    .slice(0, 4)

  return (
    <section className="border-t border-neutral-200 bg-white py-16 sm:py-24">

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
            The AttireX Edit
          </p>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl">
            Trending Now
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
            Discover the pieces defining modern menswear.
            Curated essentials for every wardrobe.
          </p>

        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {/* Explore All Products */}
        <div className="mt-14 flex justify-center">

          <Link
            to="/shop"
            className="group flex items-center gap-4 border border-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 hover:bg-brand-black hover:text-white"
          >
            Explore All Products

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
