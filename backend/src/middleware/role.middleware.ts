
import type {
  Request,
  Response,
  NextFunction,
  RequestHandler,
} from 'express'

import type { Role } from '@prisma/client'

import { ApiError } from '../utils/ApiError.js'

export function authorize(
  ...allowedRoles: Role[]
): RequestHandler {
  return (
    req: Request,
    _res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      next(
        new ApiError(
          401,
          'Authentication required'
        )
      )

      return
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        new ApiError(
          403,
          'You do not have permission to access this resource'
        )
      )

      return
    }

    next()
  }
}
