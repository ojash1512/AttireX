import { useAuthStore } from '../store/authStore'

import { useCartStore } from '../store/cartStore'
import { getCartItemCount } from '../utils/cartCalculations'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'New Arrivals', path: '/new-arrivals' },
  { name: 'Collections', path: '/collections' },
]

export default function Navbar() {
  const user = useAuthStore(state => state.user)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  const cartCount = useCartStore(
    (state) => getCartItemCount(state.items)
  )

  const navigate = useNavigate()

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!searchQuery.trim()) return

    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
    setSearchOpen(false)
    setSearchQuery('')
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-brand-ivory">

      {/* Announcement Bar */}
      <div className="bg-brand-black px-4 py-2.5 text-center text-[10px] font-medium tracking-[0.15em] text-white sm:text-xs">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,499
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 lg:px-12">

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen)
            setSearchOpen(false)
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-xl font-extrabold tracking-[0.2em] sm:text-2xl"
        >
          ATTIREX
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors hover:text-brand-black ${
                  isActive
                    ? 'text-brand-black after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-brand-black'
                    : 'text-neutral-500'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-4 sm:gap-6">

          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen)
              setMobileMenuOpen(false)
            }}
            className="transition-colors hover:text-neutral-500"
          >
            {searchOpen ? <X size={22} /> : <Search size={22} />}
          </button>

          <Link
            to={user ? "/account" : "/login"}
            aria-label="My account"
            className="hidden transition-colors hover:text-neutral-500 sm:block"
          >
            <UserRound size={22} />
          </Link>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden transition-colors hover:text-neutral-500 sm:block"
          >
            <Heart size={22} />
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
            className="relative transition-colors hover:text-brand-muted"
          >
          <ShoppingBag size={22} strokeWidth={1.7} />

          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-black px-1 text-[10px] font-medium text-white">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>

        </div>
      </div>

      {/* Search Panel */}
      {searchOpen && (
        <div className="border-t border-neutral-200 bg-white px-5 py-6 lg:px-12">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-3xl items-center gap-4 border-b border-neutral-400 pb-3"
          >
            <Search size={22} />

            <input
              autoFocus
              type="search"
              aria-label="Search catalogue"
              placeholder="Search for shirts, jackets, trousers..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none sm:text-base"
            />

            <button type="submit" aria-label="Submit search">
              <ArrowRight size={22} />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-neutral-200 bg-brand-ivory px-6 py-6 lg:hidden">

          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium ${
                    isActive ? 'text-brand-black' : 'text-neutral-500'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-5 border-t border-neutral-200 pt-6">

            <Link
              to={user ? "/account" : "/login"}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 text-sm"
            >
              <UserRound size={20} />
              My Account
            </Link>

            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 text-sm"
            >
              <Heart size={20} />
              My Wishlist
            </Link>

          </div>
        </nav>
      )}

    </header>
  )
}
