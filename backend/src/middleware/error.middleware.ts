
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { ApiError } from '../utils/ApiError.js'
import { env } from '../config/env.js'

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
): void {
  if (res.headersSent) {
    next(error)
    return
  }

  let statusCode = 500
  let message = 'Internal server error'
  let errors: unknown[] = []

  if (error instanceof ApiError) {
    statusCode = error.statusCode
    message = error.message
    errors = error.errors
  } else if (
    error instanceof SyntaxError &&
    'status' in error &&
    error.status === 400
  ) {
    statusCode = 400
    message = 'Invalid JSON request body'
  }

  if (statusCode >= 500) {
    console.error(error)
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors,
    ...(env.NODE_ENV === 'development' &&
    error instanceof Error
      ? { stack: error.stack }
      : {}),
  })
}
