
export type ProductCategory =
  | 'shirts'
  | 't-shirts'
  | 'trousers'
  | 'outerwear'

export type ProductBadge =
  | 'New'
  | 'Bestseller'
  | 'Sale'

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductVariant {
  id: string
  sku: string
  size: string
  color: string
  colorHex: string
  stock: number
}

export interface Product {
  id: string
  databaseId?: string
  sku?: string

  name: string
  slug: string
  category: ProductCategory
  description: string

  price: number
  originalPrice?: number
  discountPercentage?: number

  images: string[]
  colors: ProductColor[]
  sizes: string[]

  rating: number
  reviewCount: number
  variants: { id: string; sku: string; size: string; color: string; stock: number }[]
  stock: number
  inStock?: boolean
  variants?: ProductVariant[]

  badge?: ProductBadge

  isFeatured: boolean
  isNewArrival: boolean

  createdAt?: string
  updatedAt?: string
}
