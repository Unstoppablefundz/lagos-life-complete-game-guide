'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock, MapPin, RotateCcw, Search } from 'lucide-react'
import type { GameLocation, LocationCategory } from '@/content/types'
import { locationImage, locationImageAlt } from '@/lib/images'

const cities = ['All cities', 'Lagos', 'Abuja', 'Port Harcourt'] as const

export function LocationsDirectory({
  locations,
  categories,
}: {
  locations: GameLocation[]
  categories: LocationCategory[]
}) {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState<(typeof cities)[number]>('All cities')
  const [category, setCategory] = useState<LocationCategory | 'All'>('All')

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    return locations.filter((location) => {
      if (city !== 'All cities' && location.city !== city) return false
      if (category !== 'All' && location.category !== category) return false
      if (tokens.length === 0) return true
      const haystack = [
        location.name,
        location.city,
        location.area,
        location.category,
        location.description,
        location.activities.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })
  }, [locations, query, city, category])

  const hasFilters = query.trim() !== '' || city !== 'All cities' || category !== 'All'

  function reset() {
    setQuery('')
    setCity('All cities')
    setCategory('All')
  }

  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <label htmlFor="location-search" className="kicker mb-2 block text-muted-foreground">
              Search places
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="location-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Quilox, market, hospital, Ikeja…"
                className="h-10 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus-visible:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="location-city" className="kicker mb-2 block text-muted-foreground">
              City
            </label>
            <select
              id="location-city"
              value={city}
              onChange={(event) => setCity(event.target.value as (typeof cities)[number])}
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus-visible:outline-none"
            >
              {cities.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <p className="kicker mb-2 text-muted-foreground">Category</p>
          <div className="flex flex-wrap gap-2">
            {(['All', ...categories] as (LocationCategory | 'All')[]).map((option) => {
              const active = category === option
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(option)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {option === 'All' ? 'All categories' : option}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
          <p role="status" className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {locations.length}{' '}
            featured places
            {city !== 'All cities' ? ` in ${city}` : ''}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-gold"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
          <MapPin className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-4 font-display text-xl font-semibold">No places match that search</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Try a city name, a district like “Yaba” or “Victoria Island”, or a category like Food or Nightlife.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Show all places
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((location) => (
            <li key={location.slug}>
              <Link
                href={`/locations/${location.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card card-lift"
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-surface">
                  <Image
                    src={locationImage(location.category)}
                    alt={locationImageAlt(location.name, location.category)}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" aria-hidden="true" />
                  <span className="absolute top-3 left-3 rounded-md border border-border/80 bg-background/85 px-2 py-1 text-[11px] font-semibold tracking-wide text-primary backdrop-blur">
                    {location.category}
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {location.name}
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {location.area}, {location.city}
                  </span>
                  <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {location.description}
                  </span>
                  <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {location.hours}
                    </span>
                    {location.thingsToDo ? <span>{location.thingsToDo} things to do</span> : null}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
