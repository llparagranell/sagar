import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => {
          const exists = state.ids.includes(id)
          return { ids: exists ? state.ids.filter((x) => x !== id) : [id, ...state.ids] }
        }),
      remove: (id) => set((state) => ({ ids: state.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
      has: (id) => get().ids.includes(id),
      count: () => get().ids.length,
    }),
    { name: 'vasuraman_wishlist_v1' },
  ),
)

