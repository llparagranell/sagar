import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function clampQty(qty) {
  if (!Number.isFinite(qty)) return 1
  return Math.max(1, Math.min(99, Math.round(qty)))
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      itemsById: {},
      open: false,
      openCart: () => set({ open: true }),
      closeCart: () => set({ open: false }),
      toggleCart: () => set((s) => ({ open: !s.open })),
      add: (product, qty = 1) =>
        set((state) => {
          const current = state.itemsById[product.id]
          const nextQty = clampQty((current?.qty ?? 0) + qty)
          return {
            itemsById: {
              ...state.itemsById,
              [product.id]: { product, qty: nextQty },
            },
            open: true,
          }
        }),
      remove: (id) =>
        set((state) => {
          const next = { ...state.itemsById }
          delete next[id]
          return { itemsById: next }
        }),
      setQty: (id, qty) =>
        set((state) => {
          const current = state.itemsById[id]
          if (!current) return state
          return {
            itemsById: {
              ...state.itemsById,
              [id]: { ...current, qty: clampQty(qty) },
            },
          }
        }),
      clear: () => set({ itemsById: {} }),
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
