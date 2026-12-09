
import { Link } from 'react-router-dom'

import {
  Package,
  Heart,
  Wallet,
  MapPin,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'

import { motion } from 'motion/react'

import { useAccountStore } from '../../store/accountStore'
import { useOrderStore } from '../../store/orderStore'
import { useWishlistStore } from '../../store/wishlistStore'

import { formatPrice } from '../../utils/formatters'

import AccountStatCard from '../../components/account/AccountStatCard'
import OrderCard from '../../components/account/OrderCard'

export default function AccountOverview() {
  const profile = useAccountStore(
    (state) => state.profile
  )

  const addresses = useAccountStore(
    (state) => state.addresses
  )

  const orders = useOrderStore(
    (state) => state.orders
  )

  const wishlistItems = useWishlistStore(
    (state) => state.items
  )

  const totalOrderValue = orders.reduce(
    (total, order) => total + order.total,
    0
  )

  const firstName =
    profile.fullName.trim().split(/\s+/)[0] ||
    'Customer'

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 2)

  const statistics = [
    {
      title: 'Total Orders',
      value: orders.length,
      description: 'Your demo purchases',
      icon: Package,
      link: '/account/orders',
    },
    {
      title: 'Wishlist Items',
      value: wishlistItems.length,
      description: 'Your saved favourites',
      icon: Heart,
      link: '/wishlist',
    },
    {
      title: 'Order Value',
      value: formatPrice(totalOrderValue),
      description: 'Total demo order value',
      icon: Wallet,
      link: '/account/orders',
    },
    {
      title: 'Saved Addresses',
      value: addresses.length,
      description: 'Your delivery addresses',
      icon: MapPin,
      link: '/account/addresses',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >

      {/* Welcome Heading */}

      <h2 className="font-display text-3xl sm:text-4xl">
        Welcome Back, {firstName}.
      </h2>

      <p className="mt-3 text-sm text-brand-muted">
        Here's what's happening with your account.
      </p>

      {/* Statistics */}

      <div className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">

        {statistics.map((statistic) => (
          <AccountStatCard
            key={statistic.title}
            {...statistic}
          />
        ))}

      </div>

      {/* Collection Banner */}

      <div className="mt-8 bg-[#24211e] p-7 text-white sm:p-10">

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
          The AttireX Experience
        </p>

        <h3 className="mt-5 font-display text-3xl sm:text-4xl">
          Your Style. Your Story.
        </h3>

        <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
          Discover timeless essentials and
          thoughtfully curated collections
          for your everyday wardrobe.
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-3 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-widest text-brand-black"
        >

          Explore Collection

          <ArrowUpRight size={16} />

        </Link>

      </div>

      {/* Recent Orders */}

      <div className="mt-10">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <h3 className="font-display text-3xl">
            Recent Orders
          </h3>

          <Link
            to="/account/orders"
            className="inline-flex items-center gap-2 text-xs font-semibold"
          >

            View All Orders

            <ArrowRight size={16} />

          </Link>

        </div>

        {recentOrders.length === 0 ? (
          <div className="border border-neutral-200 bg-white px-5 py-14 text-center">

            <Package
              size={48}
              strokeWidth={1.2}
              className="mx-auto text-brand-muted"
            />

            <h4 className="mt-5 font-display text-2xl">
              No Orders Yet
            </h4>

            <p className="mt-3 text-sm text-brand-muted">
              Your orders will appear here
              once you complete a demo purchase.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-block bg-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white"
            >
              Start Shopping
            </Link>

          </div>
        ) : (
          <div className="space-y-5">

            {recentOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
              />
            ))}

          </div>
        )}

      </div>

    </motion.div>
  )
}
