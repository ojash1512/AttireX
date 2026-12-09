
export interface CustomerProfile {
  fullName: string
  email: string
  phone: string
}

export interface SavedAddress {
  id: string
  label: string
  fullName: string
  phone: string
  address: string
  landmark: string
  city: string
  state: string
  pinCode: string
  country: string
  isDefault: boolean
}

export type AddressInput = Omit<
  SavedAddress,
  'id'
>

export type OrderSortOption =
  | 'newest'
  | 'oldest'
  | 'price-high'
  | 'price-low'
