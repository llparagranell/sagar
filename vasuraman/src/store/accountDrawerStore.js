import { create } from 'zustand'

export const useAccountDrawerStore = create((set) => ({
  open: false,
  openAccount: () => set({ open: true }),
  closeAccount: () => set({ open: false }),
  toggleAccount: () => set((s) => ({ open: !s.open })),
}))

