'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react'
import type { SearchResult } from '@/lib/search'

const quickLinks = [
  { label: 'Complete beginner’s guide', href: '/guides/getting-started' },
  { label: 'How to make money', href: '/guides/how-to-make-money' },
  { label: 'All 35 careers', href: '/jobs-and-careers' },
  { label: 'Location directory', href: '/locations' },
  { label: 'Businesses & properties', href: '/businesses' },
  { label: 'Frequently asked questions', href: '/faq' },
]

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [activeIndex, setActiveIndex] = useState(-1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      setQuery('')
      setResults([])
      setActiveIndex(-1)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setResults([])
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}&limit=7`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Search request failed')
        const data = (await response.json()) as { results: SearchResult[] }
        setResults(data.results ?? [])
        setActiveIndex(-1)
      } catch (error) {
        if ((error as Error).name !== 'AbortError') setResults([])
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 180)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [query])

  const close = useCallback(() => {
    onOpenChange(false)
  }, [onOpenChange])

  const goToFullSearch = useCallback(() => {
    const trimmed = query.trim()
    if (!trimmed) return
    close()
    router.push(`/search?q=${encodeURIComponent(trimmed)}`)
  }, [close, query, router])

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : -1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (results.length ? (index - 1 + results.length) % results.length : -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (activeIndex >= 0 && results[activeIndex]) {
        close()
        router.push(results[activeIndex].href)
      } else {
        goToFullSearch()
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search Lagos Life guides"
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === dialogRef.current) close()
      }}
      className="m-auto w-[min(94vw,44rem)] max-w-none rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-suggestions"
          aria-autocomplete="list"
          aria-activedescendant={activeIndex >= 0 ? `search-option-${activeIndex}` : undefined}
          aria-label="Search guides, jobs, locations, characters, businesses, updates and FAQs"
          placeholder="Search guides, careers, locations, traits…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          className="h-10 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          onClick={close}
          className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Close search"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-2">
        {query.trim().length < 2 ? (
          <div className="p-3">
            <p className="kicker text-muted-foreground">Popular starting points</p>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {link.label}
                    <ArrowRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : results.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-foreground">
              {loading ? 'Searching the guide…' : `No matches for “${query.trim()}”`}
            </p>
            {!loading && (
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Try a shorter phrase like “jobs”, “Quilox”, “traits” or “bonds”, or press Enter to open
                the full search page.
              </p>
            )}
          </div>
        ) : (
          <>
            <ul id="search-suggestions" role="listbox" aria-label="Search suggestions" className="grid gap-1">
              {results.map((result, index) => (
                <li
                  key={result.href}
                  id={`search-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <Link
                    href={result.href}
                    onClick={close}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors ${
                      index === activeIndex ? 'bg-accent' : 'hover:bg-accent/70'
                    }`}
                  >
                    <span className="kicker mt-0.5 w-20 shrink-0 text-primary">{result.type}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {result.title}
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                        {result.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={goToFullSearch}
              className="mt-1 flex w-full items-center justify-between gap-3 rounded-md border border-border/70 bg-background/60 px-3 py-2.5 text-sm text-foreground transition-colors hover:border-primary/60 hover:bg-accent"
            >
              <span className="flex items-center gap-2">
                <CornerDownLeft className="size-3.5 text-muted-foreground" aria-hidden="true" />
                See all results for “{query.trim()}”
              </span>
              <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
