import { create } from 'zustand'
import api from '../lib/api.js'

export const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/categories')
      set({ categories: data })
    } catch (error) {
      console.error('Failed to load categories:', error)
    } finally {
      set({ loading: false })
    }
  },
}))
