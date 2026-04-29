import { create } from 'zustand'
import api from '../lib/api.js'

function hasAuthToken() {
  return Boolean(localStorage.getItem('token'))
}

export const useAddressStore = create((set) => ({
  addresses: [],
  loading: false,

  fetchAddresses: async () => {
    if (!hasAuthToken()) return
    set({ loading: true })
    try {
      const response = await api.get('/addresses')
      set({ addresses: response.data })
    } catch (error) {
      console.error('Failed to load addresses:', error)
    } finally {
      set({ loading: false })
    }
  },

  addAddress: async (data) => {
    if (!hasAuthToken()) return null
    set({ loading: true })
    try {
      const response = await api.post('/addresses', data)
      set((state) => ({ addresses: [response.data, ...state.addresses] }))
      return { ok: true, data: response.data }
    } catch (error) {
      console.error('Failed to add address:', error)
      return { ok: false, error: error.response?.data?.message || 'Failed to add address' }
    } finally {
      set({ loading: false })
    }
  },

  deleteAddress: async (id) => {
    if (!hasAuthToken()) return
    try {
      await api.delete(`/addresses/${id}`)
      set((state) => ({ addresses: state.addresses.filter((a) => a.id !== id) }))
    } catch (error) {
      console.error('Failed to delete address:', error)
    }
  }
}))
