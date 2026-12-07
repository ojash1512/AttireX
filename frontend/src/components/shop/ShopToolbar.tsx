
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  X,
} from 'lucide-react'

import type { SortOption } from '../../types/filter'
import { SORT_OPTIONS } from '../../utils/productFilters'

interface ShopToolbarProps {
  search: string
  sort: SortOption
  productCount: number
  activeFilterCount: number
  onSearchChange: (search: string) => void
  onSortChange: (sort: SortOption) => void
  onOpenFilters: () => void
}

export default function ShopToolbar({
  search,
  sort,
  productCount,
  activeFilterCount,
  onSearchChange,
  onSortChange,
  onOpenFilters,
}: ShopToolbarProps) {
  return (
    <div className="border-b border-neutral-200 pb-5">

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

        {/* Search */}
        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted"
          />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full border border-neutral-300 bg-white py-3.5 pl-12 pr-10 text-sm outline-none focus:border-brand-black [&::-webkit-search-cancel-button]:appearance-none"
          />

          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted"
            >
              <X size={17} />
            </button>
          )}

        </div>

        {/* Sorting */}
        <div className="relative">

          <select
            value={sort}
            aria-label="Sort products"
            onChange={(event) =>
              onSortChange(
                event.target.value as SortOption
              )
            }
            className="w-full appearance-none border border-neutral-300 bg-white py-3.5 pl-4 pr-12 text-sm outline-none focus:border-brand-black sm:w-[210px]"
          >

            {SORT_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}

          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
          />

        </div>

      </div>

      {/* Product Count and Mobile Filter */}
      <div className="mt-5 flex items-center justify-between">

        <p
          aria-live="polite"
          className="text-sm text-brand-muted"
        >
          {productCount}{' '}
          {productCount === 1
            ? 'product'
            : 'products'}{' '}
          found
        </p>

        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center gap-2 border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium lg:hidden"
        >

          <SlidersHorizontal size={16} />

          Filters

          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-black px-1 text-[10px] text-white">
              {activeFilterCount}
            </span>
          )}

        </button>

      </div>

    </div>
  )
}
