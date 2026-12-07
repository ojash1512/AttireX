
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowUp,
  CreditCard,
  Smartphone,
  Wallet,
} from 'lucide-react'

const footerSections = [
  {
    title: 'Shop',
    links: [
      { name: 'Shirts', path: '/shop?category=shirts' },
      { name: 'T-Shirts', path: '/shop?category=t-shirts' },
      { name: 'Trousers', path: '/shop?category=trousers' },
      { name: 'Outerwear', path: '/shop?category=outerwear' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { name: 'Shop All', path: '/shop' },
      { name: 'New Arrivals', path: '/new-arrivals' },
      { name: 'Collections', path: '/collections' },
    ],
  },
  {
    title: 'Your Account',
    links: [
      { name: 'My Account', path: '/login' },
      { name: 'My Wishlist', path: '/wishlist' },
      { name: 'Shopping Bag', path: '/cart' },
    ],
  },
]

const paymentMethods = [
  { icon: CreditCard, name: 'Cards' },
  { icon: Smartphone, name: 'UPI' },
  { icon: Wallet, name: 'Wallets' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-black text-white">

      <div className="mx-auto max-w-[1600px] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20">

        {/* Main Footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* Brand Information */}
          <div>

            <Link
              to="/"
              className="inline-block text-3xl font-bold tracking-[0.25em]"
            >
              ATTIREX
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-neutral-400">
              Redefining modern menswear through timeless
              design, refined essentials and effortless
              everyday style.
            </p>

            <Link
              to="/#newsletter"
              className="mt-6 inline-flex items-center gap-2 border-b border-neutral-500 pb-1 text-xs font-medium uppercase tracking-widest transition-colors hover:text-brand-sand"
            >
              Join Our Community
              <ArrowUpRight size={15} />
            </Link>

          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>

              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">
                {section.title}
              </h3>

              <ul className="space-y-4">

                {section.links.map((link) => (
                  <li key={link.name}>

                    <Link
                      to={link.path}
                      className="text-sm text-neutral-400 transition-colors duration-200 hover:text-white"
                    >
                      {link.name}
                    </Link>

                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

        {/* Footer Bottom */}
        <div className="mt-14 border-t border-neutral-800 py-7">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            {/* Copyright */}
            <div>

              <p className="text-xs text-neutral-400">
                © {currentYear} AttireX. All rights reserved.
              </p>

              <p className="mt-2 text-[10px] text-neutral-500">
                Designed for the modern man.
              </p>

            </div>

            {/* Planned Payment Methods */}
            <div>

              <p className="mb-2 text-[10px] uppercase tracking-widest text-neutral-500">
                Planned Payment Methods
              </p>

              <div className="flex flex-wrap items-center gap-2">

                {paymentMethods.map((method) => {
                  const Icon = method.icon

                  return (
                    <div
                      key={method.name}
                      className="flex items-center gap-2 border border-neutral-700 px-3 py-2 text-[10px] text-neutral-300"
                    >
                      <Icon size={15} />
                      {method.name}
                    </div>
                  )
                })}

              </div>

            </div>

            {/* Back to Top */}
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }
              className="group flex items-center gap-3 self-start text-xs uppercase tracking-widest text-neutral-400 transition-colors hover:text-white lg:self-center"
            >

              Back to Top

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-600 transition-colors group-hover:border-white">

                <ArrowUp size={16} />

              </span>

            </button>

          </div>

        </div>

      </div>

    </footer>
  )
}
