
export type SortOption =
  | 'featured'
  | 'price-low'
  | 'price-high'
  | 'rating'
  | 'popular'
  | 'newest'
  | 'name-az'
  | 'name-za'

export interface ProductFilters {
  search: string
  categories: string[]
  sizes: string[]
  colors: string[]
  minPrice: number
  maxPrice: number
  inStockOnly: boolean
  sort: SortOption
}
