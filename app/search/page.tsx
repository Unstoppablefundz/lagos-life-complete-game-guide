import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, SearchX } from 'lucide-react'
import { Highlight } from '@/components/highlight'
import { PageHeader } from '@/components/page-header'
import { SearchForm } from '@/components/search-form'
import { getSearchCounts, searchSite, searchTypes, type SearchType } from '@/lib/search'

export const metadata: Metadata = {
  title: 'Search Lagos Life Guides, Careers & Locations',
  description:
    'Search every Lagos Life guide, career, location, character, business, update and FAQ answer. Filter by type and see highlighted matches.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
}

type PageProps = {
  searchParams: Promise<{ q?: string; type?: string }>
}

const popularSearches = [
  'how to make money',
  'best career',
  'Quilox',
  'needs',
  'Game Naira',
  'properties',
  'LAPO',
  'traits',
]

const typeLabels: Record<SearchType | 'All', string> = {
  All: 'Everything',
  Guide: 'Guides',
  Location: 'Locations',
  Career: 'Careers',
  Character: 'Characters',
  Business: 'Businesses',
  Update: 'Updates',
  FAQ: 'FAQs',
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q, type } = await searchParams
  const query = (q ?? '').trim()
  const activeType = searchTypes.includes(type as SearchType | 'All') ? (type as SearchType | 'All') : 'All'
  const results = query ? searchSite(query, { type: activeType, limit: 60 }) : []
  const counts = query ? getSearchCounts(query) : new Map()
  const totalCount = counts.get('All') ?? 0

  const filterHref = (option: SearchType | 'All') =>
    option === 'All'
      ? `/search?q=${encodeURIComponent(query)}`
      : `/search?q=${encodeURIComponent(query)}&type=${option}`

  return (
    <>
      <PageHeader
        kicker="Site search"
        title={query ? `Search results for “${query}”` : 'Search the complete Lagos Life guide'}
        description="One search covers guides, careers, locations, characters, businesses, updates and FAQ answers — all from a real content index, not a decorative box."
        crumbs={[{ label: 'Search' }]}
      >
        <SearchForm initialQuery={query} />
      </PageHeader>

      <section className="wrap py-10 sm:py-14">
        {!query ? (
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="kicker text-primary">Try a search</p>
              <h2 className="mt-2 font-display text-2xl font-bold">Popular searches</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <li key={term}>
                    <Link
                      href={`/search?q=${encodeURIComponent(term)}`}
                      className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {term}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="kicker text-primary">What you can find</p>
              <ul className="mt-4 grid gap-2.5 text-sm text-foreground/85">
                {searchTypes
                  .filter((item) => item !== 'All')
                  .map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                      {typeLabels[item]}
                    </li>
                  ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Tip: press Ctrl K (or ⌘ K) anywhere on the site to open quick search with suggestions.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter search results by type">
              {searchTypes.map((option) => {
                const active = activeType === option
                const count = option === 'All' ? totalCount : (counts.get(option) ?? 0)
                return (
                  <Link
                    key={option}
                    href={filterHref(option)}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                    }`}
                  >
                    {typeLabels[option]} ({count})
                  </Link>
                )
              })}
            </div>

            <p role="status" className="mt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{results.length}</span> result
              {results.length === 1 ? '' : 's'}
              {activeType !== 'All' ? ` in ${typeLabels[activeType]}` : ''} for “{query}”
            </p>

            {results.length === 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
                <SearchX className="mx-auto size-9 text-muted-foreground" aria-hidden="true" />
                <p className="mt-4 font-display text-xl font-semibold">No results for “{query}”</p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {activeType !== 'All'
                    ? 'Nothing matched inside that type. Try “Everything”, a shorter phrase, or one of the popular searches below.'
                    : 'Try a shorter phrase, check the spelling, or search for a system like “needs”, “bonds” or “promotions”.'}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {activeType !== 'All' && (
                    <Link
                      href={filterHref('All')}
                      className="rounded-full border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      Search everything instead
                    </Link>
                  )}
                  {popularSearches.slice(0, 5).map((term) => (
                    <Link
                      key={term}
                      href={`/search?q=${encodeURIComponent(term)}`}
                      className="rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                    >
                      {term}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="mt-6 grid gap-4">
                {results.map((result) => (
                  <li key={`${result.type}-${result.href}`}>
                    <Link
                      href={result.href}
                      className="group grid gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 sm:grid-cols-[9rem_1fr] sm:p-5"
                    >
                      <div className="relative hidden aspect-[16/10] overflow-hidden rounded-lg bg-surface sm:block">
                        {result.image ? (
                          <Image
                            src={result.image}
                            alt=""
                            fill
                            sizes="144px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                            {result.type}
                          </span>
                          <span className="text-muted-foreground">{result.category}</span>
                        </div>
                        <h2 className="mt-2 text-pretty font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                          <Highlight text={result.title} query={query} />
                        </h2>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          <Highlight text={result.description} query={query} />
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          Open result
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  )
}
