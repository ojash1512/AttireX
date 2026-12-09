
export interface LoginForm {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterForm {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  acceptDemo: boolean
}

export interface ForgotPasswordForm {
  email: string
}

export type FormErrors<T> = Partial<
  Record<keyof T, string>
>

export interface PasswordRequirements {
  minLength: boolean
  uppercase: boolean
  lowercase: boolean
  number: boolean
  specialCharacter: boolean
}
