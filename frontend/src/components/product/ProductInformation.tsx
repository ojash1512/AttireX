
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { useState } from 'react'

import {
  Heart,
  Star,
  ShoppingBag,
  Truck,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

import type { Product } from '../../types/product'

import { useWishlistStore } from '../../store/wishlistStore'

import {
  formatPrice,
  calculateDiscount,
} from '../../utils/formatters'

import QuantitySelector from './QuantitySelector'
import SizeGuide from './SizeGuide'
import ProductAccordion from './ProductAccordion'

interface ProductInformationProps {
  product: Product
  selectedColor: string
  onColorChange: (color: string) => void
}

export default function ProductInformation({
  product,
  selectedColor,
  onColorChange,
}: ProductInformationProps) {

  const [selectedSize, setSelectedSize] = useState('')

  const [quantity, setQuantity] = useState(
    product.stock > 0 ? 1 : 0
  )

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const isWishlisted = useWishlistStore(
    (state) => state.items.includes(product.id)
  )

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  )

  const addToCart = useCartStore(
    (state) => state.addToCart
  )
  const cartItems = useCartStore((state) => state.items)

  const variant = product.variants.find(v => v.color === selectedColor && v.size === selectedSize)
  const quantityInCart = cartItems.filter(item => item.productId === product.id && item.color === selectedColor && item.size === selectedSize).reduce((n, item) => n + item.quantity, 0)
  const remainingStock = Math.max(0, (selectedSize ? variant?.stock ?? 0 : product.stock) - quantityInCart)

  const discount = calculateDiscount(
    product.price,
    product.originalPrice
  )

  const isOutOfStock = product.stock <= 0

  const effectiveQuantity = 
  remainingStock === 0 ? 0 : Math.max(1, Math.min(quantity, remainingStock))

  const totalPrice = product.price * effectiveQuantity

  function handleAddToBag() {
    if (isOutOfStock) {
      setFeedback({
        type: 'error',
        message: 'This product is currently out of stock.',
      })
      return
    }
    if (!selectedSize) {
      setFeedback({
        type: 'error',
        message: 'Please select a size before adding to the bag.',
      })
      return
    }
    if (!selectedColor) {
      setFeedback({
        type: 'error',
        message: 'Please select a color before adding to the bag.',
      })
      return
    }
    if (effectiveQuantity < 1 || effectiveQuantity > remainingStock) {
      setFeedback({
        type: 'error',
        message: `Please select a quantity between 1 and ${remainingStock}.`,
      })
      return
    }
    const result = addToCart({
      productId: product.id,
      color: selectedColor,
      size: selectedSize,
      quantity: effectiveQuantity,
    })

    setFeedback({
      type: result.success ? 'success' : 'error',
      message: result.message,
    })
    if (result.success) {
      setQuantity(
        remainingStock - effectiveQuantity > 0 ? 1 : 0
      )
    }
  }
    

  return (
    <div className="w-full">

      {/* Product Category */}
      <div className="flex flex-wrap items-center gap-3">

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
          {product.category.replaceAll('-', ' ')}
        </p>

        {product.badge && (
          <span className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest ${
            product.badge === 'Sale'
              ? 'bg-red-700 text-white'
              : 'bg-neutral-200 text-brand-black'
          }`}>
            {product.badge}
          </span>
        )}

      </div>

      {/* Product Name */}
      <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl xl:text-6xl">
        {product.name}
      </h1>

      {/* Product Rating */}
      {product.reviewCount > 0 && <div className="mt-5 flex flex-wrap items-center gap-3">

        <div
          className="flex items-center gap-1"
          aria-label={`${product.rating} out of 5 stars`}
        >

          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={15}
              fill={
                index < Math.round(product.rating)
                  ? '#b58b39'
                  : 'none'
              }
              className="text-[#b58b39]"
            />
          ))}

        </div>

        <span className="text-xs font-medium">
          {product.rating.toFixed(1)}
        </span>

        <span className="text-xs text-brand-muted">
          ({product.reviewCount} reviews)
        </span>

      </div>}

      {/* Product Price */}
      <div className="mt-6 flex flex-wrap items-center gap-4">

        <span className="text-3xl font-semibold">
          {formatPrice(product.price)}
        </span>

        {product.originalPrice &&
          product.originalPrice > product.price && (
            <span className="text-lg text-brand-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}

        {discount > 0 && (
          <span className="bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            {discount}% OFF
          </span>
        )}

      </div>

      <p className="mt-2 text-xs text-brand-muted">
        Inclusive of applicable taxes
      </p>

      {/* Description */}
      <p className="mt-6 text-sm leading-7 text-brand-muted sm:text-base">
        {product.description}
      </p>

      <div className="my-7 border-t border-neutral-200" />

      {/* Colour Selection */}
      <div>

        <p className="text-xs font-semibold uppercase tracking-widest">
          Colour:
          <span className="ml-2 font-normal normal-case tracking-normal text-brand-muted">
            {selectedColor}
          </span>
        </p>

        <div className="mt-4 flex flex-wrap gap-3">

          {product.colors.map((color) => {
            const isSelected =
              selectedColor === color.name

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Select ${color.name}`}
                aria-pressed={isSelected}
                onClick={() => {
                  onColorChange(color.name)
                  setFeedback(null)
                }}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                  isSelected
                    ? 'border-brand-black ring-1 ring-brand-black'
                    : 'border-neutral-300 hover:border-brand-black'
                }`}
              >

                <span
                  className="h-8 w-8 rounded-full border border-neutral-200"
                  style={{
                    backgroundColor: color.hex,
                  }}
                />

              </button>
            )
          })}

        </div>

      </div>

      {/* Size Selection */}
      <div className="mt-8">

        <div className="flex items-center justify-between gap-3">

          <p className="text-xs font-semibold uppercase tracking-widest">
            Select Size

            {selectedSize && (
              <span className="ml-2 font-normal text-brand-muted">
                : {selectedSize}
              </span>
            )}

          </p>

          <SizeGuide category={product.category} />

        </div>

        <div className="mt-4 flex flex-wrap gap-3">

          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={selectedSize === size}
              onClick={() => {
                setSelectedSize(size)
                setFeedback(null)
              }}
              className={`flex h-12 min-w-12 items-center justify-center border px-3 text-xs font-medium transition-colors ${
                selectedSize === size
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-neutral-300 bg-white hover:border-brand-black'
              }`}
            >
              {size}
            </button>
          ))}

        </div>

      </div>

      {/* Stock Availability */}
      <div className="mt-6">

        {isOutOfStock ? (
          <p className="flex items-center gap-2 text-xs font-medium text-red-700">
            <span className="h-2 w-2 rounded-full bg-red-600" />
            Out of Stock
          </p>
        ) : product.stock <= 5 ? (
          <p className="flex items-center gap-2 text-xs font-medium text-amber-700">
            <span className="h-2 w-2 rounded-full bg-amber-600" />
            Only {product.stock} units remaining
          </p>
        ) : (
          <p className="flex items-center gap-2 text-xs font-medium text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            In Stock — Ready to Ship
          </p>
        )}

      </div>

      {/* Quantity Selection */}
      <div className="mt-7 flex items-center justify-between">

        <p className="text-xs font-semibold uppercase tracking-widest">
          Quantity
        </p>

        <QuantitySelector
          quantity={effectiveQuantity}
          maxQuantity={remainingStock}
          onChange={(value) => {
            setQuantity(value)
            setFeedback(null)
          }}
        />

      </div>

      {/* Purchase Button */}
      <button
        type="button"
        disabled={isOutOfStock || remainingStock === 0}
        onClick={handleAddToBag}
        className="mt-7 flex w-full items-center justify-center gap-3 bg-brand-black px-5 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700 disabled:bg-neutral-400"
      >

        <ShoppingBag size={19} />

        {isOutOfStock
          ? 'Out of Stock'
          : remainingStock === 0
            ? 'Maximum Stock Added'
            : `Add to Bag — ${formatPrice(totalPrice)}`}

      </button>

      {/* Wishlist Button */}
      <button
        type="button"
        aria-pressed={isWishlisted}
        onClick={() => toggleWishlist(product.id)}
        className="mt-3 flex w-full items-center justify-center gap-3 border border-brand-black px-5 py-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-neutral-100"
      >

        <Heart
          size={19}
          fill={isWishlisted ? '#b91c1c' : 'none'}
          className={
            isWishlisted ? 'text-red-700' : ''
          }
        />

        {isWishlisted
          ? 'Saved to Wishlist'
          : 'Add to Wishlist'}

      </button>

      {/* Validation Feedback */}
      {feedback && (
        <div
          role="status"
          className={`mt-4 flex items-start gap-3 border p-4 text-xs leading-6 ${
            feedback.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >

          {feedback.type === 'success' ? (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
          )}
          {feedback.message}
        </div>
      )}

      {feedback?.type === 'success' && (
        <Link
          to="/cart"
          className="mt-3 block border border-brand-black px-5 py-4 text-center text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-brand-black hover:text-white"
        >
          View Shopping Bag
        </Link>
      )}

      {/* Shopping Benefits */}
      <div className="mt-8 grid grid-cols-3 gap-3 border-y border-neutral-200 py-6">

        {[
          { icon: Truck, label: 'Shipping' },
          { icon: RefreshCw, label: 'Easy Returns' },
          { icon: ShieldCheck, label: 'Secure Checkout' },
        ].map((benefit) => {
          const Icon = benefit.icon

          return (
            <div
              key={benefit.label}
              className="flex flex-col items-center gap-3 text-center"
            >

              <Icon size={23} strokeWidth={1.4} />

              <p className="text-[10px] text-brand-muted">
                {benefit.label}
              </p>

            </div>
          )
        })}

      </div>

      <p className="mt-5 text-xs text-brand-muted">
        Product SKU: {product.id}
      </p>

      {/* Expandable Product Details */}
      <ProductAccordion product={product} />

    </div>
  )
}
