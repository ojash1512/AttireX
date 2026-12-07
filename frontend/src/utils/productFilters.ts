
import type { Product } from '../types/product'
import type {
  ProductFilters,
  SortOption,
} from '../types/filter'

export const MIN_PRICE = 0
export const MAX_PRICE = 5000

export const DEFAULT_FILTERS: ProductFilters = {
  search: '',
  categories: [],
  sizes: [],
  colors: [],
  minPrice: MIN_PRICE,
  maxPrice: MAX_PRICE,
  inStockOnly: false,
  sort: 'featured',
}

export const SORT_OPTIONS: {
  value: SortOption
  label: string
}[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Reviewed' },
  { value: 'newest', label: 'New Arrivals First' },
  { value: 'name-az', label: 'Name: A to Z' },
  { value: 'name-za', label: 'Name: Z to A' },
]

export function filterProducts(
  products: Product[],
  filters: ProductFilters
): Product[] {
  const searchQuery = filters.search
    .trim()
    .toLowerCase()

  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.description,
      product.category,
      product.category.replaceAll('-', ' '),
      ...product.colors.map((color) => color.name),
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch =
      !searchQuery ||
      searchQuery
        .split(/\s+/)
        .every((word) => searchableText.includes(word))

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(product.category)

    const matchesSize =
      filters.sizes.length === 0 ||
      filters.sizes.some((size) =>
        product.sizes.includes(size)
      )

    const matchesColor =
      filters.colors.length === 0 ||
      product.colors.some((color) =>
        filters.colors.includes(color.name)
      )

    const matchesPrice =
      product.price >= filters.minPrice &&
      product.price <= filters.maxPrice

    const matchesStock =
      !filters.inStockOnly || product.stock > 0

    return (
      matchesSearch &&
      matchesCategory &&
      matchesSize &&
      matchesColor &&
      matchesPrice &&
      matchesStock
    )
  })
}

export function sortProducts(
  products: Product[],
  sort: SortOption
): Product[] {
  const sortedProducts = [...products]

  switch (sort) {
    case 'price-low':
      return sortedProducts.sort(
        (a, b) => a.price - b.price
      )

    case 'price-high':
      return sortedProducts.sort(
        (a, b) => b.price - a.price
      )

    case 'rating':
      return sortedProducts.sort(
        (a, b) => b.rating - a.rating
      )

    case 'popular':
      return sortedProducts.sort(
        (a, b) => b.reviewCount - a.reviewCount
      )

    case 'newest':
      return sortedProducts.sort(
        (a, b) =>
          Number(b.isNewArrival) -
          Number(a.isNewArrival)
      )

    case 'name-az':
      return sortedProducts.sort(
        (a, b) => a.name.localeCompare(b.name)
      )

    case 'name-za':
      return sortedProducts.sort(
        (a, b) => b.name.localeCompare(a.name)
      )

    case 'featured':
    default:
      return sortedProducts.sort(
        (a, b) =>
          Number(b.isFeatured) -
          Number(a.isFeatured)
      )
  }
}

export function getActiveFilterCount(
  filters: ProductFilters
): number {
  return (
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    Number(filters.search.trim() !== '') +
    Number(
      filters.minPrice !== MIN_PRICE ||
      filters.maxPrice !== MAX_PRICE
    ) +
    Number(filters.inStockOnly)
  )
}
