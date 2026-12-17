import jwt from 'jsonwebtoken'
import { randomUUID } from 'node:crypto'

import { env } from '../config/env.js'
import { ApiError } from './ApiError.js'

import type {
  AccessTokenPayload,
  RefreshTokenPayload,
} from '../types/auth.js'

const ISSUER = 'attirex-api'
const AUDIENCE = 'attirex-client'

export function generateAccessToken(
  userId: string
): string {
  const payload: AccessTokenPayload = {
    userId,
    type: 'access',
  }

  return jwt.sign(
    payload,
    env.JWT_ACCESS_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: env.JWT_ACCESS_EXPIRES_IN,
      issuer: ISSUER,
      audience: AUDIENCE,
      jwtid: randomUUID(),
    }
  )
}

export function generateRefreshToken(
  userId: string,
  sessionId: string
): string {
  const payload: RefreshTokenPayload = {
    userId,
    sessionId,
    type: 'refresh',
  }

  return jwt.sign(
    payload,
    env.JWT_REFRESH_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: env.JWT_REFRESH_EXPIRES_IN,
      issuer: ISSUER,
      audience: AUDIENCE,
      jwtid: randomUUID(),
    }
  )
}

export function verifyAccessToken(
  token: string
): AccessTokenPayload {
  try {
    const decoded = jwt.verify(
      token,
      env.JWT_ACCESS_SECRET,
      {
        algorithms: ['HS256'],
        issuer: ISSUER,
        audience: AUDIENCE,
      }
    )

    if (
      typeof decoded === 'string' ||
      decoded.type !== 'access' ||
      typeof decoded.userId !== 'string' ||
      typeof decoded.exp !== 'number'
    ) {
      throw new Error('Invalid access token payload')
    }

    return {
      userId: decoded.userId,
      type: 'access',
    }
  } catch {
    throw new ApiError(
      401,
      'Invalid or expired access token'
    )
  }
}

export function verifyRefreshToken(
  token: string
): RefreshTokenPayload {
  try {
    const decoded = jwt.verify(
      token,
      env.JWT_REFRESH_SECRET,
      {
        algorithms: ['HS256'],
        issuer: ISSUER,
        audience: AUDIENCE,
      }
    )

    if (
      typeof decoded === 'string' ||
      decoded.type !== 'refresh' ||
      typeof decoded.userId !== 'string' ||
      typeof decoded.sessionId !== 'string' ||
      typeof decoded.exp !== 'number'
    ) {
      throw new Error('Invalid refresh token payload')
    }

    return {
      userId: decoded.userId,
      sessionId: decoded.sessionId,
      type: 'refresh',
    }
  } catch {
    throw new ApiError(
      401,
      'Invalid or expired refresh token'
    )
  }
}