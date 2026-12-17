
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { z } from 'zod'

import * as productService from '../services/product.service.js'

import {
  productQuerySchema,
  productSlugSchema,
  productCollectionQuerySchema,
  relatedProductsQuerySchema,
} from '../validators/product.validator.js'

import { ApiResponse } from '../utils/ApiResponse.js'
import { ApiError } from '../utils/ApiError.js'

function validate<T>(
  schema: z.ZodType<T>,
  input: unknown,
): T {
  const result = schema.safeParse(input)

  if (!result.success) {
    const errors = result.error.issues.map(
      (issue) => ({
        field: issue.path.join('.') || 'query',
        message: issue.message,
      }),
    )

    throw new ApiError(
      400,
      'Validation failed',
      errors,
    )
  }

  return result.data
}

// GET /api/v1/products
export async function getProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const filters = validate(
      productQuerySchema,
      req.query,
    )

    const result =
      await productService.getAllProducts(filters)

    res.status(200).json(
      new ApiResponse(
        200,
        result,
        'Products retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}

// GET /api/v1/products/:slug
export async function getProduct(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { slug } = validate(
      productSlugSchema,
      req.params,
    )

    const product =
      await productService.getProductBySlug(slug)

    res.status(200).json(
      new ApiResponse(
        200,
        product,
        'Product retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}

// GET /api/v1/products/featured
export async function getFeaturedProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { limit } = validate(
      productCollectionQuerySchema,
      req.query,
    )

    const products =
      await productService.getFeaturedProducts(
        limit,
      )

    res.status(200).json(
      new ApiResponse(
        200,
        {
          products,
          total: products.length,
        },
        'Featured products retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}

// GET /api/v1/products/new-arrivals
export async function getNewArrivals(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { limit } = validate(
      productCollectionQuerySchema,
      req.query,
    )

    const products =
      await productService.getNewArrivals(limit)

    res.status(200).json(
      new ApiResponse(
        200,
        {
          products,
          total: products.length,
        },
        'New arrivals retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}

// GET /api/v1/products/:slug/related
export async function getRelatedProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { slug } = validate(
      productSlugSchema,
      req.params,
    )

    const { limit } = validate(
      relatedProductsQuerySchema,
      req.query,
    )

    const products =
      await productService.getRelatedProducts(
        slug,
        limit,
      )

    res.status(200).json(
      new ApiResponse(
        200,
        {
          products,
          total: products.length,
        },
        'Related products retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}
