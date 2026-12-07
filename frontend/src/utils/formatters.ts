
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function calculateDiscount(
  price: number,
  originalPrice?: number
): number {
  if (!originalPrice || originalPrice <= price) {
    return 0
  }

  return Math.round(
    ((originalPrice - price) / originalPrice) * 100
  )
}
