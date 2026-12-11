import { Router } from 'express'

import { healthCheck } from '../controllers/health.controller.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import { env } from '../config/env.js'

const router = Router()

// API welcome endpoint
router.get('/', (_req, res) => {
  res.status(200).json(
    new ApiResponse(
      200,
      {
        service: 'AttireX API',
        version: env.API_VERSION,
        endpoints: {
          health: `/api/${env.API_VERSION}/health`,
        },
      },
      'Welcome to AttireX REST API'
    )
  )
})

// Health check endpoint
router.get('/health', healthCheck)

export default router