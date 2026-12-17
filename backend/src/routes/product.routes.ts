
import { Router } from 'express'

import {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getNewArrivals,
  getRelatedProducts,
} from '../controllers/product.controller.js'

const router = Router()

// GET /api/v1/products
router.get('/', getProducts)

// GET /api/v1/products/featured
router.get('/featured', getFeaturedProducts)

// GET /api/v1/products/new-arrivals
router.get('/new-arrivals', getNewArrivals)

// GET /api/v1/products/:slug/related
router.get('/:slug/related', getRelatedProducts)

// GET /api/v1/products/:slug
router.get('/:slug', getProduct)

export default router
