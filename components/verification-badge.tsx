import { BadgeCheck, CircleDashed, Clock3, Users } from 'lucide-react'
import { verificationLabels } from '@/content/categories'
import type { VerificationLevel } from '@/content/types'

const iconMap = {
  verified: BadgeCheck,
  community: Users,
  unverified: CircleDashed,
  upcoming: Clock3,
} as const

const styleMap = {
  verified: 'border-primary/40 bg-primary/10 text-primary',
  community: 'border-gold/40 bg-gold/10 text-gold',
  unverified: 'border-border bg-card text-muted-foreground',
  upcoming: 'border-border bg-card text-muted-foreground',
} as const

export function VerificationBadge({
  level = 'verified',
  className,
}: {
  level?: VerificationLevel
  className?: string
}) {
  const meta = verificationLabels[level]
  const Icon = iconMap[level]
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${styleMap[level]} ${className ?? ''}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {meta.label}
    </span>
  )
}
