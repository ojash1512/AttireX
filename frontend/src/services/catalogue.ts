import type { Product, ProductBadge, ProductCategory } from '../types/product'
import { products } from '../data/products'
import { api } from './api'

type RemoteProduct = Omit<Product, 'category' | 'id' | 'originalPrice' | 'badge' | 'rating' | 'reviewCount'> & {
  sku: string
  category: { slug: ProductCategory }
  originalPrice: number | null
  badge: ProductBadge | null
}

export async function loadCatalogue() {
  const list: Product[] = []
  let page = 1
  do {
    const data = await api<{
      products: RemoteProduct[]
      pagination: { nextPage: number | null }
    }>('/products?limit=100&page=' + page)
    list.push(...data.products.map(product => ({
      ...product,
      id: product.sku,
      category: product.category.slug,
      originalPrice: product.originalPrice ?? undefined,
      badge: product.badge ?? undefined,
      rating: 0,
      reviewCount: 0,
    })))
    page = data.pagination.nextPage ?? 0
  } while (page)
  products.splice(0, products.length, ...list)
}
