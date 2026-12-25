import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Lagos Life – The Complete Game Guide, back to homepage"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span
        aria-hidden="true"
        className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-md bg-primary font-display text-lg font-bold tracking-tight text-primary-foreground transition-transform duration-300 group-hover:-rotate-3"
      >
        LL
        <span className="absolute -right-1 -bottom-1 size-3 rotate-45 bg-gold" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-bold tracking-tight text-foreground">
          LAGOS LIFE
        </span>
        {!compact && (
          <span className="kicker mt-1 text-[0.58rem] text-muted-foreground transition-colors group-hover:text-gold">
            The Complete Game Guide
          </span>
        )}
      </span>
    </Link>
  )
}
