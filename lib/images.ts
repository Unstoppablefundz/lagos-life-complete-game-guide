import type { LocationCategory } from '@/content/types'

const categoryImages: Record<LocationCategory, string> = {
  Food: '/images/thumb-businesses.webp',
  Nightlife: '/images/hero-lagos.webp',
  Work: '/images/thumb-jobs.webp',
  Leisure: '/images/scene-lagos.webp',
  Shopping: '/images/thumb-businesses.webp',
  Learning: '/images/thumb-beginner.webp',
  Faith: '/images/scene-lagos.webp',
  'Health & civic': '/images/thumb-locations.webp',
  Transport: '/images/thumb-locations.webp',
}

export function locationImage(category: LocationCategory): string {
  return categoryImages[category]
}

export function locationImageAlt(name: string, category: LocationCategory): string {
  return `Illustrative artwork for ${name} (${category}) — not an in-game screenshot of Lagos Life.`
}

export const ILLUSTRATIVE_NOTE = 'Illustrative artwork, not an in-game screenshot.'
