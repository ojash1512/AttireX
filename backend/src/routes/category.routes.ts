
import { Router } from 'express'

import {
  getCategories,
  getCategory,
} from '../controllers/category.controller.js'

const router = Router()

// GET /api/v1/categories
router.get('/', getCategories)

// GET /api/v1/categories/:slug
router.get('/:slug', getCategory)

export default router
    