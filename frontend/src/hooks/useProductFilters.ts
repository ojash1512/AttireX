
import { useSearchParams } from 'react-router-dom'

import type {
  ProductFilters,
  SortOption,
} from '../types/filter'

import {
  DEFAULT_FILTERS,
  MIN_PRICE,
  MAX_PRICE,
  SORT_OPTIONS,
} from '../utils/productFilters'

function readPrice(
  value: string | null,
  fallback: number
): number {
  if (value === null || value.trim() === '') {
    return fallback
  }

  const number = Number(value)

  if (!Number.isFinite(number)) {
    return fallback
  }

  return Math.min(
    MAX_PRICE,
    Math.max(MIN_PRICE, number)
  )
}

export default function useProductFilters() {
  const [searchParams, setSearchParams] =
    useSearchParams()

  const sortParam = searchParams.get('sort')

  const validSort = SORT_OPTIONS.some(
    (option) => option.value === sortParam
  )

  const minPrice = readPrice(
    searchParams.get('minPrice'),
    MIN_PRICE
  )

  const maxPrice = readPrice(
    searchParams.get('maxPrice'),
    MAX_PRICE
  )

  const filters: ProductFilters = {
    search: searchParams.get('search') ?? '',
    categories: searchParams.getAll('category'),
    sizes: searchParams.getAll('size'),
    colors: searchParams.getAll('color'),
    minPrice: Math.min(minPrice, maxPrice),
    maxPrice: Math.max(minPrice, maxPrice),
    inStockOnly:
      searchParams.get('inStock') === 'true',
    sort: validSort
      ? (sortParam as SortOption)
      : DEFAULT_FILTERS.sort,
  }

  function updateFilters(
    updates: Partial<ProductFilters>
  ) {
    const nextFilters = {
      ...filters,
      ...updates,
    }

    const params = new URLSearchParams()

    if (nextFilters.search.trim()) {
      params.set('search', nextFilters.search)
    }

    nextFilters.categories.forEach((category) =>
      params.append('category', category)
    )

    nextFilters.sizes.forEach((size) =>
      params.append('size', size)
    )

    nextFilters.colors.forEach((color) =>
      params.append('color', color)
    )

    if (nextFilters.minPrice !== MIN_PRICE) {
      params.set(
        'minPrice',
        String(nextFilters.minPrice)
      )
    }

    if (nextFilters.maxPrice !== MAX_PRICE) {
      params.set(
        'maxPrice',
        String(nextFilters.maxPrice)
      )
    }

    if (nextFilters.inStockOnly) {
      params.set('inStock', 'true')
    }

    if (nextFilters.sort !== 'featured') {
      params.set('sort', nextFilters.sort)
    }

    setSearchParams(params, { replace: true })
  }

  function toggleCategory(category: string) {
    updateFilters({
      categories: filters.categories.includes(category)
        ? filters.categories.filter(
            (item) => item !== category
          )
        : [...filters.categories, category],
    })
  }

  function toggleSize(size: string) {
    updateFilters({
      sizes: filters.sizes.includes(size)
        ? filters.sizes.filter(
            (item) => item !== size
          )
        : [...filters.sizes, size],
    })
  }

  function toggleColor(color: string) {
    updateFilters({
      colors: filters.colors.includes(color)
        ? filters.colors.filter(
            (item) => item !== color
          )
        : [...filters.colors, color],
    })
  }

  function resetFilters() {
    setSearchParams({}, { replace: true })
  }

  return {
    filters,
    updateFilters,
    toggleCategory,
    toggleSize,
    toggleColor,
    resetFilters,
  }
}
