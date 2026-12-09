
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type {
  CustomerProfile,
  SavedAddress,
  AddressInput,
} from '../types/account'

interface AccountState {
  profile: CustomerProfile
  addresses: SavedAddress[]

  updateProfile: (
    profile: CustomerProfile
  ) => void

  addAddress: (
    address: AddressInput
  ) => void

  updateAddress: (
    id: string,
    address: AddressInput
  ) => void

  removeAddress: (id: string) => void

  setDefaultAddress: (id: string) => void

  resetAccount: () => void
}

const initialProfile: CustomerProfile = {
  fullName: 'Demo Customer',
  email: '',
  phone: '',
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      profile: initialProfile,

      addresses: [],

      updateProfile: (profile) =>
        set({ profile }),

      addAddress: (address) =>
        set((state) => {
          const isDefault =
            state.addresses.length === 0 ||
            address.isDefault

          const newAddress: SavedAddress = {
            ...address,
            id: crypto.randomUUID(),
            isDefault,
          }

          const existingAddresses = isDefault
            ? state.addresses.map((item) => ({
                ...item,
                isDefault: false,
              }))
            : state.addresses

          return {
            addresses: [
              ...existingAddresses,
              newAddress,
            ],
          }
        }),

      updateAddress: (id, address) =>
        set((state) => {
          const existing = state.addresses.find(
            (item) => item.id === id
          )

          if (!existing) return state

          const isDefault =
            address.isDefault || existing.isDefault

          return {
            addresses: state.addresses.map(
              (item) => {
                if (item.id === id) {
                  return {
                    ...address,
                    id,
                    isDefault,
                  }
                }

                return isDefault
                  ? { ...item, isDefault: false }
                  : item
              }
            ),
          }
        }),

      removeAddress: (id) =>
        set((state) => {
          const remaining =
            state.addresses.filter(
              (item) => item.id !== id
            )

          const hasDefault = remaining.some(
            (item) => item.isDefault
          )

          return {
            addresses: hasDefault
              ? remaining
              : remaining.map((item, index) => ({
                  ...item,
                  isDefault: index === 0,
                })),
          }
        }),

      setDefaultAddress: (id) =>
        set((state) => {
          if (
            !state.addresses.some(
              (item) => item.id === id
            )
          ) {
            return state
          }

          return {
            addresses: state.addresses.map(
              (item) => ({
                ...item,
                isDefault: item.id === id,
              })
            ),
          }
        }),

      resetAccount: () =>
        set({
          profile: initialProfile,
          addresses: [],
        }),
    }),

    {
      name: 'attirex-account',

      partialize: (state) => ({
        profile: state.profile,
        addresses: state.addresses,
      }),
    }
  )
)
