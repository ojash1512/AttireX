
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

import { categories } from '../data/categories'

export default function Shop() {
  const [searchParams] = useSearchParams()

  const search = searchParams.get('search')
  const categorySlug = searchParams.get('category')

  const selectedCategory = categories.find(
    (category) => category.slug === categorySlug
  )

  const pageTitle = search
    ? `Search results for "${search}"`
    : selectedCategory?.name ?? 'Shop All'

  return (
    <section className="mx-auto min-h-[70vh] max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12">

      {/* Breadcrumb Navigation */}
      <div className="mb-10 flex flex-wrap items-center gap-2 text-xs text-brand-muted">

        <Link to="/" className="hover:text-brand-black">
          Home
        </Link>

        <ChevronRight size={14} />

        <Link to="/shop" className="hover:text-brand-black">
          Shop
        </Link>

        {selectedCategory && (
          <>
            <ChevronRight size={14} />

            <span className="text-brand-black">
              {selectedCategory.name}
            </span>
          </>
        )}

      </div>

      {/* Page Heading */}
      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
        {pageTitle}
      </h1>

      <p className="mt-4 text-sm text-brand-muted">
        {selectedCategory
          ? selectedCategory.description
          : 'Discover our curated collection of modern menswear.'}
      </p>

      {/* Temporary Catalogue Placeholder */}
      <div className="mt-12 border border-neutral-200 py-20 text-center">

        <p className="text-sm text-brand-muted">
          Our product catalogue is coming soon.
        </p>

        <Link
          to="/"
          className="mt-5 inline-block border-b border-brand-black pb-1 text-xs font-semibold uppercase tracking-widest"
        >
          Back to Home
        </Link>

      </div>

    </section>
  )
}
