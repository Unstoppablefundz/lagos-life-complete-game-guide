export type VerificationLevel = 'verified' | 'community' | 'unverified' | 'upcoming'

export type CategorySlug =
  | 'beginner'
  | 'characters'
  | 'jobs'
  | 'money'
  | 'locations'
  | 'businesses'
  | 'tips'
  | 'updates'

export type FAQItem = {
  question: string
  answer: string
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'steps'; items: { title: string; body: string }[] }
  | { type: 'tip'; title?: string; text: string }
  | { type: 'warning'; title?: string; text: string }
  | { type: 'note'; title?: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'quote'; text: string; cite?: string }

export type Article = {
  slug: string
  title: string
  seoTitle?: string
  description: string
  category: CategorySlug
  image: string
  imageAlt: string
  publishedAt: string
  updatedAt: string
  verifiedAt?: string
  author: string
  keywords: string[]
  featured?: boolean
  lede: string
  blocks: Block[]
  faqs?: FAQItem[]
  related?: string[]
  sources?: string[]
}

export type Job = {
  slug: string
  title: string
  city: 'Lagos' | 'Abuja' | 'Port Harcourt'
  citySlug: string
  workplace: string
  locationSlug?: string
  days: string[]
  payMin: number
  payMax: number
  skillsRequired?: string[]
  notes?: string
  relatedGuides?: string[]
}

export type CharacterKind = 'Trait' | 'Dream' | 'Background'

export type Character = {
  slug: string
  name: string
  kind: CharacterKind
  glyph: string
  summary: string
  description: string
  odds?: string
  effects: string[]
  advantages: string[]
  limitations: string[]
  tips: string[]
  relatedGuides: string[]
  related?: string[]
}

export type Business = {
  slug: string
  name: string
  kind: 'Invest business' | 'Trailer' | 'Company' | 'Rental' | 'Bus company' | 'Property fund' | 'Player store'
  price: string
  takings?: string
  costs?: string
  tagline: string
  overview: string
  access: string[]
  requirements: string[]
  howItWorks: string[]
  benefits: string[]
  risks: string[]
  tips: string[]
  table?: { headers: string[]; rows: string[][]; caption?: string }
  relatedGuides: string[]
}

export type UpdateCategory = 'New feature' | 'Gameplay' | 'City' | 'Events' | 'Handbook'

export type GameUpdate = {
  slug: string
  title: string
  category: UpdateCategory
  publishedAt: string
  updatedAt?: string
  image: string
  imageAlt: string
  summary: string
  blocks: Block[]
  source: { label: string; url: string }
  related?: string[]
}

export type LocationCategory =
  | 'Food'
  | 'Nightlife'
  | 'Work'
  | 'Leisure'
  | 'Shopping'
  | 'Learning'
  | 'Faith'
  | 'Health & civic'
  | 'Transport'

export type GameLocation = {
  slug: string
  name: string
  city: 'Lagos' | 'Abuja' | 'Port Harcourt'
  area: string
  category: LocationCategory
  hours: string
  thingsToDo?: number
  description: string
  activities: string[]
  services: string[]
  relatedJobs: string[]
  requirements: string[]
  tips: string[]
  relatedLocations: string[]
}

export type Source = {
  id: string
  label: string
  publisher: string
  url: string
  note: string
  accessedAt: string
}
