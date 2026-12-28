
import type {
  ApiCategory,
  ApiProduct,
  ApiProductFilters,
  ApiProductSort,
} from '../types/catalogue'

import type {
  Product,
  ProductBadge,
  ProductCategory,
} from '../types/product'

import type {
  ProductFilters,
  SortOption,
} from '../types/filter'

import { products } from '../data/products'

const supportedCategories: readonly ProductCategory[] = [
  'shirts',
  't-shirts',
  'trousers',
  'outerwear',
]

const supportedBadges: readonly ProductBadge[] = [
  'New',
  'Bestseller',
  'Sale',
]

// ==========================================
// CATEGORY VALIDATION
// ==========================================

function mapCategorySlug(
  slug: string
): ProductCategory {
  const category = supportedCategories.find(
    (item) => item === slug
  )

  if (!category) {
    throw new Error(
      `Unsupported product category: ${slug}`
    )
  }

  return category
}

// ==========================================
// BADGE VALIDATION
// ==========================================

function mapBadge(
  badge: string | null
): ProductBadge | undefined {
  return supportedBadges.find(
    (item) => item === badge
  )
}

// ==========================================
// PRODUCT MAPPER
// ==========================================

export function mapApiProduct(
  product: ApiProduct
): Product {
  const legacyProduct = products.find(
    (item) => item.slug === product.slug
  )

  return {
    id: legacyProduct?.id ?? product.id,

    databaseId: product.id,
    sku: product.sku,

    name: product.name,
    slug: product.slug,

    category: mapCategorySlug(
      product.category.slug
    ),

    description: product.description,

    price: product.price,

    originalPrice:
      product.originalPrice ?? undefined,

    discountPercentage:
      product.discountPercentage,

    images: [...product.images],

    colors: product.colors.map((color) => ({
      name: color.name,
      hex: color.hex,
    })),

    sizes: [...product.sizes],

    rating: 0,
    reviewCount: 0,

    stock: product.stock,
    inStock: product.inStock,

    variants: product.variants.map(
      (variant) => ({
        id: variant.id,
        sku: variant.sku,
        size: variant.size,
        color: variant.color,
        colorHex: variant.colorHex,
        stock: variant.stock,
      })
    ),

    badge: mapBadge(product.badge),

    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,

    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  }
}

// ==========================================
// PRODUCT COLLECTION MAPPER
// ==========================================

export function mapApiProducts(
  items: ApiProduct[]
): Product[] {
  return items.map(mapApiProduct)
}

// ==========================================
// CATEGORY MAPPER
// ==========================================

export function mapApiCategory(
  category: ApiCategory
) {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,

    description:
      category.description ?? '',

    image:
      category.image ?? '',

    productCount: category.productCount,

    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  }
}

export function mapApiCategories(
  categories: ApiCategory[]
) {
  return categories.map(mapApiCategory)
}

// ==========================================
// SORT OPTION MAPPER
// ==========================================

export function mapSortOption(
  sort: SortOption
): ApiProductSort {
  switch (sort) {
    case 'featured':
    case 'newest':
    case 'price-low':
    case 'price-high':
    case 'name-az':
    case 'name-za':
      return sort

    case 'rating':
    case 'popular':
      return 'featured'

    default:
      return 'featured'
  }
}

// ==========================================
// FILTER MAPPER
// ==========================================

export function mapProductFilters(
  filters: ProductFilters,
  page = 1,
  limit = 12
): ApiProductFilters {
  return {
    search:
      filters.search.trim() || undefined,

    categories:
      filters.categories.length > 0
        ? filters.categories
        : undefined,

    sizes:
      filters.sizes.length > 0
        ? filters.sizes
        : undefined,

    colors:
      filters.colors.length > 0
        ? filters.colors
        : undefined,

    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,

    inStockOnly: filters.inStockOnly,

    sort: mapSortOption(filters.sort),

    page,
    limit,
  }
}
