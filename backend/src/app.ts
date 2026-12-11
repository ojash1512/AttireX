
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import { env } from './config/env.js'

import apiRoutes from './routes/index.js'

import {
  notFound,
} from './middleware/notFound.middleware.js'

import {
  errorHandler,
} from './middleware/error.middleware.js'

const app = express()

// Disable framework identification
app.disable('x-powered-by')

// Security middleware
app.use(helmet())

// CORS configuration
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE',
      'OPTIONS',
    ],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
    ],
  })
)

// HTTP request logging
app.use(
  morgan(
    env.NODE_ENV === 'production'
      ? 'combined'
      : 'dev'
  )
)

// Request body parsers
app.use(
  express.json({
    limit: '1mb',
  })
)

app.use(
  express.urlencoded({
    extended: true,
    limit: '1mb',
  })
)

// Root endpoint
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to AttireX API',
    version: env.API_VERSION,
    healthEndpoint:
      `/api/${env.API_VERSION}/health`,
  })
})

// Versioned API routes
app.use(
  `/api/${env.API_VERSION}`,
  apiRoutes
)

// Handle unknown routes
app.use(notFound)

// Global error handler
app.use(errorHandler)

export default app
