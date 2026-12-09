
import { CheckCircle2, Circle } from 'lucide-react'

import {
  getPasswordRequirements,
  getPasswordStrength,
} from '../../utils/authValidation'

interface PasswordStrengthProps {
  password: string
}

export default function PasswordStrength({
  password,
}: PasswordStrengthProps) {
  const requirements =
    getPasswordRequirements(password)

  const score = getPasswordStrength(password)

  const rules = [
    {
      label: 'At least 8 characters',
      valid: requirements.minLength,
    },
    {
      label: 'One uppercase letter',
      valid: requirements.uppercase,
    },
    {
      label: 'One lowercase letter',
      valid: requirements.lowercase,
    },
    {
      label: 'One number',
      valid: requirements.number,
    },
    {
      label: 'One special character',
      valid: requirements.specialCharacter,
    },
  ]

  const strengthLabel =
    score <= 2
      ? 'Weak'
      : score <= 4
        ? 'Moderate'
        : 'Strong'

  const barColor =
    score <= 2
      ? 'bg-red-600'
      : score <= 4
        ? 'bg-amber-500'
        : 'bg-green-600'

  const textColor =
    score <= 2
      ? 'text-red-700'
      : score <= 4
        ? 'text-amber-700'
        : 'text-green-700'

  return (
    <div className="mt-4 border border-neutral-200 bg-white p-4">

      <div className="flex items-center justify-between">

        <p className="text-xs font-medium">
          Password Strength
        </p>

        <p
          aria-live="polite"
          className={`text-xs font-semibold ${textColor}`}
        >
          {password ? strengthLabel : 'Not entered'}
        </p>

      </div>

      <div className="mt-3 grid grid-cols-5 gap-1">

        {Array.from({ length: 5 }).map(
          (_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-colors ${
                index < score
                  ? barColor
                  : 'bg-neutral-200'
              }`}
            />
          )
        )}

      </div>

      <div className="mt-4 space-y-2">

        {rules.map((rule) => (
          <div
            key={rule.label}
            className="flex items-center gap-2"
          >

            {rule.valid ? (
              <CheckCircle2
                size={15}
                className="text-green-700"
              />
            ) : (
              <Circle
                size={15}
                className="text-neutral-400"
              />
            )}

            <span
              className={`text-xs ${
                rule.valid
                  ? 'text-green-700'
                  : 'text-brand-muted'
              }`}
            >
              {rule.label}
            </span>

          </div>
        ))}

      </div>

    </div>
  )
}
