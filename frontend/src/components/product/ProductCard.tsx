
import { Link } from 'react-router-dom'
import { Heart, ArrowUpRight, Star } from 'lucide-react'
import { motion } from 'motion/react'

import type { Product } from '../../types/product'
import { useWishlistStore } from '../../store/wishlistStore'
import {
  formatPrice,
  calculateDiscount,
} from '../../utils/formatters'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const isWishlisted = useWishlistStore(
    (state) => state.items.includes(product.id)
  )

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  )

  const discount = calculateDiscount(
    product.price,
    product.originalPrice
  )

  const productLink =
    `/product/${encodeURIComponent(product.slug)}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group"
    >

      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">

        <Link to={productLink}>
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Product Badge */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider ${
              product.badge === 'Sale'
                ? 'bg-red-700 text-white'
                : 'bg-white text-brand-black'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors hover:bg-neutral-100 sm:h-10 sm:w-10"
        >
          <Heart
            size={19}
            strokeWidth={1.5}
            className={
              isWishlisted
                ? 'fill-red-600 text-red-600'
                : 'text-brand-black'
            }
          />
        </button>

        {/* Desktop Quick View Link */}
        <Link
          to={productLink}
          className="absolute bottom-3 left-3 right-3 hidden translate-y-4 items-center justify-center gap-2 bg-white py-3 text-[10px] font-semibold uppercase tracking-widest opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:flex"
        >
          View Product
          <ArrowUpRight size={15} />
        </Link>

      </div>

      {/* Product Details */}
      <div className="pt-4">

        {/* Category and Rating */}
        <div className="flex flex-wrap items-center justify-between gap-2">

          <p className="text-[9px] font-medium uppercase tracking-widest text-brand-muted sm:text-[10px]">
            {product.category.replaceAll('-', ' ')}
          </p>

          {product.reviewCount > 0 && <div className="flex items-center gap-1">
            <Star
              size={12}
              className="fill-amber-500 text-amber-500"
            />

            <span className="text-[10px] text-brand-muted">
              {product.rating}
            </span>
          </div>}

        </div>

        {/* Product Name */}
        <Link
          to={productLink}
          className="mt-2 block text-sm font-medium transition-colors hover:text-brand-muted sm:text-base"
        >
          {product.name}
        </Link>

        {/* Price */}
        <div className="mt-2 flex flex-wrap items-center gap-2">

          <span className="text-sm font-semibold">
            {formatPrice(product.price)}
          </span>

          {discount > 0 && product.originalPrice && (
            <>
              <span className="text-xs text-brand-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>

              <span className="text-[10px] font-medium text-red-700">
                {discount}% OFF
              </span>
            </>
          )}

        </div>

        {/* Available Colours */}
        <div className="mt-3 flex flex-wrap items-center gap-2">

          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              aria-label={color.name}
              className="h-4 w-4 rounded-full border border-neutral-300"
              style={{ backgroundColor: color.hex }}
            />
          ))}

        </div>

        {/* Stock Status */}
        {product.stock === 0 && (
          <p className="mt-3 text-xs text-red-700">
            Out of stock
          </p>
        )}

      </div>

    </motion.article>
  )
}
