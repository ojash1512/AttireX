
import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  PORT: z.coerce
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(5000),

  CLIENT_URL: z
    .string()
    .url()
    .default('http://localhost:5173'),

  API_VERSION: z
    .string()
    .regex(/^v\d+$/)
    .default('v1'),

  DATABASE_URL: z
    .string()
    .min(1, 'Database URL is required')
    .refine(
      (url) =>
        url.startsWith('postgresql://') ||
        url.startsWith('postgres://'),
      'Invalid PostgreSQL connection URL'
    ),

  JWT_ACCESS_SECRET: z
    .string()
    .min(64, 'JWT access secret must contain at least 64 characters'),

  JWT_REFRESH_SECRET: z
    .string()
    .min(64, 'JWT refresh secret must contain at least 64 characters'),

  JWT_ACCESS_EXPIRES_IN: z
    .literal('15m')
    .default('15m'),

  JWT_REFRESH_EXPIRES_IN: z
    .literal('7d')
    .default('7d'),

  BCRYPT_SALT_ROUNDS: z.coerce
    .number()
    .int()
    .min(10)
    .max(14)
    .default(12),
}).refine(
  (data) =>
    data.JWT_ACCESS_SECRET !== data.JWT_REFRESH_SECRET,
  {
    message: 'Access and refresh secrets must be different',
    path: ['JWT_REFRESH_SECRET'],
  }
)

const result = envSchema.safeParse({ ...process.env, CLIENT_URL: process.env.CLIENT_URL || process.env.RENDER_EXTERNAL_URL })

if (!result.success) {
  console.error('\nInvalid environment configuration:\n')

  for (const issue of result.error.issues) {
    console.error(
      `${issue.path.join('.')}: ${issue.message}`
    )
  }

  process.exit(1)
}

export const env = result.data
