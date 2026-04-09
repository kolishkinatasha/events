import { create } from 'zustand'
import type { FilterParams } from '@entities/event'

interface FilterStore extends FilterParams {
  setCategory: (c: FilterParams['category']) => void
  setDateFrom: (d: string | null) => void
  setDateTo: (d: string | null) => void
  setSearch: (s: string) => void
  reset: () => void
}

const defaults: FilterParams = {
  category: 'Все',
  dateFrom: null,
  dateTo: null,
  search: '',
}

export const useFilterStore = create<FilterStore>()((set) => ({
  ...defaults,
  setCategory: (category) => set({ category }),
  setDateFrom: (dateFrom) => set({ dateFrom }),
  setDateTo: (dateTo) => set({ dateTo }),
  setSearch: (search) => set({ search }),
  reset: () => set(defaults),
}))
