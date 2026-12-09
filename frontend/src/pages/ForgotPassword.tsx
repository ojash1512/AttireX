
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
  Mail,
  ArrowRight,
  ArrowLeft,
  LockKeyhole,
  CheckCircle2,
} from 'lucide-react'

import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'

import type {
  ForgotPasswordForm,
  FormErrors,
} from '../types/auth'

import {
  validateForgotPassword,
} from '../utils/authValidation'

export default function ForgotPassword() {
  const [form, setForm] =
    useState<ForgotPasswordForm>({
      email: '',
    })

  const [errors, setErrors] =
    useState<FormErrors<ForgotPasswordForm>>({})

  const [submitted, setSubmitted] =
    useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors =
      validateForgotPassword(form)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      document.getElementById('email')?.focus()
      return
    }

    setSubmitted(true)
  }

  function handleReset() {
    setSubmitted(false)
    setForm({ email: '' })
    setErrors({})
  }

  return (
    <AuthLayout
      eyebrow="Account Recovery"
      title="Forgot Password?"
      description="Enter your email address to preview the password recovery process."
    >

      {!submitted ? (
        <>

          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-[#eeeae3]">

            <LockKeyhole
              size={29}
              strokeWidth={1.5}
            />

          </div>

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
              placeholder="Enter your email address"
              autoComplete="email"
              error={errors.email}
              icon={<Mail size={18} />}
              onChange={(value) => {
                setForm({ email: value })
                setErrors({})
              }}
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-brand-black px-5 py-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
            >

              Request Password Reset

              <ArrowRight size={17} />

            </button>

          </form>

          <p className="mt-5 text-xs leading-6 text-brand-muted">
            Password reset emails will be
            available after backend integration.
            This form does not send emails.
          </p>

        </>
      ) : (
        <div
          role="status"
          className="border border-green-200 bg-green-50 p-6"
        >

          <CheckCircle2
            size={40}
            strokeWidth={1.5}
            className="text-green-700"
          />

          <h2 className="mt-5 font-display text-2xl">
            Request Validated
          </h2>

          <p className="mt-4 text-sm leading-7 text-brand-muted">
            Your email address has passed
            validation.
          </p>

          <p className="mt-2 break-all text-sm font-medium">
            {form.email}
          </p>

          <p className="mt-4 text-xs leading-6 text-brand-muted">
            No reset email has been sent.
            Actual password recovery requires
            a backend and email service.
          </p>

          <button
            type="button"
            onClick={handleReset}
            className="mt-5 text-xs font-semibold underline underline-offset-4"
          >
            Try Another Email
          </button>

        </div>
      )}

      <Link
        to="/login"
        className="mt-8 flex items-center justify-center gap-3 border border-brand-black px-5 py-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-brand-black hover:text-white"
      >

        <ArrowLeft size={17} />

        Back to Sign In

      </Link>

    </AuthLayout>
  )
}
