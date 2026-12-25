import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeading({
  kicker,
  title,
  description,
  href,
  linkLabel,
  align = 'left',
}: {
  kicker?: string
  title: string
  description?: string
  href?: string
  linkLabel?: string
  align?: 'left' | 'center'
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === 'center'
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
        {kicker && (
          <p className="kicker flex items-center gap-2 text-primary">
            <span className="h-px w-6 bg-primary" aria-hidden="true" />
            {kicker}
          </p>
        )}
        <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-gold"
        >
          {linkLabel}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
