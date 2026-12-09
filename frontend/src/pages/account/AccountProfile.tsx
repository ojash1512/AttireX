
import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  UserRound,
  Mail,
  Phone,
  Save,
  CheckCircle2,
  Info,
} from 'lucide-react'

import { useAccountStore } from '../../store/accountStore'

import type { CustomerProfile } from '../../types/account'

import { isValidEmail } from '../../utils/authValidation'

import AuthInput from '../../components/auth/AuthInput'

type ProfileErrors = Partial<
  Record<keyof CustomerProfile, string>
>

export default function AccountProfile() {
  const profile = useAccountStore(
    (state) => state.profile
  )

  const updateProfile = useAccountStore(
    (state) => state.updateProfile
  )

  const [form, setForm] =
    useState<CustomerProfile>({ ...profile })

  const [errors, setErrors] =
    useState<ProfileErrors>({})

  const [saved, setSaved] =
    useState(false)

  function updateField(
    field: keyof CustomerProfile,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))

    setSaved(false)
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    const validationErrors: ProfileErrors = {}

    if (form.fullName.trim().length < 2) {
      validationErrors.fullName =
        'Enter your full name.'
    }

    if (!isValidEmail(form.email)) {
      validationErrors.email =
        'Enter a valid email address.'
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      validationErrors.phone =
        'Enter a valid 10-digit mobile number.'
    }

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      document.getElementById(
        Object.keys(validationErrors)[0]
      )?.focus()

      return
    }

    const updatedProfile = {
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
    }

    updateProfile(updatedProfile)
    setForm(updatedProfile)
    setSaved(true)
  }

  function handleCancel() {
    setForm({ ...profile })
    setErrors({})
    setSaved(false)
  }

  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join('') || 'AX'

  return (
    <div>

      <h2 className="font-display text-3xl sm:text-4xl">
        My Profile
      </h2>

      <p className="mt-3 text-sm text-brand-muted">
        Manage your personal information.
      </p>

      <div className="mt-8 border border-neutral-200 bg-white p-6 sm:p-8">

        {/* Profile Header */}

        <div className="flex items-center gap-5 border-b border-neutral-200 pb-7">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#eeeae3] font-display text-3xl">
            {initials}
          </div>

          <div className="min-w-0">

            <h3 className="break-words font-display text-2xl">
              {profile.fullName}
            </h3>

            <p className="mt-2 break-all text-xs text-brand-muted">
              {profile.email || 'AttireX Demo Account'}
            </p>

          </div>

        </div>

        {/* Profile Form */}

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-8 max-w-xl space-y-6"
        >

          <AuthInput
            name="fullName"
            label="Full Name"
            value={form.fullName}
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
            autoComplete="email"
            error={errors.email}
            icon={<Mail size={18} />}
            onChange={(value) =>
              updateField('email', value)
            }
          />

          <AuthInput
            name="phone"
            label="Mobile Number"
            type="tel"
            value={form.phone}
            autoComplete="tel-national"
            error={errors.phone}
            icon={<Phone size={18} />}
            onChange={(value) =>
              updateField(
                'phone',
                value.replace(/\D/g, '').slice(0, 10)
              )
            }
          />

          {saved && (
            <div
              role="status"
              className="flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-xs text-green-700"
            >

              <CheckCircle2 size={20} />

              Profile updated successfully on this device.

            </div>
          )}

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              className="inline-flex items-center gap-3 bg-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white hover:bg-neutral-700"
            >

              <Save size={17} />

              Save Changes

            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="border border-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-neutral-100"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

      <div className="mt-6 flex items-start gap-3 bg-neutral-100 p-5">

        <Info
          size={19}
          className="shrink-0"
        />

        <p className="text-xs leading-6 text-brand-muted">
          Profile changes are saved locally.
          Email verification, password changes
          and account security settings will
          be available after backend integration.
          Please use fictional information.
        </p>

      </div>

    </div>
  )
}
