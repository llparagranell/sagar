import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api.js'
import { useCartStore } from './cartStore.js'
import { useWishlistStore } from './wishlistStore.js'

function isValidEmail(email) {
  if (!email) return false
  return email.includes('@') && email.includes('.')
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,

      register: async (name, email, password) => {
        set({ loading: true, error: null })
        try {
          const response = await api.post('/auth/register', {
            name,
            email,
            password,
          })

          const { token, ...user } = response.data
          set({ user, token, loading: false })
          localStorage.setItem('token', token)
          await useCartStore.getState().loadCart()
          await useWishlistStore.getState().loadWishlist()
          return { ok: true }
        } catch (error) {
          const message = error.response?.data?.message || 'Registration failed'
          set({ error: message, loading: false })
          return { ok: false, error: message }
        }
      },

      login: async (email, password) => {
        set({ loading: true, error: null })
        try {
          const response = await api.post('/auth/login', {
            email,
            password,
          })

          const { token, ...user } = response.data
          set({ user, token, loading: false })
          localStorage.setItem('token', token)
          await useCartStore.getState().loadCart()
          await useWishlistStore.getState().loadWishlist()
          return { ok: true }
        } catch (error) {
          const message = error.response?.data?.message || 'Login failed'
          set({ error: message, loading: false })
          return { ok: false, error: message }
        }
      },

      logout: () => {
        set({ user: null, token: null })
        localStorage.removeItem('token')
        useCartStore.getState().clear()
        useWishlistStore.getState().clear()
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token')
        if (!token) return

        try {
          const response = await api.get('/auth/me')
          set({ user: response.data, token })
          await useCartStore.getState().loadCart()
          await useWishlistStore.getState().loadWishlist()
        } catch (error) {
          set({ user: null, token: null })
          localStorage.removeItem('token')
          useCartStore.getState().clear()
        }
      },
    }),
    {
      name: 'vasuraman_auth_v2',
      partialize: (s) => ({ user: s.user, token: s.token }),
    },
  ),
)

