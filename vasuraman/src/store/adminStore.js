import { create } from 'zustand'
import api from '../lib/api.js'
import { useCategoryStore } from './categoryStore.js'

export const useAdminStore = create((set, get) => ({
  categories: [],
  products: [],
  orders: [],
  loading: false,

  fetchCategories: async () => {
    return useCategoryStore.getState().fetchCategories()
  },

  addCategory: async (categoryData) => {
    set({ loading: true })
    try {
      await api.post('/categories', categoryData)
      await useCategoryStore.getState().fetchCategories()
      return { ok: true }
    } catch (error) {
      return { ok: false, error: error.response?.data?.message || 'Error adding category' }
    } finally {
      set({ loading: false })
    }
  },

  deleteCategory: async (id) => {
    try {
      await api.delete(`/categories/${id}`)
      await useCategoryStore.getState().fetchCategories()
    } catch (error) {
      console.error('Failed to delete category:', error)
    }
  },

  fetchProducts: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/products')
      set({ products: data })
    } catch (error) {
      console.error('Failed to load products:', error)
    } finally {
      set({ loading: false })
    }
  },

  addProduct: async (productData) => {
    set({ loading: true })
    try {
      const { data } = await api.post('/products', productData)
      set((state) => ({ products: [data, ...state.products] }))
      return { ok: true }
    } catch (error) {
      return { ok: false, error: error.response?.data?.message || 'Error adding product' }
    } finally {
      set({ loading: false })
    }
  },

  deleteProduct: async (id) => {
    try {
      await api.delete(`/products/${id}`)
      set((state) => ({ products: state.products.filter((p) => p.id !== id) }))
    } catch (error) {
      console.error('Failed to delete product:', error)
    }
  },

  fetchAllOrders: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/orders/all')
      set({ orders: data })
    } catch (error) {
      console.error('Failed to load all orders:', error)
    } finally {
      set({ loading: false })
    }
  }
}))
