
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2 } from 'lucide-react'

import type { CartItem as CartItemType } from '../../types/cart'

import { products } from '../../data/products'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'

import { formatPrice } from '../../utils/formatters'
import { getProductQuantity } from '../../utils/cartCalculations'

import QuantitySelector from '../product/QuantitySelector'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({
  item,
}: CartItemProps) {
  const [error, setError] = useState('')

  const items = useCartStore(
    (state) => state.items
  )

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  )

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  )

  const wishlistItems = useWishlistStore(
    (state) => state.items
  )

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  )

  const product = products.find(
    (product) => product.id === item.productId
  )

  if (!product) {
    return (
      <div className="flex items-center justify-between gap-4 border-b border-neutral-200 py-6">

        <p className="text-sm text-brand-muted">
          This product is no longer available.
        </p>

        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          className="text-xs text-red-700 underline"
        >
          Remove
        </button>

      </div>
    )
  }

  const otherQuantity =
    getProductQuantity(items, product.id) -
    item.quantity

  const maxQuantity = Math.max(
    0,
    product.stock - otherQuantity
  )

  const productLink = `/product/${product.slug}`

  function handleQuantityChange(quantity: number) {
    const result = updateQuantity(
      item.id,
      quantity
    )

    setError(
      result.success ? '' : result.message
    )
  }

  function handleMoveToWishlist() {
    if (!wishlistItems.includes(item.productId)) {
      toggleWishlist(item.productId)
    }

    removeFromCart(item.id)
  }

  return (
    <article className="border-b border-neutral-200 py-6 sm:py-8">

      <div className="flex items-start gap-4 sm:gap-6">

        {/* Product Image */}
        <Link
          to={productLink}
          className="block w-24 shrink-0 overflow-hidden bg-neutral-200 sm:w-36"
        >

          <img
            src={product.images[0]}
            alt={product.name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
          />

        </Link>

        {/* Product Information */}
        <div className="min-w-0 flex-1">

          <p className="text-[10px] uppercase tracking-widest text-brand-muted">
            {product.category.replaceAll('-', ' ')}
          </p>

          <div className="mt-2 flex items-start justify-between gap-3">

            <Link
              to={productLink}
              className="font-display text-xl hover:underline sm:text-2xl"
            >
              {product.name}
            </Link>

            <button
              type="button"
              aria-label={`Remove ${product.name}`}
              onClick={() =>
                removeFromCart(item.id)
              }
              className="shrink-0 text-brand-muted hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>

          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-muted">

            <span>Colour: {item.color}</span>
            <span>Size: {item.size}</span>

          </div>

          <p className="mt-3 text-sm font-medium">
            {formatPrice(product.price)}
          </p>

          {/* Quantity and Total */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

            <QuantitySelector
              quantity={item.quantity}
              maxQuantity={maxQuantity}
              onChange={handleQuantityChange}
            />

            <p className="text-base font-semibold sm:text-lg">
              {formatPrice(
                product.price * item.quantity
              )}
            </p>

          </div>

          {item.quantity > maxQuantity && (
            <p className="mt-3 text-xs text-red-700">
              Available stock has changed.
              Please reduce the quantity.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-3 text-xs text-red-700"
            >
              {error}
            </p>
          )}

          {/* Cart Item Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-4">

            <button
              type="button"
              onClick={handleMoveToWishlist}
              className="flex items-center gap-2 text-xs text-brand-muted hover:text-brand-black"
            >
              <Heart size={15} />
              Move to Wishlist
            </button>

            <button
              type="button"
              onClick={() =>
                removeFromCart(item.id)
              }
              className="text-xs text-brand-muted underline underline-offset-4 hover:text-red-700"
            >
              Remove
            </button>

          </div>

        </div>

      </div>

    </article>
  )
}
