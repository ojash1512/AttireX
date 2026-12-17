
import type { Prisma } from '@prisma/client'

import type {
  ProductSort,
} from '../validators/product.validator.js'

export function buildProductOrderBy(
  sort: ProductSort,
): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case 'price-low':
      return [
        { price: 'asc' },
        { id: 'asc' },
      ]

    case 'price-high':
      return [
        { price: 'desc' },
        { id: 'asc' },
      ]

    case 'newest':
      return [
        { createdAt: 'desc' },
        { id: 'asc' },
      ]

    case 'name-az':
      return [
        { name: 'asc' },
        { id: 'asc' },
      ]

    case 'name-za':
      return [
        { name: 'desc' },
        { id: 'asc' },
      ]

    case 'featured':
    default:
      return [
        { isFeatured: 'desc' },
        { createdAt: 'desc' },
        { id: 'asc' },
      ]
  }
}
