
import { z } from 'zod'

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(100)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Invalid slug format',
  )

const listFilterSchema = z
  .string()
  .max(500)
  .transform((value) =>
    [...new Set(
      value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    )],
  )
  .pipe(
    z.array(z.string().min(1).max(100)).max(20),
  )

const booleanQuerySchema = z
  .enum(['true', 'false'])
  .transform((value) => value === 'true')

const priceSchema = z
  .string()
  .trim()
  .regex(
    /^\d+(?:\.\d{1,2})?$/,
    'Invalid price format',
  )
  .transform(Number)
  .pipe(
    z.number().min(0).max(10000000),
  )

const integerQuerySchema = z
  .string()
  .regex(/^\d+$/, 'Expected a positive integer')
  .transform(Number)

export const productSortSchema = z.enum([
  'featured',
  'newest',
  'price-low',
  'price-high',
  'name-az',
  'name-za',
])

export const productQuerySchema = z
  .object({
    search: z
      .string()
      .trim()
      .max(100)
      .optional(),

    categories: listFilterSchema
      .pipe(z.array(slugSchema).max(20))
      .optional(),

    sizes: listFilterSchema.optional(),

    colors: listFilterSchema.optional(),

    minPrice: priceSchema.optional(),

    maxPrice: priceSchema.optional(),

    inStockOnly: booleanQuerySchema
      .optional()
      .default(false),

    featured: booleanQuerySchema.optional(),

    newArrival: booleanQuerySchema.optional(),

    sort: productSortSchema.default('featured'),

    page: integerQuerySchema
      .pipe(z.number().int().min(1).max(10000))
      .optional()
      .default(1),

    limit: integerQuerySchema
      .pipe(z.number().int().min(1).max(100))
      .optional()
      .default(12),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (
      data.minPrice !== undefined &&
      data.maxPrice !== undefined &&
      data.minPrice > data.maxPrice
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['maxPrice'],
        message:
          'Maximum price must be greater than or equal to minimum price',
      })
    }
  })

export const productSlugSchema = z
  .object({
    slug: slugSchema,
  })
  .strict()

export const productCollectionQuerySchema = z
  .object({
    limit: integerQuerySchema
      .pipe(z.number().int().min(1).max(24))
      .optional()
      .default(8),
  })
  .strict()

export const relatedProductsQuerySchema = z
  .object({
    limit: integerQuerySchema
      .pipe(z.number().int().min(1).max(12))
      .optional()
      .default(4),
  })
  .strict()

export type ProductQuery = z.infer<
  typeof productQuerySchema
>

export type ProductSort = z.infer<
  typeof productSortSchema
>

export type ProductSlugParams = z.infer<
  typeof productSlugSchema
>

export type ProductCollectionQuery = z.infer<
  typeof productCollectionQuerySchema
>

export type RelatedProductsQuery = z.infer<
  typeof relatedProductsQuerySchema
>