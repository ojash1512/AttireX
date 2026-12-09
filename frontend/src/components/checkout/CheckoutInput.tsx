
import type { HTMLInputTypeAttribute } from 'react'

interface CheckoutInputProps {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: HTMLInputTypeAttribute
  placeholder?: string
  error?: string
  required?: boolean
  autoComplete?: string
  maxLength?: number
  inputMode?: 'text' | 'email' | 'tel' | 'numeric'
}

export default function CheckoutInput({
  name,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  required = true,
  autoComplete,
  maxLength,
  inputMode,
}: CheckoutInputProps) {
  return (
    <div className="min-w-0">

      <label
        htmlFor={name}
        className="mb-2 block text-xs font-medium"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-700">*</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${name}-error` : undefined
        }
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={`w-full border bg-white px-4 py-3.5 text-sm outline-none transition-colors ${
          error
            ? 'border-red-600'
            : 'border-neutral-300 focus:border-brand-black'
        }`}
      />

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
