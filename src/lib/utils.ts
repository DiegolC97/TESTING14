import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  })
}

export function formatDateLong(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function calculateDuration(
  startDate: string | Date,
  endDate?: string | Date | null
): string {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate
  const end = endDate
    ? typeof endDate === 'string'
      ? new Date(endDate)
      : endDate
    : new Date()

  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffMonths / 12)

  if (diffYears > 0) {
    const remainingMonths = diffMonths % 12
    return remainingMonths > 0
      ? `${diffYears}y ${remainingMonths}m`
      : `${diffYears}y`
  } else if (diffMonths > 0) {
    return `${diffMonths}m`
  } else {
    return `${diffDays}d`
  }
}
