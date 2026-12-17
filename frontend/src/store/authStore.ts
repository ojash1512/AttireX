import { create } from 'zustand'
import { api, ApiError } from '../services/api'
import { useOrderStore } from './orderStore'
import { useCartStore } from './cartStore'
import { useWishlistStore } from './wishlistStore'
import type { Order } from '../types/order'

interface User {
  id: string
  fullName: string
  email: string
  phone: string | null
}
interface AuthState {
  user: User | null
  loading: boolean
  restore: () => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  register: (fullName: string, email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

function resetOrders() {
  useOrderStore.getState().clearOrders()
}
async function loadOrders() {
  const orders = await api<Order[]>('/orders', {}, true)
  useOrderStore.getState().setOrders(orders)
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  async restore() {
    try {
      const { user } = await api<{ user: User }>('/auth/me', {}, true)
      resetOrders()
      await loadOrders()
      set({ user })
    } catch (error) {
      useOrderStore.getState().clearOrders()
      set({ user: null })
      if (!(error instanceof ApiError && error.status === 401)) throw error
    } finally {
      set({ loading: false })
    }
  },
  async signIn(email, password) {
    const { user } = await api<{ user: User }>('/auth/login', {
      method: 'POST', body: JSON.stringify({ email, password }),
    })
    resetOrders()
    await loadOrders()
    set({ user, loading: false })
  },
  async register(fullName, email, password) {
    const { user } = await api<{ user: User }>('/auth/register', {
      method: 'POST', body: JSON.stringify({ fullName, email, password }),
    })
    resetOrders()
    set({ user, loading: false })
  },
  async signOut() {
    await api('/auth/logout', { method: 'POST' })
    useOrderStore.getState().clearOrders()
    useCartStore.getState().clearCart()
    useWishlistStore.getState().clearWishlist()
    set({ user: null, loading: false })
  },
}))
