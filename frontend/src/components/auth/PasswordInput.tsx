
import { useState } from 'react'

import {
  Eye,
  EyeOff,
  LockKeyhole,
} from 'lucide-react'

interface PasswordInputProps {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
  autoComplete?: string
}

export default function PasswordInput({
  name,
  label,
  value,
  onChange,
  placeholder = 'Enter your password',
  error,
  autoComplete = 'current-password',
}: PasswordInputProps) {
  const [showPassword, setShowPassword] =
    useState(false)

  return (
    <div>

      <label
        htmlFor={name}
        className="mb-2 block text-xs font-semibold"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-3 border bg-white px-4 transition-colors focus-within:border-brand-black ${
          error
            ? 'border-red-600'
            : 'border-neutral-300'
        }`}
      >

        <LockKeyhole
          size={18}
          className="shrink-0 text-brand-muted"
        />

        <input
          id={name}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : undefined
          }
          onChange={(event) =>
            onChange(event.target.value)
          }
          className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-neutral-400"
        />

        <button
          type="button"
          aria-label={
            showPassword
              ? 'Hide password'
              : 'Show password'
          }
          aria-pressed={showPassword}
          onClick={() =>
            setShowPassword((previous) => !previous)
          }
          className="shrink-0 text-brand-muted transition-colors hover:text-brand-black"
        >

          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}

        </button>

      </div>

      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-xs text-red-700"
        >
          {error}
        </p>
      )}

    </div>
  )
}
