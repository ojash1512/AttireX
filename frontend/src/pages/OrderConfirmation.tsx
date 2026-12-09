
import { Link, useParams } from 'react-router-dom'

import {
  CheckCircle2,
  ArrowRight,
  Package,
  MapPin,
  CreditCard,
  Truck,
  PackageSearch,
} from 'lucide-react'

import { motion } from 'motion/react'

import { useOrderStore } from '../store/orderStore'
import { formatPrice } from '../utils/formatters'

export default function OrderConfirmation() {
  const { orderId } = useParams<{
    orderId: string
  }>()

  const order = useOrderStore(
    (state) =>
      state.orders.find(
        (item) => item.id === orderId
      )
  )

  if (!order) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-20 text-center">

        <PackageSearch
          size={60}
          strokeWidth={1.2}
          className="mb-6 text-brand-muted"
        />

        <h1 className="font-display text-4xl">
          Order Not Found
        </h1>

        <p className="mt-4 text-sm text-brand-muted">
          This demo order is unavailable on this device.
        </p>

        <Link
          to="/shop"
          className="mt-8 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Continue Shopping
        </Link>

      </section>
    )
  }

  const address = order.shippingAddress

  const orderDate = new Date(
    order.createdAt
  ).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">

      {/* Success Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >

        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-green-50">

          <CheckCircle2
            size={54}
            strokeWidth={1.5}
            className="text-green-700"
          />

        </div>

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-green-700">
          Order Confirmed
        </p>

        <h1 className="font-display text-4xl sm:text-5xl">
          Thank You, {address.firstName}.
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-brand-muted">
          Your AttireX demo order has been
          successfully placed. Your order details
          are available below.
        </p>

      </motion.div>

      {/* Order Reference */}

      <div className="mt-10 border border-neutral-200 bg-white p-6">

        <p className="text-xs uppercase tracking-widest text-brand-muted">
          Order Reference
        </p>

        <p className="mt-2 break-all text-sm font-semibold">
          {order.id}
        </p>

        <p className="mt-3 text-xs text-brand-muted">
          Placed on {orderDate}
        </p>

      </div>

      {/* Shipping and Payment Information */}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">

        <div className="border border-neutral-200 bg-white p-6">

          <h2 className="flex items-center gap-3 font-display text-xl">
            <MapPin size={21} />
            Shipping Address
          </h2>

          <div className="mt-5 space-y-1 text-sm leading-6 text-brand-muted">

            <p className="font-medium text-brand-black">
              {address.firstName} {address.lastName}
            </p>

            <p>{address.address}</p>

            {address.landmark && (
              <p>{address.landmark}</p>
            )}

            <p>
              {address.city}, {address.state}
            </p>

            <p>
              {address.pinCode}, {address.country}
            </p>

            <p>{address.phone}</p>

          </div>

        </div>

        <div className="border border-neutral-200 bg-white p-6">

          <h2 className="flex items-center gap-3 font-display text-xl">
            <CreditCard size={21} />
            Payment Information
          </h2>

          <p className="mt-5 text-sm font-medium">
            {order.paymentMethod === 'cod'
              ? 'Cash on Delivery'
              : 'Online Payment — Demo'}
          </p>

          <p className="mt-2 text-xs text-brand-muted">
            Payment status:{' '}
            {order.paymentStatus === 'pending'
              ? 'Pending'
              : 'Simulated'}
          </p>

          <h3 className="mt-6 flex items-center gap-3 text-sm font-semibold">
            <Truck size={20} />
            Delivery Method
          </h3>

          <p className="mt-3 text-sm text-brand-muted">
            {order.deliveryMethod === 'standard'
              ? 'Standard Delivery'
              : 'Express Delivery'}
          </p>

          <p className="mt-2 text-xs text-brand-muted">
            {order.deliveryMethod === 'standard'
              ? 'Demo estimate: 4–7 business days'
              : 'Demo estimate: 1–3 business days'}
          </p>

        </div>

      </div>

      {/* Ordered Products */}

      <div className="mt-6 border border-neutral-200 bg-white p-6">

        <h2 className="flex items-center gap-3 font-display text-2xl">

          <Package size={23} />

          Order Details

        </h2>

        <div className="mt-6 divide-y divide-neutral-200">

          {order.items.map((item, index) => (
            <div
              key={`${item.productId}-${index}`}
              className="flex items-start gap-4 py-5"
            >

              <img
                src={item.image}
                alt={item.name}
                className="aspect-[3/4] w-20 shrink-0 object-cover"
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

              <p className="text-sm font-semibold">
                {formatPrice(
                  item.price * item.quantity
                )}
              </p>

            </div>
          ))}

        </div>

        {/* Price Breakdown */}

        <div className="space-y-4 border-t border-neutral-200 pt-6 text-sm">

          <div className="flex justify-between">
            <span className="text-brand-muted">
              Subtotal
            </span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-brand-muted">
              Discount
            </span>
            <span className="text-green-700">
              -{formatPrice(order.discount)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-brand-muted">
              Delivery
            </span>
            <span>
              {order.shipping === 0
                ? 'FREE'
                : formatPrice(order.shipping)}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-neutral-200 pt-5">

            <span className="font-semibold">
              Order Total
            </span>

            <span className="text-2xl font-semibold">
              {formatPrice(order.total)}
            </span>

          </div>

        </div>

      </div>

      {/* Demo Notice */}

      <div className="mt-6 bg-neutral-100 p-5 text-center">

        <p className="text-sm font-medium">
          This is a demonstration order.
        </p>

        <p className="mt-2 text-xs leading-6 text-brand-muted">
          No real payment has been collected,
          no confirmation email has been sent,
          and no products will be shipped.
        </p>

      </div>

      <div className="mt-8 flex justify-center">

        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-brand-black px-8 py-5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-neutral-700"
        >

          Continue Shopping

          <ArrowRight size={18} />

        </Link>

      </div>

    </section>
  )
}
