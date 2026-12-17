
import type { Response, CookieOptions } from 'express'

import { env } from '../config/env.js'
import type { AuthTokens } from '../types/auth.js'

export const ACCESS_COOKIE_NAME = 'attirex_access_token'

export const REFRESH_COOKIE_NAME = 'attirex_refresh_token'

const ACCESS_TOKEN_MAX_AGE = 15 * 60 * 1000

const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
}

const accessCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  path: '/',
}

const refreshCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  path: `/api/${env.API_VERSION}/auth`,
}

export function setAuthCookies(
  res: Response,
  tokens: AuthTokens
): void {
  res.cookie(
    ACCESS_COOKIE_NAME,
    tokens.accessToken,
    {
      ...accessCookieOptions,
      maxAge: ACCESS_TOKEN_MAX_AGE,
    }
  )

  res.cookie(
    REFRESH_COOKIE_NAME,
    tokens.refreshToken,
    {
      ...refreshCookieOptions,
      maxAge: REFRESH_TOKEN_MAX_AGE,
    }
  )
}

export function clearAuthCookies(
  res: Response
): void {
  res.clearCookie(
    ACCESS_COOKIE_NAME,
    accessCookieOptions
  )

  res.clearCookie(
    REFRESH_COOKIE_NAME,
    refreshCookieOptions
  )
}
