
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  Tag,
  X,
  ShieldCheck,
  Truck,
} from 'lucide-react'

import { useCartStore } from '../../store/cartStore'

import { calculateCartTotals } from '../../utils/cartCalculations'

import { formatPrice } from '../../utils/formatters'

export default function OrderSummary() {
  const items = useCartStore(
    (state) => state.items
  )

  const couponCode = useCartStore(
    (state) => state.couponCode
  )

  const applyCoupon = useCartStore(
    (state) => state.applyCoupon
  )

  const removeCoupon = useCartStore(
    (state) => state.removeCoupon
  )

  const [couponInput, setCouponInput] = useState('')

  const [couponMessage, setCouponMessage] = useState('')

  const totals = calculateCartTotals(
    items,
    couponCode
  )

  function handleApplyCoupon() {
    const code = couponInput.trim().toUpperCase()

    if (!code) {
      setCouponMessage('Please enter a coupon code.')
      return
    }

    applyCoupon(code)

    const currentCart = useCartStore.getState()

    const updatedTotals = calculateCartTotals(
      currentCart.items,
      currentCart.couponCode
    )

    if (
      currentCart.couponCode === code &&
      updatedTotals.isCouponValid
    ) {
      setCouponMessage('')
      setCouponInput('')
    } else {
      setCouponMessage(
        'Invalid coupon or coupon requirements not met.'
      )
    }
  }

  function handleRemoveCoupon() {
    removeCoupon()
    setCouponInput('')
    setCouponMessage('')
  }

  return (
    <aside className="border border-neutral-200 bg-white p-5 sm:p-7">

      {/* Heading */}

      <h2 className="font-display text-3xl">
        Order Summary
      </h2>

      <p className="mt-2 text-xs text-brand-muted">
        {totals.itemCount}{' '}
        {totals.itemCount === 1 ? 'item' : 'items'} in your bag
      </p>

      {/* Coupon Section */}

      <div className="mt-7 border-b border-neutral-200 pb-6">

        <label
          htmlFor="coupon"
          className="mb-3 flex items-center gap-2 text-sm font-medium"
        >
          <Tag size={17} />
          Discount Code
        </label>

        {couponCode && totals.isCouponValid ? (
          <div className="flex items-center justify-between gap-3 border border-green-200 bg-green-50 p-4">

            <div>

              <p className="text-sm font-semibold text-green-800">
                {couponCode}
              </p>

              <p className="mt-1 text-xs text-green-700">
                You saved {formatPrice(totals.discount)}
              </p>

            </div>

            <button
              type="button"
              onClick={handleRemoveCoupon}
              aria-label="Remove coupon"
              className="text-green-800 hover:text-red-700"
            >
              <X size={18} />
            </button>

          </div>
        ) : (
          <div className="flex">

            <input
              id="coupon"
              type="text"
              value={couponInput}
              placeholder="Enter coupon code"
              onChange={(event) => {
                setCouponInput(
                  event.target.value.toUpperCase()
                )
                setCouponMessage('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  handleApplyCoupon()
                }
              }}
              className="min-w-0 flex-1 border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-brand-black"
            />

            <button
              type="button"
              onClick={handleApplyCoupon}
              className="bg-brand-black px-5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-neutral-700"
            >
              Apply
            </button>

          </div>
        )}

        {couponMessage && (
          <p
            role="alert"
            className="mt-3 text-xs text-red-700"
          >
            {couponMessage}
          </p>
        )}

        <p className="mt-3 text-xs text-brand-muted">
          Try ATTIREX10 for a discount on eligible orders.
        </p>

      </div>

      {/* Price Breakdown */}

      <div className="space-y-5 border-b border-neutral-200 py-6 text-sm">

        <div className="flex items-center justify-between">

          <span className="text-brand-muted">
            Subtotal
          </span>

          <span className="font-medium">
            {formatPrice(totals.subtotal)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-brand-muted">
            Discount
          </span>

          <span className="font-medium text-green-700">
            -{formatPrice(totals.discount)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-brand-muted">
            Shipping
          </span>

          <span
            className={`font-medium ${
              totals.shipping === 0
                ? 'text-green-700'
                : 'text-brand-black'
            }`}
          >
            {totals.shipping === 0
              ? 'FREE'
              : formatPrice(totals.shipping)}
          </span>

        </div>

      </div>

      {/* Final Total */}

      <div className="mt-6 flex items-center justify-between">

        <span className="text-base font-semibold">
          Total
        </span>

        <span className="text-2xl font-semibold">
          {formatPrice(
            totals.subtotal -
            totals.discount +
            totals.shipping
          )}
        </span>

      </div>

      <p className="mt-2 text-xs text-brand-muted">
        Inclusive of applicable taxes
      </p>

      {/* Savings */}

      {totals.discount > 0 && (
        <div className="mt-5 bg-green-50 p-3 text-center text-xs font-medium text-green-700">

          You are saving {formatPrice(totals.discount)} on this order.

        </div>
      )}

      {/* Checkout Button */}

      {items.length > 0 ? (
        <Link
          to="/checkout"
          className="mt-7 flex w-full items-center justify-center gap-3 bg-brand-black px-4 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
        >
          Proceed to Checkout

          <ArrowRight size={17} />

        </Link>
      ) : (
        <button
          type="button"
          disabled
          className="mt-7 w-full bg-neutral-300 px-4 py-5 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Proceed to Checkout
        </button>
      )}

      {/* Continue Shopping */}

      <Link
        to="/shop"
        className="mt-5 block text-center text-xs font-medium underline underline-offset-4 hover:text-brand-muted"
      >
        Continue Shopping
      </Link>

      {/* Checkout Information */}

      <div className="mt-7 space-y-4 border-t border-neutral-200 pt-6">

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={19}
            strokeWidth={1.5}
          />

          <span className="text-xs text-brand-muted">
            Demo Checkout — No Real Payment
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Truck
            size={19}
            strokeWidth={1.5}
          />

          <span className="text-xs text-brand-muted">
            Complimentary shipping on orders above ₹1,499
          </span>

        </div>

      </div>

    </aside>
  )
}
