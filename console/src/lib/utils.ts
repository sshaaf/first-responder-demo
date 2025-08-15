import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m`
  }
  return `${(meters / 1000).toFixed(1)}km`
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'CRITICAL':
      return 'text-emergency-red'
    case 'HIGH':
      return 'text-orange-600'
    case 'MEDIUM':
      return 'text-emergency-yellow'
    case 'LOW':
      return 'text-emergency-green'
    default:
      return 'text-gray-600'
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'REPORTED':
      return 'text-emergency-red'
    case 'ASSIGNED':
      return 'text-emergency-yellow'
    case 'IN_PROGRESS':
      return 'text-emergency-blue'
    case 'RESOLVED':
      return 'text-emergency-green'
    default:
      return 'text-gray-600'
  }
}
