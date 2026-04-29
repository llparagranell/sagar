import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api.js'

function hasAuthToken() {
  return Boolean(localStorage.getItem('token'))
}

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      loadWishlist: async () => {
        if (!hasAuthToken()) return
        try {
          const response = await api.get('/wishlist')
          set({ ids: response.data })
        } catch (error) {
          console.error('Failed to load wishlist', error)
        }
      },
      toggle: async (id) => {
        const exists = get().ids.includes(id)
        if (!hasAuthToken()) {
          set((state) => ({
            ids: exists ? state.ids.filter((x) => x !== id) : [id, ...state.ids],
          }))
          return
        }

        try {
          if (exists) {
            const response = await api.delete(`/wishlist/${id}`)
            set({ ids: response.data })
          } else {
            const response = await api.post('/wishlist', { productId: id })
            set({ ids: response.data })
          }
        } catch (error) {
          console.error('Failed to toggle wishlist', error)
        }
      },
      add: async (id) => {
        if (!hasAuthToken()) {
          set((state) => ({ ids: [id, ...state.ids.filter((x) => x !== id)] }))
          return
        }
        try {
          const response = await api.post('/wishlist', { productId: id })
          set({ ids: response.data })
        } catch (error) {
          console.error('Failed to add wishlist item', error)
        }
      },
      remove: async (id) => {
        if (!hasAuthToken()) {
          set((state) => ({ ids: state.ids.filter((x) => x !== id) }))
          return
        }
        try {
          const response = await api.delete(`/wishlist/${id}`)
          set({ ids: response.data })
        } catch (error) {
          console.error('Failed to remove wishlist item', error)
        }
      },
      clear: async () => {
        if (!hasAuthToken()) {
          set({ ids: [] })
          return
        }
        try {
          await api.delete('/wishlist')
          set({ ids: [] })
        } catch (error) {
          console.error('Failed to clear wishlist', error)
        }
      },
      has: (id) => get().ids.includes(id),
      count: () => get().ids.length,
    }),
    { name: 'vasuraman_wishlist_v1' },
  ),
)

