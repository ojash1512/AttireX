
import { Link } from 'react-router-dom'

import {
  ArrowUpRight,
  Package,
  CalendarDays,
} from 'lucide-react'

import type { Order } from '../../types/order'

import { formatPrice } from '../../utils/formatters'

interface OrderCardProps {
  order: Order
}

export default function OrderCard({
  order,
}: OrderCardProps) {
  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const orderDate = new Date(
    order.createdAt
  ).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <article className="border border-neutral-200 bg-white">

      {/* Order Header */}

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 bg-neutral-50 p-5">

        <div className="min-w-0">

          <p className="text-[10px] uppercase tracking-widest text-brand-muted">
            Order Reference
          </p>

          <p className="mt-2 break-all text-sm font-semibold">
            {order.id}
          </p>

          <p className="mt-3 flex items-center gap-2 text-xs text-brand-muted">

            <CalendarDays size={14} />

            {orderDate}

          </p>

        </div>

        <span className="bg-green-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-green-700">
          Demo Confirmed
        </span>

      </div>

      {/* Order Products */}

      <div className="space-y-4 p-5">

        {order.items.slice(0, 2).map(
          (item, index) => (
            <div
              key={`${item.productId}-${index}`}
              className="flex items-start gap-4"
            >

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="aspect-[3/4] w-16 shrink-0 bg-neutral-100 object-cover"
              />

              <div className="min-w-0 flex-1">

                <Link
                  to={`/product/${item.slug}`}
                  className="text-sm font-medium hover:underline"
                >
                  {item.name}
                </Link>

                <p className="mt-2 text-xs text-brand-muted">
                  {item.color} / {item.size}
                </p>

                <p className="mt-2 text-xs text-brand-muted">
                  Quantity: {item.quantity}
                </p>

              </div>

              <span className="text-sm font-medium">
                {formatPrice(
                  item.price * item.quantity
                )}
              </span>

            </div>
          )
        )}

        {order.items.length > 2 && (
          <p className="text-xs text-brand-muted">
            + {order.items.length - 2} more
            product entries
          </p>
        )}

      </div>

      {/* Order Footer */}

      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-neutral-200 p-5">

        <div>

          <p className="flex items-center gap-2 text-xs text-brand-muted">

            <Package size={15} />

            {itemCount} {itemCount === 1 ? 'item' : 'items'}

          </p>

          <p className="mt-2 text-lg font-semibold">
            {formatPrice(order.total)}
          </p>

          <p className="mt-1 text-xs text-brand-muted">
            {order.paymentMethod === 'cod'
              ? 'Cash on Delivery'
              : 'Online Payment — Demo'}
          </p>

        </div>

        <Link
          to={`/order-confirmation/${order.id}`}
          className="inline-flex items-center gap-2 border border-brand-black px-4 py-3 text-[10px] font-semibold uppercase tracking-widest transition-colors hover:bg-brand-black hover:text-white"
        >

          View Details

          <ArrowUpRight size={15} />

        </Link>

      </div>

    </article>
  )
}
