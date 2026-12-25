'use client'

import { useEffect, useState } from 'react'
import { List } from 'lucide-react'
import type { TocItem } from '@/lib/toc'

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '')

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0 },
    )

    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [items])

  return activeId
}

export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null

  return (
    <details className="mb-8 rounded-lg border border-border bg-card lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <List className="size-4 text-primary" aria-hidden="true" />
          Table of contents
        </span>
        <span className="text-xs font-normal text-muted-foreground">{items.length} sections</span>
      </summary>
      <nav aria-label="Table of contents" className="border-t border-border px-4 py-3">
        <ol className="space-y-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="block rounded px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  )
}

export function DesktopTableOfContents({ items }: { items: TocItem[] }) {
  const activeId = useActiveHeading(items)
  if (items.length === 0) return null

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-28 max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-xl border border-border bg-card p-5"
    >
      <p className="kicker flex items-center gap-2 text-primary">
        <List className="size-3.5" aria-hidden="true" />
        On this page
      </p>
      <ol className="mt-4 space-y-1 border-l border-border">
        {items.map((item) => {
          const active = item.id === activeId
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-3 text-[13px] leading-snug transition-colors ${
                  active
                    ? 'border-primary font-medium text-foreground'
                    : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
                }`}
              >
                {item.text}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
