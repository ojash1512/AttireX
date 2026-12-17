
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'

import { env } from './config/env.js'
import apiRoutes from './routes/index.js'

import {
  notFound,
} from './middleware/notFound.middleware.js'

import {
  errorHandler,
} from './middleware/error.middleware.js'

import {
  csrfProtection,
} from './middleware/csrf.middleware.js'

const app = express()

app.disable('x-powered-by')

app.use(helmet())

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

app.use(
  morgan(
    env.NODE_ENV === 'production'
      ? 'combined'
      : 'dev'
  )
)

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

app.use(cookieParser())

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to AttireX API',
    version: env.API_VERSION,
    healthEndpoint:
      `/api/${env.API_VERSION}/health`,
  })
})

app.use(
  `/api/${env.API_VERSION}`,
  csrfProtection,
  apiRoutes
)

app.use(notFound)

app.use(errorHandler)

export default app
