
export type DeliveryMethod = 'standard' | 'express'

export type PaymentMethod = 'cod' | 'online'

export interface ShippingAddress {
  email: string
  phone: string
  firstName: string
  lastName: string
  address: string
  landmark: string
  city: string
  state: string
  pinCode: string
  country: string
}

export interface OrderItem {
  productId: string
  name: string
  slug: string
  image: string
  color: string
  size: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  createdAt: string
  items: OrderItem[]
  shippingAddress: ShippingAddress
  deliveryMethod: DeliveryMethod
  paymentMethod: PaymentMethod
  paymentStatus: 'pending' | 'simulated'
  status: 'confirmed'
  subtotal: number
  discount: number
  shipping: number
  total: number
  couponCode: string | null
}

export type CheckoutErrors = Partial<
  Record<keyof ShippingAddress, string>
>
