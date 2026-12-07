
import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Cart() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <ShoppingBag size={56} strokeWidth={1} />

      <h1 className="mt-6 font-display text-4xl">
        Your Shopping Bag
      </h1>

      <p className="mt-4 text-brand-muted">
        Your shopping bag is currently empty.
      </p>

      <Link
        to="/shop"
        className="mt-8 bg-brand-black px-8 py-4 text-sm text-white"
      >
        Continue Shopping
      </Link>

    </section>
  )
}
