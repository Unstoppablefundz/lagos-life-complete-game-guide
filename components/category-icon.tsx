import {
  Briefcase,
  Building2,
  Coins,
  Compass,
  Lightbulb,
  MapPin,
  Newspaper,
  Users,
} from 'lucide-react'

const icons = {
  Compass,
  Users,
  Briefcase,
  Coins,
  MapPin,
  Building2,
  Lightbulb,
  Newspaper,
} as const

export type CategoryIconName = keyof typeof icons

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name as CategoryIconName] ?? Compass
  return <Icon className={className} aria-hidden="true" />
}
