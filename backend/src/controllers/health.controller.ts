
import type { Request, Response } from 'express'

import { ApiResponse } from '../utils/ApiResponse.js'
import { env } from '../config/env.js'
import { prisma } from '../config/database.js'

export async function healthCheck(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const startTime = Date.now()

    await prisma.$queryRaw`SELECT 1`

    const databaseResponseTime = Date.now() - startTime

    res.status(200).json(
      new ApiResponse(
        200,
        {
          service: 'AttireX API',
          status: 'healthy',
          environment: env.NODE_ENV,
          version: env.API_VERSION,

          database: {
            provider: 'PostgreSQL',
            status: 'connected',
            responseTimeMs: databaseResponseTime,
          },

          uptime: Math.floor(process.uptime()),
          timestamp: new Date().toISOString(),
        },
        'AttireX backend and database are healthy'
      )
    )
  } catch (error) {
    console.error('Database health check failed:', error)

    res.status(503).json({
      success: false,
      statusCode: 503,
      message: 'Database service unavailable',

      data: {
        service: 'AttireX API',
        status: 'unhealthy',

        database: {
          provider: 'PostgreSQL',
          status: 'disconnected',
        },

        timestamp: new Date().toISOString(),
      },
    })
  }
}
