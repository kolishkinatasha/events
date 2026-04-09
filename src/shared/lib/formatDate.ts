import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'

export function formatEventDate(date: string): string {
  return format(parseISO(date), 'd MMMM yyyy', { locale: ru })
}

export function formatEventDateShort(date: string): string {
  return format(parseISO(date), 'd MMM yyyy', { locale: ru })
}
