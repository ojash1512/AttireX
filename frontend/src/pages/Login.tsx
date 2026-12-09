
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
  Mail,
  ArrowRight,
  Info,
  CheckCircle2,
  LayoutDashboard,
} from 'lucide-react'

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

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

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

    setFeedback(
      'Login form validated successfully. Actual sign-in will be available after backend integration. You can explore the demo account below.'
    )

    setForm((previous) => ({
      ...previous,
      password: '',
    }))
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

        <div className="flex flex-wrap items-center justify-between gap-3">

          <label className="flex cursor-pointer items-center gap-2">

            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(event) =>
                updateField(
                  'rememberMe',
                  event.target.checked
                )
              }
              className="h-4 w-4 accent-black"
            />

            <span className="text-xs text-brand-muted">
              Remember me
            </span>

          </label>

          <Link
            to="/forgot-password"
            className="text-xs font-medium underline underline-offset-4 hover:text-brand-muted"
          >
            Forgot password?
          </Link>

        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 bg-brand-black px-5 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
        >

          Sign In

          <ArrowRight size={17} />

        </button>

        {feedback && (
          <div
            role="status"
            className="flex items-start gap-3 border border-green-200 bg-green-50 p-4 text-xs leading-6 text-green-800"
          >

            <CheckCircle2
              size={19}
              className="shrink-0"
            />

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

      {/* Demo Account Access */}

      <div className="mt-7 border border-neutral-200 bg-[#eeeae3] p-5">

        <div className="flex items-center gap-3">

          <LayoutDashboard size={21} />

          <h2 className="text-sm font-semibold">
            Explore AttireX
          </h2>

        </div>

        <p className="mt-3 text-xs leading-6 text-brand-muted">
          Preview the customer dashboard,
          order history, profile and saved
          addresses without creating an account.
        </p>

        <Link
          to="/account"
          className="mt-5 flex w-full items-center justify-center gap-3 bg-brand-black px-4 py-4 text-[10px] font-semibold uppercase tracking-widest text-white hover:bg-neutral-700"
        >

          Explore Demo Account

          <ArrowRight size={16} />

        </Link>

      </div>

      <div className="mt-6 flex items-start gap-3 bg-neutral-100 p-4">

        <Info
          size={18}
          className="shrink-0 text-brand-muted"
        />

        <p className="text-xs leading-6 text-brand-muted">
          Authentication is currently in demo mode.
          No credentials are saved or transmitted.
          Remember me is a UI preview only.
        </p>

      </div>

    </AuthLayout>
  )
}
