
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
})

const result = envSchema.safeParse(process.env)

if (!result.success) {
  console.error(
    'Invalid environment configuration:',
    result.error.issues
  )

  process.exit(1)
}

export const env = result.data
