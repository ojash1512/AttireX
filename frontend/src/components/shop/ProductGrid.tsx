
import { SearchX } from 'lucide-react'
import { motion } from 'motion/react'

import type { Product } from '../../types/product'
import ProductCard from '../product/ProductCard'

interface ProductGridProps {
  products: Product[]
  onReset: () => void
}

export default function ProductGrid({
  products,
  onReset,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[420px] flex-col items-center justify-center px-5 py-16 text-center"
      >

        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">

          <SearchX
            size={34}
            strokeWidth={1.3}
            className="text-brand-muted"
          />

        </div>

        <h2 className="font-display text-3xl">
          No products found
        </h2>

        <p className="mt-4 max-w-sm text-sm leading-7 text-brand-muted">
          We couldn't find any products matching
          your selection. Try changing your search
          or removing some filters.
        </p>

        <button
          type="button"
          onClick={onReset}
          className="mt-7 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
        >
          Clear All Filters
        </button>

      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3 2xl:grid-cols-4">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

    </div>
  )
}
