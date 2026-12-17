
import type { Role } from '@prisma/client'

export interface RegisterInput {
  fullName: string
  email: string
  password: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  fullName: string
  email: string
  phone: string | null
  role: Role
  createdAt: Date
}

export interface AccessTokenPayload {
  userId: string
  type: 'access'
}

export interface RefreshTokenPayload {
  userId: string
  sessionId: string
  type: 'refresh'
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
    }
  }
}
