
import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  X,
  Save,
} from 'lucide-react'

import { useAccountStore } from '../../store/accountStore'

import { indianStates } from '../../data/indianStates'

import type {
  AddressInput,
  SavedAddress,
} from '../../types/account'

import CheckoutInput from '../../components/checkout/CheckoutInput'

type AddressErrors = Partial<
  Record<keyof AddressInput, string>
>

const initialAddress: AddressInput = {
  label: 'Home',
  fullName: '',
  phone: '',
  address: '',
  landmark: '',
  city: '',
  state: '',
  pinCode: '',
  country: 'India',
  isDefault: false,
}

export default function AccountAddresses() {
  const addresses = useAccountStore(
    (state) => state.addresses
  )

  const profile = useAccountStore(
    (state) => state.profile
  )

  const addAddress = useAccountStore(
    (state) => state.addAddress
  )

  const updateAddress = useAccountStore(
    (state) => state.updateAddress
  )

  const removeAddress = useAccountStore(
    (state) => state.removeAddress
  )

  const setDefaultAddress = useAccountStore(
    (state) => state.setDefaultAddress
  )

  const [formOpen, setFormOpen] =
    useState(false)

  const [editingId, setEditingId] =
    useState<string | null>(null)

  const [deleteId, setDeleteId] =
    useState<string | null>(null)

  const [form, setForm] =
    useState<AddressInput>(initialAddress)

  const [errors, setErrors] =
    useState<AddressErrors>({})

  const [feedback, setFeedback] =
    useState('')

  function updateField<K extends keyof AddressInput>(
    field: K,
    value: AddressInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))
  }

  function openNewAddress() {
    setEditingId(null)

    setForm({
      ...initialAddress,
      fullName: profile.fullName,
      phone: profile.phone,
      isDefault: addresses.length === 0,
    })

    setErrors({})
    setFeedback('')
    setDeleteId(null)
    setFormOpen(true)
  }

  function openEditAddress(
    address: SavedAddress
  ) {
    setEditingId(address.id)

    setForm({
      label: address.label,
      fullName: address.fullName,
      phone: address.phone,
      address: address.address,
      landmark: address.landmark,
      city: address.city,
      state: address.state,
      pinCode: address.pinCode,
      country: address.country,
      isDefault: address.isDefault,
    })

    setErrors({})
    setFeedback('')
    setDeleteId(null)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingId(null)
    setErrors({})
    setForm(initialAddress)
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    const validationErrors: AddressErrors = {}

    if (!form.label.trim()) {
      validationErrors.label =
        'Enter an address label.'
    }

    if (form.fullName.trim().length < 2) {
      validationErrors.fullName =
        'Enter the recipient name.'
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      validationErrors.phone =
        'Enter a valid mobile number.'
    }

    if (form.address.trim().length < 5) {
      validationErrors.address =
        'Enter a complete street address.'
    }

    if (!form.city.trim()) {
      validationErrors.city =
        'Enter your city.'
    }

    if (!indianStates.includes(form.state)) {
      validationErrors.state =
        'Please select your state.'
    }

    if (!/^[1-9]\d{5}$/.test(form.pinCode.trim())) {
      validationErrors.pinCode =
        'Enter a valid 6-digit PIN code.'
    }

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      document.getElementById(
        Object.keys(validationErrors)[0]
      )?.focus()

      return
    }

    const addressData: AddressInput = {
      ...form,
      label: form.label.trim(),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      landmark: form.landmark.trim(),
      city: form.city.trim(),
      pinCode: form.pinCode.trim(),
      country: 'India',
    }

    if (editingId) {
      updateAddress(editingId, addressData)

      setFeedback(
        'Address updated successfully.'
      )
    } else {
      addAddress(addressData)

      setFeedback(
        'Address added successfully.'
      )
    }

    closeForm()
  }

  function handleDelete(id: string) {
    removeAddress(id)

    if (editingId === id) {
      closeForm()
    }

    setDeleteId(null)

    setFeedback(
      'Address removed successfully.'
    )
  }

  function handleSetDefault(id: string) {
    setDefaultAddress(id)

    if (editingId === id) {
      setForm((previous) => ({
        ...previous,
        isDefault: true,
      }))
    }

    setFeedback(
      'Default address updated successfully.'
    )
  }

  const sortedAddresses = [...addresses].sort(
    (a, b) =>
      Number(b.isDefault) -
      Number(a.isDefault)
  )

  const editingDefaultAddress =
    addresses.some(
      (address) =>
        address.id === editingId &&
        address.isDefault
    )

  return (
    <div>

      {/* Page Heading */}

      <div className="flex flex-wrap items-start justify-between gap-5">

        <div>

          <h2 className="font-display text-3xl sm:text-4xl">
            Saved Addresses
          </h2>

          <p className="mt-3 text-sm text-brand-muted">
            Manage your preferred delivery addresses.
          </p>

        </div>

        <button
          type="button"
          onClick={openNewAddress}
          className="inline-flex items-center gap-2 bg-brand-black px-5 py-4 text-[10px] font-semibold uppercase tracking-widest text-white"
        >

          <Plus size={18} />

          Add Address

        </button>

      </div>

      {/* Success Feedback */}

      {feedback && (
        <div
          role="status"
          className="mt-6 flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-xs text-green-700"
        >

          <CheckCircle2
            size={19}
            className="shrink-0"
          />

          <span className="flex-1">
            {feedback}
          </span>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setFeedback('')}
          >

            <X size={17} />

          </button>

        </div>
      )}

      {/* Address Form */}

      {formOpen && (
        <div className="mt-7 border border-neutral-200 bg-white p-5 sm:p-7">

          <div className="mb-7 flex items-center justify-between">

            <h3 className="font-display text-2xl">
              {editingId
                ? 'Edit Address'
                : 'Add New Address'}
            </h3>

            <button
              type="button"
              aria-label="Close address form"
              onClick={closeForm}
            >

              <X size={22} />

            </button>

          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
          >

            <div className="grid gap-5 sm:grid-cols-2">

              <CheckoutInput
                name="label"
                label="Address Label"
                value={form.label}
                placeholder="Home, Office, Other"
                error={errors.label}
                onChange={(value) =>
                  updateField('label', value)
                }
              />

              <CheckoutInput
                name="fullName"
                label="Recipient Name"
                value={form.fullName}
                autoComplete="name"
                error={errors.fullName}
                onChange={(value) =>
                  updateField('fullName', value)
                }
              />

              <CheckoutInput
                name="phone"
                label="Mobile Number"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.phone}
                error={errors.phone}
                onChange={(value) =>
                  updateField(
                    'phone',
                    value.replace(/\D/g, '').slice(0, 10)
                  )
                }
              />

              <CheckoutInput
                name="city"
                label="City"
                value={form.city}
                error={errors.city}
                onChange={(value) =>
                  updateField('city', value)
                }
              />

              <div className="sm:col-span-2">

                <CheckoutInput
                  name="address"
                  label="Street Address"
                  value={form.address}
                  error={errors.address}
                  autoComplete="address-line1"
                  onChange={(value) =>
                    updateField('address', value)
                  }
                />

              </div>

              <div className="sm:col-span-2">

                <CheckoutInput
                  name="landmark"
                  label="Landmark (Optional)"
                  value={form.landmark}
                  required={false}
                  onChange={(value) =>
                    updateField('landmark', value)
                  }
                />

              </div>

              <div>

                <label
                  htmlFor="state"
                  className="mb-2 block text-xs font-medium"
                >
                  State / Union Territory
                </label>

                <select
                  id="state"
                  value={form.state}
                  aria-invalid={Boolean(errors.state)}
                  aria-describedby={
                    errors.state
                      ? 'state-error'
                      : undefined
                  }
                  onChange={(event) =>
                    updateField(
                      'state',
                      event.target.value
                    )
                  }
                  className={`w-full border bg-white px-4 py-3.5 text-sm outline-none ${
                    errors.state
                      ? 'border-red-600'
                      : 'border-neutral-300'
                  }`}
                >

                  <option value="">
                    Select State
                  </option>

                  {indianStates.map((state) => (
                    <option
                      key={state}
                      value={state}
                    >
                      {state}
                    </option>
                  ))}

                </select>

                {errors.state && (
                  <p
                    id="state-error"
                    className="mt-2 text-xs text-red-700"
                  >
                    {errors.state}
                  </p>
                )}

              </div>

              <CheckoutInput
                name="pinCode"
                label="PIN Code"
                value={form.pinCode}
                inputMode="numeric"
                maxLength={6}
                error={errors.pinCode}
                onChange={(value) =>
                  updateField(
                    'pinCode',
                    value.replace(/\D/g, '').slice(0, 6)
                  )
                }
              />

            </div>

            <p className="mt-5 text-xs text-brand-muted">
              Country: India
            </p>

            <label className="mt-5 flex items-center gap-3">

              <input
                type="checkbox"
                checked={
                  form.isDefault ||
                  editingDefaultAddress ||
                  addresses.length === 0
                }
                disabled={
                  editingDefaultAddress ||
                  addresses.length === 0
                }
                onChange={(event) =>
                  updateField(
                    'isDefault',
                    event.target.checked
                  )
                }
                className="h-4 w-4 accent-black"
              />

              <span className="text-xs">
                Set as default delivery address
              </span>

            </label>

            <div className="mt-7 flex flex-wrap gap-3">

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white"
              >

                <Save size={17} />

                Save Address

              </button>

              <button
                type="button"
                onClick={closeForm}
                className="border border-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}

      {/* Empty State */}

      {addresses.length === 0 && !formOpen && (
        <div className="mt-8 border border-neutral-200 bg-white px-5 py-16 text-center">

          <MapPin
            size={55}
            strokeWidth={1.2}
            className="mx-auto text-brand-muted"
          />

          <h3 className="mt-5 font-display text-3xl">
            No Saved Addresses
          </h3>

          <p className="mt-4 text-sm text-brand-muted">
            Add your first demo delivery address.
          </p>

          <button
            type="button"
            onClick={openNewAddress}
            className="mt-7 bg-brand-black px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white"
          >
            Add New Address
          </button>

        </div>
      )}

      {/* Saved Address Cards */}

      <div className="mt-8 grid gap-5 xl:grid-cols-2">

        {sortedAddresses.map((address) => (
          <article
            key={address.id}
            className="flex flex-col border border-neutral-200 bg-white p-6"
          >

            <div className="flex items-center justify-between gap-3">

              <h3 className="flex items-center gap-2 text-sm font-semibold">

                <MapPin size={18} />

                {address.label}

              </h3>

              {address.isDefault && (
                <span className="bg-green-50 px-3 py-2 text-[10px] font-semibold text-green-700">
                  DEFAULT
                </span>
              )}

            </div>

            <div className="mt-5 flex-1 space-y-2 border-t border-neutral-200 pt-5 text-sm text-brand-muted">

              <p className="font-semibold text-brand-black">
                {address.fullName}
              </p>

              <p className="break-words">
                {address.address}
              </p>

              {address.landmark && (
                <p>{address.landmark}</p>
              )}

              <p>
                {address.city}, {address.state}
              </p>

              <p>
                {address.pinCode}, {address.country}
              </p>

              <p>{address.phone}</p>

            </div>

            {!address.isDefault && (
              <button
                type="button"
                onClick={() =>
                  handleSetDefault(address.id)
                }
                className="mt-5 self-start text-xs font-medium underline underline-offset-4"
              >
                Set as Default
              </button>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-5">

              <button
                type="button"
                onClick={() =>
                  openEditAddress(address)
                }
                className="inline-flex items-center gap-2 text-xs font-medium"
              >

                <Pencil size={16} />

                Edit

              </button>

              <button
                type="button"
                onClick={() =>
                  setDeleteId(address.id)
                }
                className="inline-flex items-center gap-2 text-xs font-medium text-red-700"
              >

                <Trash2 size={16} />

                Remove

              </button>

            </div>

            {deleteId === address.id && (
              <div className="mt-5 border border-red-200 bg-red-50 p-4">

                <p className="text-xs text-red-700">
                  Remove this saved address?
                </p>

                <div className="mt-4 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(address.id)
                    }
                    className="bg-red-700 px-4 py-2 text-xs text-white"
                  >
                    Remove
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setDeleteId(null)
                    }
                    className="border border-neutral-300 bg-white px-4 py-2 text-xs"
                  >
                    Cancel
                  </button>

                </div>

              </div>
            )}

          </article>
        ))}

      </div>

    </div>
  )
}
