
import { Router } from 'express'

import {
  register,
  login,
  refresh,
  logout,
  getMe,
} from '../controllers/auth.controller.js'

import {
  authenticate,
} from '../middleware/auth.middleware.js'

import {
  authorize,
} from '../middleware/role.middleware.js'

import {
  registerLimiter,
  loginLimiter,
  refreshLimiter,
} from '../middleware/rateLimit.middleware.js'

import { ApiResponse } from '../utils/ApiResponse.js'

const router = Router()

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

// Public authentication routes

router.post(
  '/register',
  registerLimiter,
  register
)

router.post(
  '/login',
  loginLimiter,
  login
)

router.post(
  '/refresh',
  refreshLimiter,
  refresh
)

router.post(
  '/logout',
  logout
)

// Protected customer routes

router.get(
  '/me',
  authenticate,
  getMe
)

// Administrator authorization test

router.get(
  '/admin-check',
  authenticate,
  authorize('ADMIN'),
  (_req, res) => {
    res.status(200).json(
      new ApiResponse(
        200,
        null,
        'Administrator access granted'
      )
    )
  }
)

export default router
