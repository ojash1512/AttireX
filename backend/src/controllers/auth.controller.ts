
import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { ApiError } from '../utils/ApiError.js'
import { ApiResponse } from '../utils/ApiResponse.js'

import {
  registerSchema,
  loginSchema,
} from '../validators/auth.validator.js'

import {
  registerUser,
  loginUser,
  refreshUserSession,
  logoutUser,
  getAuthenticatedUser,
} from '../services/auth.service.js'

import {
  ACCESS_COOKIE_NAME,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
  clearAuthCookies,
} from '../utils/authCookies.js'

import {
  verifyAccessToken,
} from '../utils/token.js'

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = registerSchema.safeParse(req.body)

    if (!result.success) {
      throw new ApiError(
        400,
        'Registration validation failed',
        result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        }))
      )
    }

    const { user, tokens } = await registerUser(
      result.data,
      req.get('user-agent')
    )

    setAuthCookies(res, tokens)

    res.status(201).json(
      new ApiResponse(
        201,
        { user },
        'Account created successfully'
      )
    )
  } catch (error) {
    next(error)
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = loginSchema.safeParse(req.body)

    if (!result.success) {
      throw new ApiError(
        400,
        'Login validation failed',
        result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        }))
      )
    }

    const { user, tokens } = await loginUser(
      result.data,
      req.get('user-agent')
    )

    setAuthCookies(res, tokens)

    res.status(200).json(
      new ApiResponse(
        200,
        { user },
        'Login successful'
      )
    )
  } catch (error) {
    next(error)
  }
}

export async function refresh(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const refreshToken =
      req.cookies?.[REFRESH_COOKIE_NAME]

    if (
      typeof refreshToken !== 'string' ||
      !refreshToken
    ) {
      throw new ApiError(
        401,
        'Refresh token is missing'
      )
    }

    const tokens = await refreshUserSession(
      refreshToken
    )

    setAuthCookies(res, tokens)

    res.status(200).json(
      new ApiResponse(
        200,
        null,
        'Session refreshed successfully'
      )
    )
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.statusCode === 401
    ) {
      clearAuthCookies(res)
    }

    next(error)
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const refreshToken =
      req.cookies?.[REFRESH_COOKIE_NAME]

    await logoutUser(
      typeof refreshToken === 'string'
        ? refreshToken
        : undefined
    )

    clearAuthCookies(res)

    res.status(200).json(
      new ApiResponse(
        200,
        null,
        'Logged out successfully'
      )
    )
  } catch (error) {
    next(error)
  }
}

export async function getMe(
  req: Request,
  res: Response,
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
        'Authentication required'
      )
    }

    const payload = verifyAccessToken(
      accessToken
    )

    const user = await getAuthenticatedUser(
      payload.userId
    )

    res.status(200).json(
      new ApiResponse(
        200,
        { user },
        'User profile retrieved successfully'
      )
    )
  } catch (error) {
    next(error)
  }
}
