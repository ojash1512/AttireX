
export interface PaginationMeta {
  page: number
  limit: number
  totalItems: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  nextPage: number | null
  previousPage: number | null
}

export function getPagination(
  page: number,
  limit: number,
) {
  return {
    skip: (page - 1) * limit,
    take: limit,
  }
}

export function buildPaginationMeta(
  page: number,
  limit: number,
  totalItems: number,
): PaginationMeta {
  const totalPages = Math.ceil(
    totalItems / limit,
  )

  const hasNextPage = page < totalPages

  const hasPreviousPage =
    totalPages > 0 && page > 1

  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage,
    hasPreviousPage,

    nextPage: hasNextPage
      ? page + 1
      : null,

    previousPage: hasPreviousPage
      ? Math.min(page - 1, totalPages)
      : null,
  }
}
