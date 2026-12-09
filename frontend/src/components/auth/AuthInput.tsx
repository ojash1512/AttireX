
import type {
  HTMLInputTypeAttribute,
  ReactNode,
} from 'react'

interface AuthInputProps {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: HTMLInputTypeAttribute
  placeholder?: string
  autoComplete?: string
  error?: string
  icon?: ReactNode
}

export default function AuthInput({
  name,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  icon,
}: AuthInputProps) {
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

        {icon && (
          <span className="shrink-0 text-brand-muted">
            {icon}
          </span>
        )}

        <input
          id={name}
          name={name}
          type={type}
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
