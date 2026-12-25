import type { CategorySlug } from './types'

export type Category = {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  href: string
  icon: string
  image: string
}

export const categories: Category[] = [
  {
    slug: 'beginner',
    name: "Beginner's Guides",
    shortName: 'Beginners',
    description: 'Create your account, build your Sim and learn the first-day loop that gets you moving.',
    href: '/getting-started',
    icon: 'Compass',
    image: '/images/thumb-beginner.webp',
  },
  {
    slug: 'characters',
    name: 'Characters & Personalities',
    shortName: 'Characters',
    description: 'Every trait, lifetime dream and birth-lottery background, with the exact numbers behind each one.',
    href: '/characters',
    icon: 'Users',
    image: '/images/thumb-characters.webp',
  },
  {
    slug: 'jobs',
    name: 'Jobs & Careers',
    shortName: 'Jobs',
    description: 'All 35 careers with workplaces, work days and pay ranges — plus how ranks, grades and promotions work.',
    href: '/jobs-and-careers',
    icon: 'Briefcase',
    image: '/images/thumb-jobs.webp',
  },
  {
    slug: 'money',
    name: 'Money-Making Strategies',
    shortName: 'Money',
    description: 'Game Naira explained: shift pay, daily hustles, savings, bonds, land and the habits that build net worth.',
    href: '/guides?category=money',
    icon: 'Coins',
    image: '/images/thumb-money.webp',
  },
  {
    slug: 'locations',
    name: 'Locations & City Map',
    shortName: 'Locations',
    description: 'A searchable directory of places in Lagos, Abuja and Port Harcourt, and how to get around the map.',
    href: '/locations',
    icon: 'MapPin',
    image: '/images/thumb-locations.webp',
  },
  {
    slug: 'businesses',
    name: 'Businesses & Properties',
    shortName: 'Businesses',
    description: 'Invest businesses, companies, rentals, trailers, buses, land plots and the Lagos Property Fund.',
    href: '/businesses',
    icon: 'Building2',
    image: '/images/thumb-businesses.webp',
  },
  {
    slug: 'tips',
    name: 'Tips & Tricks',
    shortName: 'Tips',
    description: 'Practical strategies from your first shift to your first million: needs, careers, cash and advanced play.',
    href: '/tips-and-tricks',
    icon: 'Lightbulb',
    image: '/images/thumb-tips.webp',
  },
  {
    slug: 'updates',
    name: 'Game Updates',
    shortName: 'Updates',
    description: 'What changed in Lagos Life, when it changed, and exactly how it affects your Sim.',
    href: '/updates',
    icon: 'Newspaper',
    image: '/images/thumb-updates.webp',
  },
]

export const categoriesBySlug = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<
  CategorySlug,
  Category
>

export function getCategory(slug: CategorySlug): Category {
  return categoriesBySlug[slug]
}

export const verificationLabels: Record<string, { label: string; description: string }> = {
  verified: {
    label: 'Verified',
    description: 'Checked directly against the official Lagos Life wiki, its handbook or the official game site.',
  },
  community: {
    label: 'Community-reported',
    description: 'Reported by players; not yet confirmed in official documentation.',
  },
  unverified: {
    label: 'Unverified',
    description: 'We have not been able to confirm this yet, and we say so on the page.',
  },
  upcoming: {
    label: 'Coming soon',
    description: 'Announced or teased by the developers, but not live in the game yet.',
  },
}
