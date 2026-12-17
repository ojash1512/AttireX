
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import * as categoryService from '../services/category.service.js'

import { ApiResponse } from '../utils/ApiResponse.js'
import { ApiError } from '../utils/ApiError.js'

export async function getCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const categories =
      await categoryService.getAllCategories()

    res.status(200).json(
      new ApiResponse(
        200,
        {
          categories,
          total: categories.length,
        },
        'Categories retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}

export async function getCategory(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { slug } = req.params

    if (typeof slug !== 'string' || !slug.trim()) {
      throw new ApiError(
        400,
        'Category slug is required',
      )
    }

    const category =
      await categoryService.getCategoryBySlug(slug)

    res.status(200).json(
      new ApiResponse(
        200,
        category,
        'Category retrieved successfully',
      ),
    )
  } catch (error) {
    next(error)
  }
}
