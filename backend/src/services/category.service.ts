
import { Prisma } from '@prisma/client'

import { prisma } from '../config/database.js'
import { ApiError } from '../utils/ApiError.js'

const categorySelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  image: true,
  createdAt: true,
  updatedAt: true,
  _count: {
    select: {
      products: {
        where: {
          isActive: true,
        },
      },
    },
  },
} satisfies Prisma.CategorySelect

type CategoryRecord = Prisma.CategoryGetPayload<{
  select: typeof categorySelect
}>

function formatCategory(category: CategoryRecord) {
  const { _count, ...categoryData } = category

  return {
    ...categoryData,
    productCount: _count.products,
  }
}

export async function getAllCategories() {
  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
    },
    select: categorySelect,
    orderBy: {
      name: 'asc',
    },
  })

  return categories.map(formatCategory)
}

export async function getCategoryBySlug(slug: string) {
  const normalizedSlug = slug.trim().toLowerCase()

  if (
    !normalizedSlug ||
    normalizedSlug.length > 100 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)
  ) {
    throw new ApiError(400, 'Invalid category slug')
  }

  const category = await prisma.category.findFirst({
    where: {
      slug: normalizedSlug,
      isActive: true,
    },
    select: categorySelect,
  })

  if (!category) {
    throw new ApiError(404, 'Category not found')
  }

  return formatCategory(category)
}
