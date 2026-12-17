import bcrypt from 'bcrypt'
import { env } from '../config/env.js'

export async function hashPassword(
  password: string
): Promise<string> {
  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('Password exceeds bcrypt byte limit')
  }

  return bcrypt.hash(
    password,
    env.BCRYPT_SALT_ROUNDS
  )
}

export async function comparePassword(
  password: string,
  passwordHash: string
): Promise<boolean> {
  if (Buffer.byteLength(password, 'utf8') > 72) {
    return false
  }

  return bcrypt.compare(
    password,
    passwordHash
  )
}