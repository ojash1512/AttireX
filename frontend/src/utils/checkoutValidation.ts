
import type {
  ShippingAddress,
  CheckoutErrors,
} from '../types/order'

import { indianStates } from '../data/indianStates'

export function validateCheckout(
  address: ShippingAddress
): CheckoutErrors {
  const errors: CheckoutErrors = {}

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      address.email.trim()
    )
  ) {
    errors.email = 'Enter a valid email address.'
  }

  if (!/^[6-9]\d{9}$/.test(address.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number.'
  }

  if (!address.firstName.trim()) {
    errors.firstName = 'First name is required.'
  }

  if (!address.lastName.trim()) {
    errors.lastName = 'Last name is required.'
  }

  if (address.address.trim().length < 5) {
    errors.address = 'Enter your complete street address.'
  }

  if (!address.city.trim()) {
    errors.city = 'City is required.'
  }

  if (!indianStates.includes(address.state)) {
    errors.state = 'Please select your state.'
  }

  if (!/^[1-9]\d{5}$/.test(address.pinCode.trim())) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.'
  }

  if (address.country !== 'India') {
    errors.country = 'Delivery is currently limited to India.'
  }

  return errors
}
