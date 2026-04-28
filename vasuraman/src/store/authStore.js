import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function isValidEmail(email) {
  if (!email) return false
  return email.includes('@') && email.includes('.')
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      userEmail: null,
      usersByEmail: {},
      register: (name, email, password) => {
        const normalizedEmail = String(email || '').trim().toLowerCase()
        const nextPassword = String(password || '')
        const nextName = String(name || '').trim()

        if (!nextName) {
          return { ok: false, error: 'Please enter your name.' }
        }
        if (!isValidEmail(normalizedEmail)) {
          return { ok: false, error: 'Please enter a valid email address.' }
        }
        if (nextPassword.length < 6) {
          return { ok: false, error: 'Password must be at least 6 characters.' }
        }

        const existing = get().usersByEmail[normalizedEmail]
        if (existing) return { ok: false, error: 'This email is already registered.' }

        set((state) => ({
          userEmail: normalizedEmail,
          usersByEmail: {
            ...state.usersByEmail,
            [normalizedEmail]: { password: nextPassword, name: nextName },
          },
        }))

        return { ok: true }
      },
      login: (email, password) => {
        const normalizedEmail = String(email || '').trim().toLowerCase()
        const nextPassword = String(password || '')

        const user = get().usersByEmail[normalizedEmail]
        if (!user) return { ok: false, error: 'No account found for this email.' }
        if (user.password !== nextPassword) {
          return { ok: false, error: 'Incorrect password.' }
        }

        set({ userEmail: normalizedEmail })
        return { ok: true }
      },
      logout: () => set({ userEmail: null }),
      changePassword: (currentPassword, newPassword) => {
        const email = get().userEmail
        if (!email) return { ok: false, error: 'You are not logged in.' }

        const user = get().usersByEmail[email]
        if (!user) return { ok: false, error: 'Account not found.' }
        if (user.password !== String(currentPassword || '')) {
          return { ok: false, error: 'Current password is incorrect.' }
        }
        const next = String(newPassword || '')
        if (next.length < 6) {
          return { ok: false, error: 'New password must be at least 6 characters.' }
        }

        set((state) => ({
          usersByEmail: { ...state.usersByEmail, [email]: { ...user, password: next } },
        }))

        return { ok: true }
      },
    }),
    {
      name: 'vasuraman_auth_v1',
      partialize: (s) => ({ userEmail: s.userEmail, usersByEmail: s.usersByEmail }),
    },
  ),
)

