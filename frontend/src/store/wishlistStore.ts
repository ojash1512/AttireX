
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistState {
  items: string[]
  toggleWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],

      toggleWishlist: (productId) =>
        set((state) => ({
          items: state.items.includes(productId)
            ? state.items.filter((id) => id !== productId)
            : [...state.items, productId],
        })),

      removeFromWishlist: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (id) => id !== productId
          ),
        })),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'attirex-wishlist',
    }
  )
)
