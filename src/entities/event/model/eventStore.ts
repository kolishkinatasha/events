import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Event, EventFormData } from './types'

interface EventStore {
  events: Event[]
  addEvent: (data: EventFormData) => void
  updateEvent: (id: string, data: EventFormData) => void
  deleteEvent: (id: string) => void
  getById: (id: string) => Event | undefined
}

export const useEventStore = create<EventStore>()(
  persist(
    (set, get) => ({
      events: [],

      addEvent: (data) =>
        set((state) => ({
          events: [...state.events, { ...data, id: uuidv4() }],
        })),

      updateEvent: (id, data) =>
        set((state) => ({
          events: state.events.map((e) => (e.id === id ? { ...data, id } : e)),
        })),

      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((e) => e.id !== id),
        })),

      getById: (id) => get().events.find((e) => e.id === id),
    }),
    {
      name: 'events-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
