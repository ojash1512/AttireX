
import { Router } from 'express'

import { env } from '../config/env.js'

import {
  healthCheck,
} from '../controllers/health.controller.js'

import { ApiResponse } from '../utils/ApiResponse.js'

import authRoutes from './auth.routes.js'

const router = Router()

router.get('/', (_req, res) => {
  res.status(200).json(
    new ApiResponse(
      200,
      {
        service: 'AttireX API',
        version: env.API_VERSION,

        endpoints: {
          health:
            `/api/${env.API_VERSION}/health`,

          authentication: {
            register:
              `/api/${env.API_VERSION}/auth/register`,

            login:
              `/api/${env.API_VERSION}/auth/login`,

            refresh:
              `/api/${env.API_VERSION}/auth/refresh`,

            logout:
              `/api/${env.API_VERSION}/auth/logout`,

            profile:
              `/api/${env.API_VERSION}/auth/me`,
          },
        },
      },
      'Welcome to AttireX REST API'
    )
  )
})

router.get('/health', healthCheck)

router.use('/auth', authRoutes)

export default router
