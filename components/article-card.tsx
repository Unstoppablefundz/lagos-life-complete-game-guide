import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import { getReadingMinutes } from '@/content'
import { categoriesBySlug } from '@/content/categories'
import type { Article } from '@/content/types'

export function ArticleCard({
  article,
  variant = 'default',
  headingLevel = 'h3',
  priority = false,
}: {
  article: Article
  variant?: 'default' | 'compact'
  headingLevel?: 'h2' | 'h3'
  priority?: boolean
}) {
  const category = categoriesBySlug[article.category]
  const minutes = getReadingMinutes(article)
  const Heading = headingLevel

  if (variant === 'compact') {
    return (
      <Link
        href={`/guides/${article.slug}`}
        className="group flex gap-4 rounded-xl border border-border bg-card p-3 card-lift"
      >
        <span className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-lg bg-surface sm:w-28">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            sizes="112px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col justify-center">
          <span className="kicker text-primary">{category.shortName}</span>
          <span className="mt-1.5 line-clamp-2 font-display text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {article.title}
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3" aria-hidden="true" />
            {minutes} min read
          </span>
        </span>
      </Link>
    )
  }

  return (
    <Link
      href={`/guides/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card card-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" aria-hidden="true" />
        <span className="absolute top-3 left-3 rounded-md border border-border/80 bg-background/85 px-2 py-1 text-[11px] font-semibold tracking-wide text-primary backdrop-blur">
          {category.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-pretty font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {article.title}
        </Heading>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {minutes} min read
          </span>
          <span className="flex items-center gap-1 font-semibold text-primary">
            Read more
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
