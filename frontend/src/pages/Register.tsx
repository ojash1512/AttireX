
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
  UserRound,
  Mail,
  ArrowRight,
  CheckCircle2,
  Info,
} from 'lucide-react'

import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import PasswordInput from '../components/auth/PasswordInput'
import PasswordStrength from '../components/auth/PasswordStrength'

import type {
  RegisterForm,
  FormErrors,
} from '../types/auth'

import {
  validateRegister,
} from '../utils/authValidation'

const initialForm: RegisterForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptDemo: false,
}

export default function Register() {
  const [form, setForm] =
    useState<RegisterForm>(initialForm)

  const [errors, setErrors] =
    useState<FormErrors<RegisterForm>>({})

  const [feedback, setFeedback] =
    useState('')

  function updateField<K extends keyof RegisterForm>(
    field: K,
    value: RegisterForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,

      ...(field === 'password'
        ? { confirmPassword: undefined }
        : {}),
    }))

    setFeedback('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setFeedback('')

    const validationErrors =
      validateRegister(form)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstError =
        Object.keys(validationErrors)[0]

      document.getElementById(firstError)?.focus()

      return
    }

    setFeedback(
      'Registration form validated successfully. Real account creation will be available after backend integration.'
    )

    // Clear sensitive form values.

    setForm(initialForm)
  }

  return (
    <AuthLayout
      eyebrow="Become an Insider"
      title="Create Account."
      description="Join the AttireX experience and discover a new standard of personal style."
    >

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <AuthInput
          name="fullName"
          label="Full Name"
          value={form.fullName}
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.fullName}
          icon={<UserRound size={18} />}
          onChange={(value) =>
            updateField('fullName', value)
          }
        />

        <AuthInput
          name="email"
          label="Email Address"
          type="email"
          value={form.email}
          placeholder="Enter your email address"
          autoComplete="email"
          error={errors.email}
          icon={<Mail size={18} />}
          onChange={(value) =>
            updateField('email', value)
          }
        />

        <div>

          <PasswordInput
            name="password"
            label="Password"
            value={form.password}
            placeholder="Create a password"
            autoComplete="new-password"
            error={errors.password}
            onChange={(value) =>
              updateField('password', value)
            }
          />

          <PasswordStrength
            password={form.password}
          />

        </div>

        <div>

          <PasswordInput
            name="confirmPassword"
            label="Confirm Password"
            value={form.confirmPassword}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            onChange={(value) =>
              updateField(
                'confirmPassword',
                value
              )
            }
          />

          {form.confirmPassword &&
            form.password === form.confirmPassword && (
              <p className="mt-2 flex items-center gap-2 text-xs text-green-700">

                <CheckCircle2 size={15} />

                Passwords match

              </p>
            )}

        </div>

        <div>

          <label className="flex cursor-pointer items-start gap-3">

            <input
              id="acceptDemo"
              type="checkbox"
              checked={form.acceptDemo}
              aria-invalid={Boolean(errors.acceptDemo)}
              aria-describedby={
                errors.acceptDemo
                  ? 'acceptDemo-error'
                  : undefined
              }
              onChange={(event) =>
                updateField(
                  'acceptDemo',
                  event.target.checked
                )
              }
              className="mt-1 h-4 w-4 shrink-0 accent-black"
            />

            <span className="text-xs leading-6 text-brand-muted">
              I understand that this is a
              demonstration registration form
              and no real account will be created.
            </span>

          </label>

          {errors.acceptDemo && (
            <p
              id="acceptDemo-error"
              className="mt-2 text-xs text-red-700"
            >
              {errors.acceptDemo}
            </p>
          )}

        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 bg-brand-black px-5 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
        >

          Create Account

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
          Already a Member?
        </span>

        <div className="flex-1 border-t border-neutral-200" />

      </div>

      <Link
        to="/login"
        className="flex w-full items-center justify-center border border-brand-black px-5 py-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-brand-black hover:text-white"
      >
        Sign In
      </Link>

      <div className="mt-6 flex items-start gap-3 bg-neutral-100 p-4">

        <Info
          size={18}
          className="shrink-0 text-brand-muted"
        />

        <p className="text-xs leading-6 text-brand-muted">
          This form validates your inputs locally.
          Passwords and registration details are
          not saved or transmitted.
        </p>

      </div>

    </AuthLayout>
  )
}
