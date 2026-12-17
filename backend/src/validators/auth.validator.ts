import { z } from 'zod'

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .email('Please enter a valid email address')

const passwordSchema = z
  .string()
  .min(8, 'Password must contain at least 8 characters')
  .max(72, 'Password is too long')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter')
  .regex(/[a-z]/, 'Password must contain a lowercase letter')
  .regex(/[0-9]/, 'Password must contain a number')
  .regex(
    /[^A-Za-z0-9\s]/,
    'Password must contain a special character'
  )
  .refine(
    (password) => Buffer.byteLength(password, 'utf8') <= 72,
    'Password must not exceed 72 bytes'
  )

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must contain at least 2 characters')
    .max(100, 'Full name is too long'),

  email: emailSchema,

  password: passwordSchema,
}).strict()

export const loginSchema = z.object({
  email: emailSchema,

  password: z
    .string()
    .min(1, 'Password is required')
    .refine(
      (password) => Buffer.byteLength(password, 'utf8') <= 72,
      'Invalid password'
    ),
}).strict()

export type RegisterSchema = z.infer<typeof registerSchema>

export type LoginSchema = z.infer<typeof loginSchema>