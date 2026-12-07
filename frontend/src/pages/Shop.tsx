
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

import { products } from '../data/products'
import { categories } from '../data/categories'

import useProductFilters from '../hooks/useProductFilters'

import {
  filterProducts,
  sortProducts,
  getActiveFilterCount,
} from '../utils/productFilters'

import FilterSidebar from '../components/shop/FilterSidebar'
import ShopToolbar from '../components/shop/ShopToolbar'
import ActiveFilters from '../components/shop/ActiveFilters'
import ProductGrid from '../components/shop/ProductGrid'

export default function Shop() {
  const { pathname } = useLocation()

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false)

  const {
    filters,
    updateFilters,
    toggleCategory,
    toggleSize,
    toggleColor,
    resetFilters,
  } = useProductFilters()

  const isNewArrivals =
    pathname === '/new-arrivals'

  const isCollections =
    pathname === '/collections'

  const baseProducts = isNewArrivals
    ? products.filter(
        (product) => product.isNewArrival
      )
    : products

  const filteredProducts = sortProducts(
    filterProducts(baseProducts, filters),
    filters.sort
  )

  const activeFilterCount =
    getActiveFilterCount(filters)

  const selectedCategory =
    filters.categories.length === 1
      ? categories.find(
          (category) =>
            category.slug === filters.categories[0]
        )
      : undefined

  const pageTitle = filters.search.trim()
    ? `Search results for "${filters.search.trim()}"`
    : selectedCategory
      ? selectedCategory.name
      : isNewArrivals
        ? 'New Arrivals'
        : isCollections
          ? 'Our Collections'
          : 'Shop All'

  const pageDescription = isNewArrivals
    ? 'Discover the latest additions to our modern menswear collection.'
    : selectedCategory
      ? selectedCategory.description
      : isCollections
        ? 'Explore thoughtfully curated pieces for every occasion.'
        : 'Discover our curated collection of modern menswear, designed for every occasion.'

  const filterProps = {
    filters,
    onUpdate: updateFilters,
    onToggleCategory: toggleCategory,
    onToggleSize: toggleSize,
    onToggleColor: toggleColor,
    onReset: resetFilters,
  }

  // Prevent background scrolling when the
  // mobile filter drawer is open.
  useEffect(() => {
    if (!mobileFiltersOpen) {
      return
    }

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileFiltersOpen(false)
      }
    }

    window.addEventListener(
      'keydown',
      handleEscape
    )

    return () => {
      document.body.style.overflow =
        previousOverflow

      window.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [mobileFiltersOpen])

  return (
    <section className="mx-auto min-h-[75vh] max-w-[1600px] px-5 pb-20 pt-10 sm:px-8 lg:px-12">

      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-brand-muted">

        <Link
          to="/"
          className="hover:text-brand-black"
        >
          Home
        </Link>

        <ChevronRight size={14} />

        <Link
          to="/shop"
          className="hover:text-brand-black"
        >
          Shop
        </Link>

        {isNewArrivals && (
          <>
            <ChevronRight size={14} />
            <span>New Arrivals</span>
          </>
        )}

        {isCollections && (
          <>
            <ChevronRight size={14} />
            <span>Collections</span>
          </>
        )}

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
      <div className="mb-10 border-b border-neutral-200 pb-10">

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
          The AttireX Collection
        </p>

        <h1 className="break-words font-display text-4xl sm:text-5xl lg:text-6xl">
          {pageTitle}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
          {pageDescription}
        </p>

      </div>

      {/* Main Catalogue Layout */}
      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">

        {/* Desktop Sidebar */}
        <div className="hidden lg:block">

          <FilterSidebar {...filterProps} />

        </div>

        {/* Main Product Catalogue */}
        <div className="min-w-0">

          <ShopToolbar
            search={filters.search}
            sort={filters.sort}
            productCount={filteredProducts.length}
            activeFilterCount={activeFilterCount}
            onSearchChange={(search) =>
              updateFilters({ search })
            }
            onSortChange={(sort) =>
              updateFilters({ sort })
            }
            onOpenFilters={() =>
              setMobileFiltersOpen(true)
            }
          />

          <ActiveFilters
            filters={filters}
            onUpdate={updateFilters}
            onReset={resetFilters}
          />

          <div className="mt-6">

            <ProductGrid
              products={filteredProducts}
              onReset={resetFilters}
            />

          </div>

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[100]">

            {/* Background Overlay */}
            <motion.button
              type="button"
              aria-label="Close filters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() =>
                setMobileFiltersOpen(false)
              }
              className="absolute inset-0 bg-black/50"
            />

            {/* Drawer */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Product filters"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                type: 'tween',
                duration: 0.3,
              }}
              className="absolute inset-y-0 left-0 flex w-[90%] max-w-[380px] flex-col bg-brand-ivory shadow-xl"
            >

              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-5">

                <p className="text-sm font-semibold uppercase tracking-widest">
                  Refine Your Search
                </p>

                <button
                  type="button"
                  aria-label="Close filter drawer"
                  onClick={() =>
                    setMobileFiltersOpen(false)
                  }
                  className="p-1"
                >
                  <X size={23} />
                </button>

              </div>

              {/* Scrollable Filters */}
              <div className="flex-1 overflow-y-auto p-5">

                <FilterSidebar {...filterProps} />

              </div>

              {/* Drawer Footer */}
              <div className="border-t border-neutral-200 bg-white p-5">

                <button
                  type="button"
                  onClick={() =>
                    setMobileFiltersOpen(false)
                  }
                  className="w-full bg-brand-black px-5 py-4 text-xs font-semibold uppercase tracking-widest text-white"
                >
                  Show {filteredProducts.length}{' '}
                  {filteredProducts.length === 1
                    ? 'Product'
                    : 'Products'}
                </button>

              </div>

            </motion.div>

          </div>
        )}

      </AnimatePresence>

    </section>
  )
}
