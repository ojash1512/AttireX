
import type { CartItem, Coupon } from '../types/cart'
import { products } from '../data/products'

export const SHIPPING_CHARGE = 99
export const FREE_SHIPPING_THRESHOLD = 1499

export const COUPONS: Coupon[] = [
  {
    code: 'ATTIREX10',
    type: 'percentage',
    value: 10,
    minOrder: 0,
  },
  {
    code: 'WELCOME15',
    type: 'percentage',
    value: 15,
    minOrder: 1999,
  },
  {
    code: 'SAVE200',
    type: 'fixed',
    value: 200,
    minOrder: 2499,
  },
]

export function getCartSubtotal(
  items: CartItem[]
): number {
  return items.reduce((total, item) => {
    const product = products.find(
      (product) => product.id === item.productId
    )

    return total + (product?.price ?? 0) * item.quantity
  }, 0)
}

export function getCartItemCount(
  items: CartItem[]
): number {
  return items.reduce(
    (total, item) => total + item.quantity,
    0
  )
}

export function getProductQuantity(
  items: CartItem[],
  productId: string
): number {
  return items
    .filter((item) => item.productId === productId)
    .reduce(
      (total, item) => total + item.quantity,
      0
    )
}

export function calculateCartTotals(
  items: CartItem[],
  couponCode: string | null
) {
  const subtotal = getCartSubtotal(items)

  const coupon = COUPONS.find(
    (item) => item.code === couponCode
  )

  const isCouponValid =
    subtotal > 0 &&
    coupon !== undefined &&
    subtotal >= coupon.minOrder

  let discount = 0

  if (coupon && isCouponValid) {
    discount =
      coupon.type === 'percentage'
        ? Math.round(
            (subtotal * coupon.value) / 100
          )
        : coupon.value
  }

  discount = Math.min(discount, subtotal)

  const shipping =
    subtotal === 0 ||
    subtotal > FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_CHARGE

  const total = subtotal - discount + shipping

  return {
    subtotal,
    discount,
    shipping,
    total,
    isCouponValid,
    itemCount: getCartItemCount(items),
  }
}
