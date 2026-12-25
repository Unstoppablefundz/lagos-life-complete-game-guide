import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'

export type Crumb = {
  label: string
  href?: string
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const trail: Crumb[] = [{ label: 'Home', href: '/' }, ...items]

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1
            return (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    {index === 0 && <Home className="size-3.5" aria-hidden="true" />}
                    <span className={index === 0 ? 'sr-only sm:not-sr-only' : undefined}>{crumb.label}</span>
                  </Link>
                ) : (
                  <span aria-current={isLast ? 'page' : undefined} className="text-foreground/90">
                    {crumb.label}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
