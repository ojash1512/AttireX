import { create } from 'zustand'
import type { Order } from '../types/order'

interface OrderState {
  orders: Order[]
  addOrder: (order: Order) => void
  setOrders: (orders: Order[]) => void
  clearOrders: () => void
}

// Personal order history lives on the server, never in localStorage.
export const useOrderStore = create<OrderState>(set => ({
  orders: [],
  addOrder: order => set(state => ({ orders: [order, ...state.orders.filter(o => o.id !== order.id)] })),
  setOrders: orders => set({ orders }),
  clearOrders: () => set({ orders: [] }),
}))
