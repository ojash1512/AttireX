
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { products } from '../data/products'

import type {
  CartItem,
  AddToCartInput,
  CartActionResult,
} from '../types/cart'

import {
  COUPONS,
  getCartSubtotal,
} from '../utils/cartCalculations'

interface CartState {
  items: CartItem[]
  couponCode: string | null

  addToCart: (
    input: AddToCartInput
  ) => CartActionResult

  removeFromCart: (itemId: string) => void

  updateQuantity: (
    itemId: string,
    quantity: number
  ) => CartActionResult

  clearCart: () => void

  applyCoupon: (
    code: string
  ) => CartActionResult

  removeCoupon: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,

      addToCart: (input) => {
        const product = products.find(
          (item) => item.id === input.productId
        )

        if (!product) {
          return {
            success: false,
            message: 'Product not found.',
          }
        }

        const validColor = product.colors.some(
          (color) => color.name === input.color
        )

        const validSize = product.sizes.includes(
          input.size
        )

        if (!validColor || !validSize) {
          return {
            success: false,
            message: 'Invalid product variant.',
          }
        }

        if (
          !Number.isInteger(input.quantity) ||
          input.quantity < 1
        ) {
          return {
            success: false,
            message: 'Invalid quantity.',
          }
        }

        const items = get().items

        const stock = product.variants.find(v => v.color === input.color && v.size === input.size)?.stock ?? 0
        const currentQuantity = items.filter(item => item.productId === product.id && item.color === input.color && item.size === input.size).reduce((n, item) => n + item.quantity, 0)

        if (
          currentQuantity + input.quantity >
          stock
        ) {
          return {
            success: false,
            message:
              'The requested quantity exceeds available stock.',
          }
        }

        const itemId = JSON.stringify([
          input.productId,
          input.color,
          input.size,
        ])

        const existingItem = items.find(
          (item) => item.id === itemId
        )

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    quantity:
                      item.quantity + input.quantity,
                  }
                : item
            ),
          })
        } else {
          set({
            items: [
              ...items,
              {
                id: itemId,
                ...input,
              },
            ],
          })
        }

        return {
          success: true,
          message: 'Product added to your bag.',
        }
      },

      removeFromCart: (itemId) => {
        set((state) => {
          const items = state.items.filter(
            (item) => item.id !== itemId
          )

          return {
            items,
            couponCode:
              items.length === 0
                ? null
                : state.couponCode,
          }
        })
      },

      updateQuantity: (itemId, quantity) => {
        const items = get().items

        const cartItem = items.find(
          (item) => item.id === itemId
        )

        if (!cartItem) {
          return {
            success: false,
            message: 'Cart item not found.',
          }
        }

        const product = products.find(
          (item) => item.id === cartItem.productId
        )

        if (!product) {
          return {
            success: false,
            message: 'Product unavailable.',
          }
        }

        if (
          !Number.isInteger(quantity) ||
          quantity < 1
        ) {
          return {
            success: false,
            message: 'Invalid quantity.',
          }
        }

        const stock = product.variants.find(v => v.color === cartItem.color && v.size === cartItem.size)?.stock ?? 0
        if (quantity > stock) {
          return {
            success: false,
            message:
              'Maximum available stock reached.',
          }
        }

        set({
          items: items.map((item) =>
            item.id === itemId
              ? { ...item, quantity }
              : item
          ),
        })

        return {
          success: true,
          message: 'Quantity updated.',
        }
      },

      clearCart: () => {
        set({
          items: [],
          couponCode: null,
        })
      },

      applyCoupon: (code) => {
        const normalizedCode = code
          .trim()
          .toUpperCase()

        const coupon = COUPONS.find(
          (item) => item.code === normalizedCode
        )

        if (!coupon) {
          return {
            success: false,
            message: 'Invalid coupon code.',
          }
        }

        const subtotal = getCartSubtotal(
          get().items
        )

        if (
          subtotal === 0 ||
          subtotal < coupon.minOrder
        ) {
          return {
            success: false,
            message: `Minimum order value of ₹${coupon.minOrder} is required.`,
          }
        }

        set({
          couponCode: normalizedCode,
        })

        return {
          success: true,
          message: 'Coupon applied successfully.',
        }
      },

      removeCoupon: () => {
        set({ couponCode: null })
      },
    }),

    {
      name: 'attirex-cart',

      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
    }
  )
)
