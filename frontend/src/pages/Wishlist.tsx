
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

import { products } from '../data/products'
import { useWishlistStore } from '../store/wishlistStore'
import ProductCard from '../components/product/ProductCard'

export default function Wishlist() {
  const items = useWishlistStore((state) => state.items)

  const clearWishlist = useWishlistStore(
    (state) => state.clearWishlist
  )

  const wishlistProducts = products.filter(
    (product) => items.includes(product.id)
  )

  return (
    <section className="mx-auto min-h-[70vh] max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">

      {/* Page Heading */}
      <div className="mb-12 text-center">

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand-muted">
          Your Personal Collection
        </p>

        <h1 className="font-display text-4xl sm:text-6xl">
          My Wishlist
        </h1>

        <p className="mt-4 text-sm text-brand-muted">
          {wishlistProducts.length}{' '}
          {wishlistProducts.length === 1 ? 'item' : 'items'} saved
        </p>

      </div>

      {wishlistProducts.length === 0 ? (

        /* Empty Wishlist */
        <div className="flex flex-col items-center py-16 text-center">

          <Heart
            size={60}
            strokeWidth={1}
            className="mb-6 text-neutral-400"
          />

          <h2 className="font-display text-3xl">
            Your wishlist is empty
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-muted">
            Save your favourite pieces and come back
            whenever you are ready to shop.
          </p>

          <Link
            to="/shop"
            className="mt-8 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
          >
            Explore Collection
          </Link>

        </div>

      ) : (

        <>
          {/* Wishlist Controls */}
          <div className="mb-6 flex justify-end">

            <button
              type="button"
              onClick={clearWishlist}
              className="border-b border-neutral-400 pb-1 text-xs text-brand-muted transition-colors hover:text-red-700"
            >
              Clear Wishlist
            </button>

          </div>

          {/* Saved Products */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">

            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        </>

      )}

    </section>
  )
}
