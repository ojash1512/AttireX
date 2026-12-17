
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link, useNavigate, useLocation } from 'react-router-dom'

import {
  Mail,
  ArrowRight,
} from 'lucide-react'

import { useAuthStore } from '../store/authStore'

import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import PasswordInput from '../components/auth/PasswordInput'

import type {
  LoginForm,
  FormErrors,
} from '../types/auth'

import {
  validateLogin,
} from '../utils/authValidation'

const initialForm: LoginForm = {
  email: '',
  password: '',
  rememberMe: false,
}

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const action = useAuthStore(state => state.signIn)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] =
    useState<LoginForm>(initialForm)

  const [errors, setErrors] =
    useState<FormErrors<LoginForm>>({})

  const [feedback, setFeedback] =
    useState('')

  function updateField<K extends keyof LoginForm>(
    field: K,
    value: LoginForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))

    setFeedback('')
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    if (submitting) return

    setFeedback('')

    const validationErrors =
      validateLogin(form)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstError =
        Object.keys(validationErrors)[0]

      document.getElementById(firstError)?.focus()

      return
    }

    setSubmitting(true)
    try {
      await action(form.email, form.password)
      const from = location.state?.from
      navigate(typeof from === 'string' && /^\/(checkout|account(?:\/.*)?|order-confirmation\/[^/]+)$/.test(from) ? from : '/account', { replace: true })
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to complete request.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Your Personal Style Journey"
      title="Welcome Back."
      description="Sign in to access your personal collection, saved favourites and order history."
    >

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <AuthInput
          name="email"
          label="Email Address"
          type="email"
          value={form.email}
          placeholder="Enter your email"
          autoComplete="email"
          error={errors.email}
          icon={<Mail size={18} />}
          onChange={(value) =>
            updateField('email', value)
          }
        />

        <PasswordInput
          name="password"
          label="Password"
          value={form.password}
          error={errors.password}
          autoComplete="current-password"
          onChange={(value) =>
            updateField('password', value)
          }
        />

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-3 bg-brand-black px-5 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
        >

          Sign In

          <ArrowRight size={17} />

        </button>

        {feedback && (
          <div
            role="status"
            className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-xs leading-6 text-red-800"
          >

            <p>{feedback}</p>

          </div>
        )}

      </form>

      <div className="my-7 flex items-center gap-4">

        <div className="flex-1 border-t border-neutral-200" />

        <span className="text-[10px] uppercase tracking-widest text-brand-muted">
          New to AttireX?
        </span>

        <div className="flex-1 border-t border-neutral-200" />

      </div>

      <Link
        to="/register"
        className="flex w-full items-center justify-center border border-brand-black px-5 py-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-brand-black hover:text-white"
      >
        Create an Account
      </Link>

    </AuthLayout>
  )
}
