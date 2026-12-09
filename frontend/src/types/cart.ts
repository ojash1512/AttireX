
export interface CartItem {
  id: string
  productId: string
  color: string
  size: string
  quantity: number
}

export interface AddToCartInput {
  productId: string
  color: string
  size: string
  quantity: number
}

export interface CartActionResult {
  success: boolean
  message: string
}

export interface Coupon {
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrder: number
}
