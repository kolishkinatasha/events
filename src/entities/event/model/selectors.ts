import type { Event, EventCategory } from './types'

export interface FilterParams {
  category: EventCategory | 'Все'
  dateFrom: string | null
  dateTo: string | null
  search: string
}

export function filterEvents(events: Event[], filters: FilterParams): Event[] {
  return events
    .filter((e) => filters.category === 'Все' || e.category === filters.category)
    .filter((e) => !filters.dateFrom || e.date >= filters.dateFrom)
    .filter((e) => !filters.dateTo || e.date <= filters.dateTo)
    .filter(
      (e) =>
        !filters.search ||
        e.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        e.location.toLowerCase().includes(filters.search.toLowerCase())
    )
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
}
