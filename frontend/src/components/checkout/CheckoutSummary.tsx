
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

import { products } from '../../data/products'
import { useCartStore } from '../../store/cartStore'

import type {
  DeliveryMethod,
  PaymentMethod,
} from '../../types/order'

import { calculateCartTotals } from '../../utils/cartCalculations'
import { getProductImageForColor } from '../../utils/productImages'
import { formatPrice } from '../../utils/formatters'

import { EXPRESS_DELIVERY_CHARGE } from './DeliveryOptions'

interface CheckoutSummaryProps {
  deliveryMethod: DeliveryMethod
  paymentMethod: PaymentMethod
  isSubmitting: boolean
}

export default function CheckoutSummary({
  deliveryMethod,
  paymentMethod,
  isSubmitting,
}: CheckoutSummaryProps) {
  const items = useCartStore(
    (state) => state.items
  )

  const couponCode = useCartStore(
    (state) => state.couponCode
  )

  const totals = calculateCartTotals(
    items,
    couponCode
  )

  const shipping =
    deliveryMethod === 'express'
      ? EXPRESS_DELIVERY_CHARGE
      : totals.shipping

  const total =
    totals.subtotal - totals.discount + shipping

  return (
    <aside className="border border-neutral-200 bg-white p-5 sm:p-7">

      <div className="flex items-center justify-between gap-3">

        <h2 className="font-display text-3xl">
          Your Order
        </h2>

        <Link
          to="/cart"
          className="text-xs underline underline-offset-4"
        >
          Edit Bag
        </Link>

      </div>

      <p className="mt-2 text-xs text-brand-muted">
        {totals.itemCount} items
      </p>

      <div className="mt-6 max-h-96 space-y-5 overflow-y-auto">

        {items.map((item) => {
          const product = products.find(
            (product) =>
              product.id === item.productId
          )

          if (!product) return null

          return (
            <div
              key={item.id}
              className="flex items-start gap-4"
            >

              <div className="relative w-16 shrink-0 sm:w-20">

                <img
                  src={getProductImageForColor(product, item.color)}
                  alt={`${product.name} - ${item.color}`}
                  className="aspect-[3/4] w-full object-cover"
                />

                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-black px-1 text-xs text-white">
                  {item.quantity}
                </span>

              </div>

              <div className="min-w-0 flex-1">

                <Link
                  to={`/product/${product.slug}`}
                  className="text-sm font-medium hover:underline"
                >
                  {product.name}
                </Link>

                <p className="mt-2 text-xs text-brand-muted">
                  {item.color} / {item.size}
                </p>

                <p className="mt-2 text-xs text-brand-muted">
                  Qty: {item.quantity}
                </p>

              </div>

              <span className="text-sm font-medium">
                {formatPrice(
                  product.price * item.quantity
                )}
              </span>

            </div>
          )
        })}

      </div>

      {couponCode && totals.isCouponValid && (
        <div className="mt-6 bg-green-50 p-3 text-xs text-green-700">
          Coupon applied: {couponCode}
        </div>
      )}

      <div className="mt-7 space-y-4 border-y border-neutral-200 py-6 text-sm">

        <div className="flex justify-between">
          <span className="text-brand-muted">
            Subtotal
          </span>
          <span>{formatPrice(totals.subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-brand-muted">
            Discount
          </span>
          <span className="text-green-700">
            -{formatPrice(totals.discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-brand-muted">
            Delivery
          </span>
          <span>
            {shipping === 0
              ? 'FREE'
              : formatPrice(shipping)}
          </span>
        </div>

      </div>

      <div className="mt-6 flex items-center justify-between">

        <span className="font-semibold">
          Total
        </span>

        <span className="text-2xl font-semibold">
          {formatPrice(total)}
        </span>

      </div>

      <p className="mt-2 text-xs text-brand-muted">
        Inclusive of applicable taxes
      </p>

      <button
        type="submit"
        form="checkout-form"
        disabled={isSubmitting || items.length === 0}
        className="mt-7 flex w-full items-center justify-center gap-3 bg-brand-black px-4 py-5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-neutral-700 disabled:opacity-50"
      >

        <ShoppingBag size={18} />

        {isSubmitting
          ? 'Processing...'
          : paymentMethod === 'online'
            ? 'Simulate Payment'
            : 'Place Demo Order'}

      </button>

      <p className="mt-4 text-center text-xs leading-5 text-brand-muted">
        Demo checkout. No real payment or shipment.
      </p>

    </aside>
  )
}
