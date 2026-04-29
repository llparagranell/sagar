import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api.js'

function clampQty(qty) {
  if (!Number.isFinite(qty)) return 1
  return Math.max(1, Math.min(99, Math.round(qty)))
}

function buildCart(items) {
  return items.reduce((acc, item) => {
    const product = item.product
    acc[product.id] = { product, qty: item.qty }
    return acc
  }, {})
}

function hasAuthToken() {
  return Boolean(localStorage.getItem('token'))
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      itemsById: {},
      open: false,
      openCart: () => set({ open: true }),
      closeCart: () => set({ open: false }),
      toggleCart: () => set((s) => ({ open: !s.open })),
      setCart: (items) => set({ itemsById: buildCart(items) }),
      loadCart: async () => {
        if (!hasAuthToken()) return
        try {
          const response = await api.get('/cart')
          set({ itemsById: buildCart(response.data) })
        } catch (error) {
          console.error('Failed to load cart', error)
        }
      },
      add: async (product, qty = 1) => {
        const current = get().itemsById[product.id]
        const nextQty = clampQty((current?.qty ?? 0) + qty)

        set((state) => ({
          itemsById: {
            ...state.itemsById,
            [product.id]: { product, qty: nextQty },
          },
          open: true,
        }))

        if (!hasAuthToken()) return

        try {
          await api.post('/cart', {
            productId: product.id,
            quantity: nextQty,
          })
          const response = await api.get('/cart')
          set({ itemsById: buildCart(response.data) })
        } catch (error) {
          console.error('Failed to sync cart add', error)
        }
      },
      remove: async (id) => {
        set((state) => {
          const next = { ...state.itemsById }
          delete next[id]
          return { itemsById: next }
        })

        if (!hasAuthToken()) return

        try {
          const response = await api.delete(`/cart/${id}`)
          set({ itemsById: buildCart(response.data) })
        } catch (error) {
          console.error('Failed to sync cart remove', error)
        }
      },
      setQty: async (id, qty) => {
        const normalizedQty = clampQty(qty)
        const current = get().itemsById[id]
        if (!current) return

        if (normalizedQty <= 0) {
          await get().remove(id)
          return
        }

        set((state) => ({
          itemsById: {
            ...state.itemsById,
            [id]: { ...current, qty: normalizedQty },
          },
        }))

        if (!hasAuthToken()) return

        try {
          const response = await api.post('/cart', {
            productId: id,
            quantity: normalizedQty,
          })
          set({ itemsById: buildCart(response.data) })
        } catch (error) {
          console.error('Failed to sync cart qty', error)
        }
      },
      clear: async () => {
        set({ itemsById: {} })
        if (!hasAuthToken()) return

        try {
          await api.delete('/cart')
        } catch (error) {
          console.error('Failed to clear cart', error)
        }
      },
      checkout: async () => {
        if (!hasAuthToken()) {
          return { ok: false, error: 'Please log in to checkout' }
        }

        try {
          await api.post('/orders')
          set({ itemsById: {} })
          return { ok: true }
        } catch (error) {
          const message = error.response?.data?.message || 'Checkout failed'
          return { ok: false, error: message }
        }
      },
      getCount: () =>
        Object.values(get().itemsById).reduce((sum, line) => sum + line.qty, 0),
      getSubtotal: () =>
        Object.values(get().itemsById).reduce(
          (sum, line) => sum + line.qty * line.product.price,
          0,
        ),
    }),
    {
      name: 'vasuraman_cart_v1',
      partialize: (s) => ({ itemsById: s.itemsById }),
    },
  ),
)
