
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

export interface Product {
  id: string
  name: string
  slug: string
  category: ProductCategory
  description: string
  price: number
  originalPrice?: number
  images: string[]
  colors: ProductColor[]
  sizes: string[]
  rating: number
  reviewCount: number
  variants: { id: string; sku: string; size: string; color: string; stock: number }[]
  stock: number
  badge?: ProductBadge
  isFeatured: boolean
  isNewArrival: boolean
}
