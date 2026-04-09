export const EVENT_CATEGORIES = [
  'Концерт',
  'Выставка',
  'Спектакль',
  'Фестиваль',
  'Лекция',
  'Спорт',
  'Прочее',
] as const

export type EventCategory = (typeof EVENT_CATEGORIES)[number]

export interface Event {
  id: string
  title: string
  description: string
  date: string       // ISO "YYYY-MM-DD"
  time: string       // "HH:mm"
  location: string
  category: EventCategory
  imageUrl: string
  price?: number     // undefined = бесплатно
}

export type EventFormData = Omit<Event, 'id'>
