
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { ApiError } from '../utils/ApiError.js'

import {
  ACCESS_COOKIE_NAME,
} from '../utils/authCookies.js'

import {
  verifyAccessToken,
} from '../utils/token.js'

import {
  getAuthenticatedUser,
} from '../services/auth.service.js'

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const accessToken =
      req.cookies?.[ACCESS_COOKIE_NAME]

    if (
      typeof accessToken !== 'string' ||
      !accessToken
    ) {
      throw new ApiError(
        401,
        'Authentication required. Please log in.'
      )
    }

    const payload = verifyAccessToken(
      accessToken
    )

    const user = await getAuthenticatedUser(
      payload.userId
    )

    req.user = user

    next()
  } catch (error) {
    next(error)
  }
}
