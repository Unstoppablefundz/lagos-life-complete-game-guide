import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs'

export function PageHeader({
  kicker,
  title,
  description,
  crumbs,
  children,
}: {
  kicker: string
  title: string
  description: string
  crumbs: Crumb[]
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div className="wrap relative py-8 sm:py-12">
        <Breadcrumbs items={crumbs} />
        <p className="kicker mt-7 flex items-center gap-2 text-primary">
          <span className="h-px w-6 bg-primary" aria-hidden="true" />
          {kicker}
        </p>
        <h1 className="mt-3 max-w-4xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}
