
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { categories } from '../../data/categories'
import { products } from '../../data/products'

import type { ProductFilters } from '../../types/filter'

import {
  MIN_PRICE,
  MAX_PRICE,
} from '../../utils/productFilters'

import { formatPrice } from '../../utils/formatters'

interface FilterSidebarProps {
  filters: ProductFilters
  onUpdate: (
    updates: Partial<ProductFilters>
  ) => void
  onToggleCategory: (category: string) => void
  onToggleSize: (size: string) => void
  onToggleColor: (color: string) => void
  onReset: () => void
}

const sizes = [
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  '28',
  '30',
  '32',
  '34',
  '36',
]

const colors = Array.from(
  new Map(
    products
      .flatMap((product) => product.colors)
      .map((color) => [color.name, color])
  ).values()
)

function FilterSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <details
      open
      className="group border-b border-neutral-200 py-6"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-widest">

        {title}

        <ChevronDown
          size={16}
          className="transition-transform group-open:rotate-180"
        />

      </summary>

      <div className="mt-5">
        {children}
      </div>
    </details>
  )
}

export default function FilterSidebar({
  filters,
  onUpdate,
  onToggleCategory,
  onToggleSize,
  onToggleColor,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full">

      {/* Filter Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-5">

        <h2 className="font-display text-2xl">
          Filters
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="text-xs text-brand-muted underline underline-offset-4 hover:text-brand-black"
        >
          Clear All
        </button>

      </div>

      {/* Categories */}
      <FilterSection title="Category">

        <div className="space-y-4">

          {categories.map((category) => (
            <label
              key={category.id}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >

              <input
                type="checkbox"
                checked={filters.categories.includes(
                  category.slug
                )}
                onChange={() =>
                  onToggleCategory(category.slug)
                }
                className="h-4 w-4 accent-brand-black"
              />

              <span>{category.name}</span>

              <span className="ml-auto text-xs text-brand-muted">
                {
                  products.filter(
                    (product) =>
                      product.category === category.slug
                  ).length
                }
              </span>

            </label>
          ))}

        </div>

      </FilterSection>

      {/* Price Filter */}
      <FilterSection title="Price Range">

        <div className="mb-5 flex items-center justify-between text-xs">

          <span>
            {formatPrice(filters.minPrice)}
          </span>

          <span>
            {formatPrice(filters.maxPrice)}
          </span>

        </div>

        <div className="space-y-4">

          <div>
            <label className="mb-2 block text-xs text-brand-muted">
              Minimum Price

              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={100}
                value={filters.minPrice}
                onChange={(event) =>
                  onUpdate({
                    minPrice: Math.min(
                      Number(event.target.value),
                      filters.maxPrice
                    ),
                  })
                }
                className="mt-2 w-full accent-brand-black"
              />
            </label>
          </div>

          <div>
            <label className="mb-2 block text-xs text-brand-muted">
              Maximum Price

              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={100}
                value={filters.maxPrice}
                onChange={(event) =>
                  onUpdate({
                    maxPrice: Math.max(
                      Number(event.target.value),
                      filters.minPrice
                    ),
                  })
                }
                className="mt-2 w-full accent-brand-black"
              />
            </label>
          </div>

        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">

          <label className="text-xs text-brand-muted">

            Min (₹)

            <input
              type="number"
              min={MIN_PRICE}
              max={filters.maxPrice}
              value={filters.minPrice}
              onChange={(event) =>
                onUpdate({
                  minPrice: Math.max(
                    MIN_PRICE,
                    Math.min(
                      Number(event.target.value),
                      filters.maxPrice
                    )
                  ),
                })
              }
              className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-brand-black outline-none focus:border-brand-black"
            />

          </label>

          <label className="text-xs text-brand-muted">

            Max (₹)

            <input
              type="number"
              min={filters.minPrice}
              max={MAX_PRICE}
              value={filters.maxPrice}
              onChange={(event) =>
                onUpdate({
                  maxPrice: Math.min(
                    MAX_PRICE,
                    Math.max(
                      Number(event.target.value),
                      filters.minPrice
                    )
                  ),
                })
              }
              className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-brand-black outline-none focus:border-brand-black"
            />

          </label>

        </div>

      </FilterSection>

      {/* Sizes */}
      <FilterSection title="Size">

        <div className="grid grid-cols-5 gap-2">

          {sizes.map((size) => {
            const selected =
              filters.sizes.includes(size)

            return (
              <button
                key={size}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleSize(size)}
                className={`flex h-10 items-center justify-center border text-xs transition-colors ${
                  selected
                    ? 'border-brand-black bg-brand-black text-white'
                    : 'border-neutral-300 bg-white hover:border-brand-black'
                }`}
              >
                {size}
              </button>
            )
          })}

        </div>

      </FilterSection>

      {/* Colours */}
      <FilterSection title="Colour">

        <div className="grid grid-cols-4 gap-x-2 gap-y-4">

          {colors.map((color) => {
            const selected =
              filters.colors.includes(color.name)

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Filter by ${color.name}`}
                aria-pressed={selected}
                onClick={() =>
                  onToggleColor(color.name)
                }
                className="flex flex-col items-center gap-2"
              >

                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                    selected
                      ? 'border-brand-black ring-1 ring-brand-black'
                      : 'border-neutral-300'
                  }`}
                >

                  <span
                    className="h-7 w-7 rounded-full border border-neutral-200"
                    style={{
                      backgroundColor: color.hex,
                    }}
                  />

                </span>

                <span className="text-[9px] text-brand-muted">
                  {color.name}
                </span>

              </button>
            )
          })}

        </div>

      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">

        <label className="flex cursor-pointer items-center gap-3 text-sm">

          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(event) =>
              onUpdate({
                inStockOnly: event.target.checked,
              })
            }
            className="h-4 w-4 accent-brand-black"
          />

          In Stock Only

        </label>

      </FilterSection>

    </aside>
  )
}
