
import { createHash, randomUUID } from 'node:crypto'
import { Prisma } from '@prisma/client'

import { prisma } from '../config/database.js'
import { ApiError } from '../utils/ApiError.js'

import {
  hashPassword,
  comparePassword,
} from '../utils/password.js'

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/token.js'

import type {
  RegisterInput,
  LoginInput,
  AuthUser,
  AuthTokens,
} from '../types/auth.js'

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000

const userSelect = {
  id: true,
  fullName: true,
  email: true,
  phone: true,
  role: true,
  createdAt: true,
} satisfies Prisma.UserSelect

interface AuthResult {
  user: AuthUser
  tokens: AuthTokens
}

function hashToken(token: string): string {
  return createHash('sha256')
    .update(token)
    .digest('hex')
}

function getSessionExpiry(): Date {
  return new Date(Date.now() + SESSION_DURATION)
}

function sanitizeUserAgent(
  userAgent?: string
): string | null {
  return userAgent?.slice(0, 500) || null
}

async function createSession(
  db: Prisma.TransactionClient,
  userId: string,
  userAgent?: string
): Promise<AuthTokens> {
  const sessionId = randomUUID()

  const accessToken = generateAccessToken(userId)

  const refreshToken = generateRefreshToken(
    userId,
    sessionId
  )

  await db.refreshSession.create({
    data: {
      id: sessionId,
      userId,
      tokenHash: hashToken(refreshToken),
      expiresAt: getSessionExpiry(),
      userAgent: sanitizeUserAgent(userAgent),
    },
  })

  return {
    accessToken,
    refreshToken,
  }
}

export async function registerUser(
  input: RegisterInput,
  userAgent?: string
): Promise<AuthResult> {
  const email = input.email.trim().toLowerCase()

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  })

  if (existingUser) {
    throw new ApiError(
      409,
      'An account with this email already exists'
    )
  }

  const passwordHash = await hashPassword(
    input.password
  )

  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          fullName: input.fullName.trim(),
          email,
          passwordHash,
          role: 'CUSTOMER',
        },
        select: userSelect,
      })

      const tokens = await createSession(
        tx,
        user.id,
        userAgent
      )

      return {
        user,
        tokens,
      }
    })
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ApiError(
        409,
        'An account with this email already exists'
      )
    }

    throw error
  }
}

const dummyPasswordHash = hashPassword(
  randomUUID()
)

export async function loginUser(
  input: LoginInput,
  userAgent?: string
): Promise<AuthResult> {
  const email = input.email.trim().toLowerCase()

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      ...userSelect,
      passwordHash: true,
      isActive: true,
    },
  })

  const passwordHash =
    user?.passwordHash ?? (await dummyPasswordHash)

  const isPasswordValid = await comparePassword(
    input.password,
    passwordHash
  )

  if (!user || !isPasswordValid || !user.isActive) {
    throw new ApiError(
      401,
      'Invalid email or password'
    )
  }

  const tokens = await createSession(
    prisma,
    user.id,
    userAgent
  )

  const safeUser: AuthUser = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  }

  return {
    user: safeUser,
    tokens,
  }
}

export async function refreshUserSession(
  refreshToken: string
): Promise<AuthTokens> {
  const payload = verifyRefreshToken(refreshToken)

  const tokenHash = hashToken(refreshToken)

  const session = await prisma.refreshSession.findUnique({
    where: {
      id: payload.sessionId,
    },
    include: {
      user: {
        select: {
          id: true,
          isActive: true,
        },
      },
    },
  })

  if (
    !session ||
    session.userId !== payload.userId ||
    session.revokedAt ||
    session.expiresAt <= new Date() ||
    !session.user.isActive
  ) {
    throw new ApiError(
      401,
      'Invalid or expired session'
    )
  }

  if (session.tokenHash !== tokenHash) {
    await prisma.refreshSession.updateMany({
      where: {
        id: session.id,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    })

    throw new ApiError(
      401,
      'Session revoked. Please log in again.'
    )
  }

  const newAccessToken = generateAccessToken(
    session.userId
  )

  const newRefreshToken = generateRefreshToken(
    session.userId,
    session.id
  )

  const result = await prisma.refreshSession.updateMany({
    where: {
      id: session.id,
      userId: session.userId,
      tokenHash,
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
      user: {
        isActive: true,
      },
    },
    data: {
      tokenHash: hashToken(newRefreshToken),
      expiresAt: getSessionExpiry(),
    },
  })

  if (result.count !== 1) {
    throw new ApiError(
      401,
      'Session could not be refreshed'
    )
  }

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  }
}

export async function logoutUser(
  refreshToken?: string
): Promise<void> {
  if (!refreshToken) {
    return
  }

  let payload

  try {
    payload = verifyRefreshToken(refreshToken)
  } catch {
    return
  }

  await prisma.refreshSession.updateMany({
    where: {
      id: payload.sessionId,
      userId: payload.userId,
      tokenHash: hashToken(refreshToken),
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  })
}

export async function getAuthenticatedUser(
  userId: string
): Promise<AuthUser> {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      isActive: true,
    },
    select: userSelect,
  })

  if (!user) {
    throw new ApiError(
      401,
      'User account is unavailable'
    )
  }

  return user
}

export async function revokeAllUserSessions(
  userId: string
): Promise<void> {
  await prisma.refreshSession.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  })
}
