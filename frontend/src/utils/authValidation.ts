
import type {
  LoginForm,
  RegisterForm,
  ForgotPasswordForm,
  FormErrors,
  PasswordRequirements,
} from '../types/auth'

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  )
}

export function getPasswordRequirements(
  password: string
): PasswordRequirements {
  return {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    specialCharacter: /[^A-Za-z0-9\s]/.test(password),
  }
}

export function getPasswordStrength(
  password: string
): number {
  const requirements =
    getPasswordRequirements(password)

  return Object.values(requirements)
    .filter(Boolean).length
}

export function validateLogin(
  form: LoginForm
): FormErrors<LoginForm> {
  const errors: FormErrors<LoginForm> = {}

  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.password) {
    errors.password = 'Password is required.'
  }

  return errors
}

export function validateRegister(
  form: RegisterForm
): FormErrors<RegisterForm> {
  const errors: FormErrors<RegisterForm> = {}

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.'
  }

  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (getPasswordStrength(form.password) !== 5) {
    errors.password =
      'Your password must meet all the requirements.'
  }

  if (!form.confirmPassword) {
    errors.confirmPassword =
      'Please confirm your password.'
  } else if (
    form.password !== form.confirmPassword
  ) {
    errors.confirmPassword =
      'Passwords do not match.'
  }

  if (!form.acceptDemo) {
    errors.acceptDemo =
      'Please acknowledge the demo account notice.'
  }

  return errors
}

export function validateForgotPassword(
  form: ForgotPasswordForm
): FormErrors<ForgotPasswordForm> {
  const errors: FormErrors<ForgotPasswordForm> = {}

  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}
