'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Search } from 'lucide-react'

export function SearchForm({
  initialQuery = '',
  autoFocus = false,
}: {
  initialQuery?: string
  autoFocus?: boolean
}) {
  const router = useRouter()
  const [value, setValue] = useState(initialQuery)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    router.push(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <form onSubmit={submit} role="search" className="w-full">
      <label htmlFor="site-search" className="sr-only">
        Search Lagos Life guides, careers, locations, characters, businesses, updates and FAQs
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-primary"
            aria-hidden="true"
          />
          <input
            id="site-search"
            type="search"
            value={value}
            autoFocus={autoFocus}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Search guides, careers, locations, traits, businesses…"
            className="h-12 w-full rounded-md border border-border bg-card pr-4 pl-12 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus-visible:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Search
        </button>
      </div>
    </form>
  )
}
