import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CategoryIcon } from '@/components/category-icon'
import type { Category } from '@/content/categories'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={category.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-6 card-lift"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-10 size-40 rounded-full bg-primary/0 blur-2xl transition-colors duration-300 group-hover:bg-primary/15"
      />
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-lg border border-border bg-background text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <CategoryIcon name={category.icon} className="size-5" />
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{category.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
    </Link>
  )
}
