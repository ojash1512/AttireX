
import type { Prisma } from '@prisma/client'

import type {
  ProductQuery,
} from '../validators/product.validator.js'

export function buildProductWhere(
  filters: ProductQuery,
): Prisma.ProductWhereInput {
  const conditions: Prisma.ProductWhereInput[] = [
    {
      isActive: true,
    },
    {
      category: {
        isActive: true,
      },
    },
  ]

  // Search products using individual keywords
  if (filters.search?.trim()) {
    const searchTerms = filters.search
      .trim()
      .split(/\s+/)
      .filter(Boolean)

    for (const term of searchTerms) {
      conditions.push({
        OR: [
          {
            name: {
              contains: term,
              mode: 'insensitive',
            },
          },
          {
            description: {
              contains: term,
              mode: 'insensitive',
            },
          },
          {
            sku: {
              contains: term,
              mode: 'insensitive',
            },
          },
          {
            category: {
              name: {
                contains: term,
                mode: 'insensitive',
              },
            },
          },
        ],
      })
    }
  }

  // Filter by category
  if (filters.categories?.length) {
    conditions.push({
      category: {
        slug: {
          in: filters.categories,
        },
      },
    })
  }

  // Filter by price range
  if (
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined
  ) {
    conditions.push({
      price: {
        ...(filters.minPrice !== undefined
          ? { gte: filters.minPrice }
          : {}),

        ...(filters.maxPrice !== undefined
          ? { lte: filters.maxPrice }
          : {}),
      },
    })
  }

  // Filter by featured status
  if (filters.featured !== undefined) {
    conditions.push({
      isFeatured: filters.featured,
    })
  }

  // Filter by new arrival status
  if (filters.newArrival !== undefined) {
    conditions.push({
      isNewArrival: filters.newArrival,
    })
  }

  // Build variant-level filters
  const variantConditions:
    Prisma.ProductVariantWhereInput = {
      isActive: true,
    }

  let hasVariantFilters = false

  // Filter by size
  if (filters.sizes?.length) {
    variantConditions.size = {
      in: filters.sizes,
      mode: 'insensitive',
    }

    hasVariantFilters = true
  }

  // Filter by colour
  if (filters.colors?.length) {
    variantConditions.color = {
      in: filters.colors,
      mode: 'insensitive',
    }

    hasVariantFilters = true
  }

  // Filter by available inventory
  if (filters.inStockOnly) {
    variantConditions.stock = {
      gt: 0,
    }

    hasVariantFilters = true
  }

  // Ensure all variant conditions match
  // the same product variant
  if (hasVariantFilters) {
    conditions.push({
      variants: {
        some: variantConditions,
      },
    })
  }

  return {
    AND: conditions,
  }
}
