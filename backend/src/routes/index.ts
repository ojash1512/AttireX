
import { Router } from 'express'

import { env } from '../config/env.js'
import { healthCheck } from '../controllers/health.controller.js'
import { ApiResponse } from '../utils/ApiResponse.js'

import authRoutes from './auth.routes.js'
import categoryRoutes from './category.routes.js'
import productRoutes from './product.routes.js'
import orderRoutes from './order.routes.js'

const router = Router()

const basePath = `/api/${env.API_VERSION}`

router.get('/', (_req, res) => {
  res.status(200).json(
    new ApiResponse(
      200,
      {
        service: 'AttireX API',
        version: env.API_VERSION,

        endpoints: {
          health: `${basePath}/health`,

          authentication: {
            register: `${basePath}/auth/register`,
            login: `${basePath}/auth/login`,
            refresh: `${basePath}/auth/refresh`,
            logout: `${basePath}/auth/logout`,
            profile: `${basePath}/auth/me`,
          },

          categories: {
            list: `${basePath}/categories`,
            details: `${basePath}/categories/:slug`,
          },

          products: {
            list: `${basePath}/products`,
            featured: `${basePath}/products/featured`,
            newArrivals: `${basePath}/products/new-arrivals`,
            details: `${basePath}/products/:slug`,
            related: `${basePath}/products/:slug/related`,
          },
        },
      },
      'Welcome to AttireX API',
    ),
  )
})

// Health check
router.get('/health', healthCheck)

// Authentication routes
router.use('/auth', authRoutes)

// Category routes
router.use('/categories', categoryRoutes)

// Product routes
router.use('/products', productRoutes)
router.use('/orders', orderRoutes)

export default router
