
import { useRef } from 'react'
import { Link } from 'react-router-dom'

import {
  ChevronRight,
  ArrowLeft,
  X,
} from 'lucide-react'

import { useCartStore } from '../store/cartStore'
import { getCartItemCount } from '../utils/cartCalculations'

import CartItem from '../components/cart/CartItem'
import EmptyCart from '../components/cart/EmptyCart'
import OrderSummary from '../components/cart/OrderSummary'

export default function Cart() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const items = useCartStore(
    (state) => state.items
  )

  const clearCart = useCartStore(
    (state) => state.clearCart
  )

  const itemCount = getCartItemCount(items)

  return (
    <section className="mx-auto min-h-[75vh] max-w-[1600px] px-5 pb-20 pt-10 sm:px-8 lg:px-12">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-xs text-brand-muted"
      >

        <Link
          to="/"
          className="hover:text-brand-black"
        >
          Home
        </Link>

        <ChevronRight size={14} />

        <span aria-current="page">
          Shopping Bag
        </span>

      </nav>

      {/* Page Heading */}
      <div className="border-b border-neutral-200 pb-8">

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
          Your Personal Collection
        </p>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
          Your Shopping Bag
        </h1>

        <p className="mt-4 text-sm text-brand-muted">

          {itemCount}{' '}
          {itemCount === 1 ? 'item' : 'items'}{' '}
          in your bag

        </p>

      </div>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-16">

          {/* Cart Products */}
          <div className="min-w-0">

            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">

              <h2 className="text-xs font-semibold uppercase tracking-widest">
                Your Items
              </h2>

              <button
                type="button"
                onClick={() =>
                  dialogRef.current?.showModal()
                }
                className="text-xs text-brand-muted underline underline-offset-4 hover:text-red-700"
              >
                Clear Bag
              </button>

            </div>

            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest"
            >
              <ArrowLeft size={17} />
              Continue Shopping
            </Link>

          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-36">

            <OrderSummary />

          </div>

        </div>
      )}

      {/* Clear Cart Confirmation */}
      <dialog
        ref={dialogRef}
        aria-labelledby="clear-cart-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md bg-brand-ivory p-6 shadow-xl backdrop:bg-black/50 sm:p-8"
      >

        <div className="flex items-center justify-between gap-4">

          <h2
            id="clear-cart-title"
            className="font-display text-3xl"
          >
            Clear Your Bag?
          </h2>

          <button
            type="button"
            aria-label="Close confirmation"
            onClick={() =>
              dialogRef.current?.close()
            }
          >
            <X size={22} />
          </button>

        </div>

        <p className="mt-5 text-sm leading-7 text-brand-muted">
          Are you sure you want to remove all
          products from your shopping bag?
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3">

          <button
            type="button"
            onClick={() =>
              dialogRef.current?.close()
            }
            className="border border-brand-black py-3 text-xs font-semibold uppercase tracking-widest"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close()
              clearCart()
            }}
            className="bg-brand-black py-3 text-xs font-semibold uppercase tracking-widest text-white"
          >
            Clear Bag
          </button>

        </div>

      </dialog>

    </section>
  )
}
