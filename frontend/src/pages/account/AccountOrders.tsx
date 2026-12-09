
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Search,
  PackageSearch,
  X,
} from 'lucide-react'

import { useOrderStore } from '../../store/orderStore'

import type { OrderSortOption } from '../../types/account'

import OrderCard from '../../components/account/OrderCard'

export default function AccountOrders() {
  const orders = useOrderStore(
    (state) => state.orders
  )

  const [search, setSearch] = useState('')

  const [sort, setSort] =
    useState<OrderSortOption>('newest')

  const normalizedSearch =
    search.trim().toLowerCase()

  const filteredOrders = orders
    .filter((order) => {
      return (
        order.id.toLowerCase().includes(
          normalizedSearch
        ) ||
        order.items.some((item) =>
          item.name.toLowerCase().includes(
            normalizedSearch
          )
        )
      )
    })
    .sort((a, b) => {
      switch (sort) {
        case 'oldest':
          return (
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
          )

        case 'price-high':
          return b.total - a.total

        case 'price-low':
          return a.total - b.total

        case 'newest':
        default:
          return (
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          )
      }
    })

  return (
    <div>

      <h2 className="font-display text-3xl sm:text-4xl">
        My Orders
      </h2>

      <p className="mt-3 text-sm text-brand-muted">
        View and manage your previous demo purchases.
      </p>

      {/* Search and Sorting */}

      <div className="mt-8 flex flex-col gap-4 border border-neutral-200 bg-white p-4 sm:flex-row">

        <div className="flex min-w-0 flex-1 items-center gap-3 border border-neutral-300 px-4">

          <Search
            size={18}
            className="shrink-0 text-brand-muted"
          />

          <input
            type="search"
            value={search}
            aria-label="Search orders"
            placeholder="Search order ID or product..."
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="min-w-0 flex-1 py-3 text-sm outline-none"
          />

          {search && (
            <button
              type="button"
              aria-label="Clear order search"
              onClick={() => setSearch('')}
            >

              <X size={17} />

            </button>
          )}

        </div>

        <select
          aria-label="Sort orders"
          value={sort}
          onChange={(event) =>
            setSort(
              event.target.value as OrderSortOption
            )
          }
          className="border border-neutral-300 bg-white px-4 py-3 text-xs outline-none"
        >

          <option value="newest">
            Newest First
          </option>

          <option value="oldest">
            Oldest First
          </option>

          <option value="price-high">
            Order Value: High to Low
          </option>

          <option value="price-low">
            Order Value: Low to High
          </option>

        </select>

      </div>

      <p
        aria-live="polite"
        className="my-5 text-xs text-brand-muted"
      >
        Showing {filteredOrders.length} of {orders.length} orders
      </p>

      {/* Orders */}

      {filteredOrders.length === 0 ? (
        <div className="border border-neutral-200 bg-white px-5 py-16 text-center">

          <PackageSearch
            size={60}
            strokeWidth={1.2}
            className="mx-auto text-brand-muted"
          />

          <h3 className="mt-6 font-display text-3xl">
            {orders.length === 0
              ? 'No Orders Yet'
              : 'No Matching Orders'}
          </h3>

          <p className="mt-4 text-sm text-brand-muted">
            {orders.length === 0
              ? 'Your demo orders will appear here.'
              : 'Try searching with a different order reference or product name.'}
          </p>

          {orders.length === 0 ? (
            <Link
              to="/shop"
              className="mt-7 inline-block bg-brand-black px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white"
            >
              Explore Collection
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSort('newest')
              }}
              className="mt-7 border border-brand-black px-7 py-4 text-xs font-semibold uppercase tracking-widest"
            >
              Clear Search
            </button>
          )}

        </div>
      ) : (
        <div className="space-y-5">

          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
            />
          ))}

        </div>
      )}

    </div>
  )
}
