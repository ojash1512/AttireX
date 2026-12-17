
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { env } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'

const SAFE_METHODS = new Set([
  'GET',
  'HEAD',
  'OPTIONS',
])

const allowedOrigin = new URL(
  env.CLIENT_URL
).origin

export function csrfProtection(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (SAFE_METHODS.has(req.method)) {
    next()
    return
  }

  const origin = req.get('origin')

  if (!origin || origin !== allowedOrigin) {
    next(
      new ApiError(
        403,
        'Request origin is not allowed'
      )
    )

    return
  }

  const fetchSite = req.get('sec-fetch-site')

  if (fetchSite === 'cross-site') {
    next(
      new ApiError(
        403,
        'Cross-site request blocked'
      )
    )

    return
  }

  next()
}
