
import { Link, NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  Package,
  UserRound,
  MapPin,
  Heart,
  ShoppingBag,
  ArrowUpRight,
} from 'lucide-react'

import { useAccountStore } from '../../store/accountStore'

const navigation = [
  {
    label: 'Overview',
    path: '/account',
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'My Orders',
    path: '/account/orders',
    icon: Package,
  },
  {
    label: 'My Profile',
    path: '/account/profile',
    icon: UserRound,
  },
  {
    label: 'Saved Addresses',
    path: '/account/addresses',
    icon: MapPin,
  },
  {
    label: 'My Wishlist',
    path: '/wishlist',
    icon: Heart,
  },
  {
    label: 'Shopping Bag',
    path: '/cart',
    icon: ShoppingBag,
  },
]

export default function AccountSidebar() {
  const profile = useAccountStore(
    (state) => state.profile
  )

  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join('') || 'AX'

  return (
    <aside className="border border-neutral-200 bg-white">

      {/* Customer Information */}

      <div className="border-b border-neutral-200 p-6 text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eeeae3] font-display text-3xl">
          {initials}
        </div>

        <h2 className="mt-4 break-words text-sm font-semibold">
          {profile.fullName}
        </h2>

        <p className="mt-2 break-all text-xs text-brand-muted">
          {profile.email || 'AttireX Demo Customer'}
        </p>

        <span className="mt-4 inline-block bg-neutral-100 px-3 py-2 text-[9px] font-semibold uppercase tracking-widest">
          Demo Account
        </span>

      </div>

      {/* Account Navigation */}

      <nav
        aria-label="Account navigation"
        className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-3 lg:grid-cols-1"
      >

        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-4 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-black text-white'
                    : 'text-brand-muted hover:bg-neutral-100 hover:text-brand-black'
                }`
              }
            >

              <Icon
                size={18}
                strokeWidth={1.6}
                className="shrink-0"
              />

              {item.label}

            </NavLink>
          )
        })}

      </nav>

      <div className="border-t border-neutral-200 p-5">

        <Link
          to="/shop"
          className="flex items-center justify-between text-xs font-medium"
        >

          Continue Shopping

          <ArrowUpRight size={16} />

        </Link>

      </div>

    </aside>
  )
}
