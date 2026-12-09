
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import type { Product } from '../../types/product'

import { products } from '../../data/products'

import ProductCard from './ProductCard'

interface RelatedProductsProps {
  product: Product
}

export default function RelatedProducts({
  product,
}: RelatedProductsProps) {
  const sameCategory = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  )

  const otherFeatured = products.filter(
    (item) =>
      item.category !== product.category &&
      item.id !== product.id &&
      item.isFeatured
  )

  const relatedProducts = [
    ...sameCategory,
    ...otherFeatured,
  ].slice(0, 4)

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <section className="border-t border-neutral-200 bg-white py-16 sm:py-24">

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
              Curated For You
            </p>

            <h2 className="font-display text-4xl sm:text-5xl">
              You May Also Like
            </h2>

            <p className="mt-4 text-sm text-brand-muted">
              Discover more pieces to complete
              your signature style.
            </p>

          </div>

          <Link
            to={`/shop?category=${product.category}`}
            className="group inline-flex items-center gap-3 self-start border-b border-brand-black pb-2 text-xs font-semibold uppercase tracking-widest sm:self-auto"
          >

            Explore More

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">

          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}

        </div>

      </div>

    </section>
  )
}
