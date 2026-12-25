'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays, RotateCcw } from 'lucide-react'
import type { GameUpdate, UpdateCategory } from '@/content/types'
import { formatShortDate } from '@/lib/format'

export function UpdatesExplorer({
  updates,
  categories,
}: {
  updates: GameUpdate[]
  categories: readonly UpdateCategory[]
}) {
  const [category, setCategory] = useState<UpdateCategory | 'All'>('All')

  const filtered = useMemo(
    () => (category === 'All' ? updates : updates.filter((update) => update.category === category)),
    [updates, category],
  )

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {(['All', ...categories] as (UpdateCategory | 'All')[]).map((option) => {
          const active = category === option
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(option)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {option === 'All' ? 'All updates' : option}
            </button>
          )
        })}
        {category !== 'All' && (
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-gold"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Show all
          </button>
        )}
      </div>

      <p role="status" className="mt-5 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
        {filtered.length === 1 ? 'update' : 'updates'}, newest first
      </p>

      <ul className="mt-5 grid gap-5">
        {filtered.map((update) => (
          <li key={update.slug}>
            <article className="group grid overflow-hidden rounded-xl border border-border bg-card card-lift md:grid-cols-[16rem_1fr]">
              <Link
                href={`/updates/${update.slug}`}
                className="relative block aspect-[16/9] overflow-hidden bg-surface md:aspect-auto md:min-h-52"
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={update.image}
                  alt={update.imageAlt}
                  fill
                  sizes="(min-width: 768px) 256px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>
              <div className="flex flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
                  <span className="rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                    {update.category}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    <time dateTime={update.publishedAt}>{formatShortDate(update.publishedAt)}</time>
                  </span>
                </div>
                <h2 className="mt-3 text-pretty font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                  <Link href={`/updates/${update.slug}`}>{update.title}</Link>
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                  {update.summary}
                </p>
                <Link
                  href={`/updates/${update.slug}`}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-gold"
                >
                  Read the update
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
