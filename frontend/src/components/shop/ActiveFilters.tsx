
import { X } from 'lucide-react'

import { categories } from '../../data/categories'
import type { ProductFilters } from '../../types/filter'

import {
  MIN_PRICE,
  MAX_PRICE,
} from '../../utils/productFilters'

import { formatPrice } from '../../utils/formatters'

interface ActiveFiltersProps {
  filters: ProductFilters
  onUpdate: (
    updates: Partial<ProductFilters>
  ) => void
  onReset: () => void
}

interface FilterChip {
  id: string
  label: string
  onRemove: () => void
}

export default function ActiveFilters({
  filters,
  onUpdate,
  onReset,
}: ActiveFiltersProps) {
  const chips: FilterChip[] = []

  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search}`,
      onRemove: () => onUpdate({ search: '' }),
    })
  }

  filters.categories.forEach((slug) => {
    chips.push({
      id: `category-${slug}`,
      label:
        categories.find(
          (category) => category.slug === slug
        )?.name ?? slug,
      onRemove: () =>
        onUpdate({
          categories: filters.categories.filter(
            (category) => category !== slug
          ),
        }),
    })
  })

  filters.sizes.forEach((size) => {
    chips.push({
      id: `size-${size}`,
      label: `Size: ${size}`,
      onRemove: () =>
        onUpdate({
          sizes: filters.sizes.filter(
            (item) => item !== size
          ),
        }),
    })
  })

  filters.colors.forEach((color) => {
    chips.push({
      id: `color-${color}`,
      label: color,
      onRemove: () =>
        onUpdate({
          colors: filters.colors.filter(
            (item) => item !== color
          ),
        }),
    })
  })

  if (
    filters.minPrice !== MIN_PRICE ||
    filters.maxPrice !== MAX_PRICE
  ) {
    chips.push({
      id: 'price',
      label: `${formatPrice(
        filters.minPrice
      )} – ${formatPrice(filters.maxPrice)}`,
      onRemove: () =>
        onUpdate({
          minPrice: MIN_PRICE,
          maxPrice: MAX_PRICE,
        }),
    })
  }

  if (filters.inStockOnly) {
    chips.push({
      id: 'stock',
      label: 'In Stock',
      onRemove: () =>
        onUpdate({ inStockOnly: false }),
    })
  }

  if (chips.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-2 py-5">

      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Remove filter: ${chip.label}`}
          className="flex max-w-full items-center gap-2 rounded-full border border-neutral-300 bg-white px-3 py-2 text-xs transition-colors hover:border-brand-black"
        >

          <span className="truncate">
            {chip.label}
          </span>

          <X size={13} className="shrink-0" />

        </button>
      ))}

      <button
        type="button"
        onClick={onReset}
        className="ml-2 text-xs text-brand-muted underline underline-offset-4 hover:text-brand-black"
      >
        Clear All
      </button>

    </div>
  )
}
