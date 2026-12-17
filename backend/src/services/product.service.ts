
import { Prisma } from '@prisma/client'

import { prisma } from '../config/database.js'
import { ApiError } from '../utils/ApiError.js'

import {
  buildProductWhere,
} from '../utils/productFilters.js'

import {
  buildProductOrderBy,
} from '../utils/productSort.js'

import {
  getPagination,
  buildPaginationMeta,
} from '../utils/pagination.js'

import type {
  ProductQuery,
} from '../validators/product.validator.js'

const productSelect = {
  id: true,
  sku: true,
  name: true,
  slug: true,
  description: true,
  price: true,
  originalPrice: true,
  images: true,
  badge: true,
  isFeatured: true,
  isNewArrival: true,
  createdAt: true,
  updatedAt: true,

  category: {
    select: {
      id: true,
      name: true,
      slug: true,
    },
  },

  variants: {
    where: {
      isActive: true,
    },
    select: {
      id: true,
      sku: true,
      size: true,
      color: true,
      colorHex: true,
      stock: true,
    },
    orderBy: {
      sku: 'asc',
    },
  },
} satisfies Prisma.ProductSelect

type ProductRecord = Prisma.ProductGetPayload<{
  select: typeof productSelect
}>

const activeProductWhere: Prisma.ProductWhereInput = {
  isActive: true,
  category: {
    isActive: true,
  },
}

function formatProduct(product: ProductRecord) {
  const price = Number(product.price)

  const originalPrice =
    product.originalPrice !== null
      ? Number(product.originalPrice)
      : null

  const totalStock = product.variants.reduce(
    (total, variant) => total + variant.stock,
    0,
  )

  const colors = [
    ...new Map(
      product.variants.map((variant) => [
        variant.color,
        {
          name: variant.color,
          hex: variant.colorHex,
        },
      ]),
    ).values(),
  ]

  const sizeOrder = [
    'XS',
    'S',
    'M',
    'L',
    'XL',
    'XXL',
    'XXXL',
  ]

  const sizes = [
    ...new Set(
      product.variants.map(
        (variant) => variant.size,
      ),
    ),
  ].sort((a, b) => {
    const indexA = sizeOrder.indexOf(a)
    const indexB = sizeOrder.indexOf(b)

    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB
    }

    return a.localeCompare(b, undefined, {
      numeric: true,
    })
  })

  const discountPercentage =
    originalPrice !== null &&
    originalPrice > price
      ? Math.round(
          ((originalPrice - price) /
            originalPrice) *
            100,
        )
      : 0

  return {
    id: product.id,
    sku: product.sku,
    name: product.name,
    slug: product.slug,
    description: product.description,

    price,
    originalPrice,
    discountPercentage,

    images: product.images,
    badge: product.badge,

    category: product.category,

    colors,
    sizes,
    variants: product.variants,

    stock: totalStock,
    inStock: totalStock > 0,

    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,

    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  }
}

export async function getAllProducts(
  filters: ProductQuery,
) {
  const where = buildProductWhere(filters)

  const orderBy = buildProductOrderBy(
    filters.sort,
  )

  const { skip, take } = getPagination(
    filters.page,
    filters.limit,
  )

  const [products, totalItems] =
    await prisma.$transaction(
      [
        prisma.product.findMany({
          where,
          select: productSelect,
          orderBy,
          skip,
          take,
        }),

        prisma.product.count({
          where,
        }),
      ],
      {
        isolationLevel:
          Prisma.TransactionIsolationLevel
            .RepeatableRead,
      },
    )

  const pagination = buildPaginationMeta(
    filters.page,
    filters.limit,
    totalItems,
  )

  return {
    products: products.map(formatProduct),
    pagination,
  }
}

export async function getProductBySlug(
  slug: string,
) {
  const product = await prisma.product.findFirst({
    where: {
      ...activeProductWhere,
      slug,
    },
    select: productSelect,
  })

  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  return formatProduct(product)
}

export async function getFeaturedProducts(
  limit: number = 8,
) {
  const products = await prisma.product.findMany({
    where: {
      ...activeProductWhere,
      isFeatured: true,
    },
    select: productSelect,
    orderBy: [
      { createdAt: 'desc' },
      { id: 'asc' },
    ],
    take: limit,
  })

  return products.map(formatProduct)
}

export async function getNewArrivals(
  limit: number = 8,
) {
  const products = await prisma.product.findMany({
    where: {
      ...activeProductWhere,
      isNewArrival: true,
    },
    select: productSelect,
    orderBy: [
      { createdAt: 'desc' },
      { id: 'asc' },
    ],
    take: limit,
  })

  return products.map(formatProduct)
}

export async function getRelatedProducts(
  slug: string,
  limit: number = 4,
) {
  const currentProduct =
    await prisma.product.findFirst({
      where: {
        ...activeProductWhere,
        slug,
      },
      select: {
        id: true,
        categoryId: true,
      },
    })

  if (!currentProduct) {
    throw new ApiError(404, 'Product not found')
  }

  const products = await prisma.product.findMany({
    where: {
      ...activeProductWhere,

      categoryId: currentProduct.categoryId,

      id: {
        not: currentProduct.id,
      },
    },
    select: productSelect,
    orderBy: [
      { isFeatured: 'desc' },
      { createdAt: 'desc' },
      { id: 'asc' },
    ],
    take: limit,
  })

  return products.map(formatProduct)
}
