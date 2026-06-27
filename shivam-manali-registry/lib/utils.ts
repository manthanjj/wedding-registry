import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const GiftCategory = {
  HOME: 'HOME',
  KITCHEN: 'KITCHEN',
  EXPERIENCES: 'EXPERIENCES',
  TRAVEL: 'TRAVEL',
  CASH_FUND: 'CASH_FUND',
  BOOKS_ART: 'BOOKS_ART',
  ELECTRONICS: 'ELECTRONICS',
  BEDROOM: 'BEDROOM',
  WELLNESS: 'WELLNESS',
  OTHER: 'OTHER',
} as const

export type GiftCategory = typeof GiftCategory[keyof typeof GiftCategory]
export const ALL_CATEGORIES = Object.values(GiftCategory)

export const GiftStatus = {
  AVAILABLE: 'AVAILABLE',
  RESERVED: 'RESERVED',
  GIFTED: 'GIFTED',
} as const

export type GiftStatus = typeof GiftStatus[keyof typeof GiftStatus]

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`
}

export function getStatusLabel(status: string): string {
  return { AVAILABLE: 'Available', RESERVED: 'Reserved', GIFTED: 'Gifted ✓' }[status] ?? status
}

export function getStatusColor(status: string): string {
  return {
    AVAILABLE: 'text-forest border-forest',
    RESERVED: 'text-gold border-gold',
    GIFTED: 'text-muted border-muted',
  }[status] ?? ''
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    HOME: 'Home', KITCHEN: 'Kitchen', EXPERIENCES: 'Experiences',
    TRAVEL: 'Travel', CASH_FUND: 'Cash Fund', BOOKS_ART: 'Books & Art',
    ELECTRONICS: 'Electronics', BEDROOM: 'Bedroom', WELLNESS: 'Wellness', OTHER: 'Other',
  }
  return labels[category] ?? category
}

export function getTimeLeft(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}
