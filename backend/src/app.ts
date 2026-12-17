
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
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

if (env.NODE_ENV === 'production') app.set('trust proxy', 1)
app.use(helmet({
  contentSecurityPolicy: {
    directives: { imgSrc: ["'self'", 'data:', 'https:'], styleSrc: ["'self'", "'unsafe-inline'"] },
  },
}))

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

if (env.NODE_ENV !== 'production') app.get('/', (_req, res) => {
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

if (env.NODE_ENV === 'production') {
  const frontend = fileURLToPath(new URL('../../frontend/dist/', import.meta.url))
  app.use(express.static(frontend))
  app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
    res.sendFile(path.join(frontend, 'index.html'))
  })
}
app.use(notFound)

app.use(errorHandler)

export default app
