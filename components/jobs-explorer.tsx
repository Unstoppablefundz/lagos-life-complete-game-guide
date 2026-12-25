'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Briefcase, MapPin, RotateCcw, Search } from 'lucide-react'
import type { Job } from '@/content/types'
import { formatNaira } from '@/content/jobs'

const cities = ['All cities', 'Lagos', 'Abuja', 'Port Harcourt'] as const

type SortKey = 'top' | 'entry' | 'az'

export function JobsExplorer({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState<(typeof cities)[number]>('All cities')
  const [requirement, setRequirement] = useState<'all' | 'none' | 'skill'>('all')
  const [sort, setSort] = useState<SortKey>('top')

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    const rows = jobs.filter((job) => {
      if (city !== 'All cities' && job.city !== city) return false
      const hasSkill = Boolean(job.skillsRequired && job.skillsRequired.length > 0)
      if (requirement === 'none' && hasSkill) return false
      if (requirement === 'skill' && !hasSkill) return false
      if (tokens.length === 0) return true
      const haystack = [
        job.title,
        job.city,
        job.workplace,
        job.days.join(' '),
        job.skillsRequired?.join(' ') ?? '',
        job.notes ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })

    return rows.sort((a, b) => {
      if (sort === 'top') return b.payMax - a.payMax
      if (sort === 'entry') return b.payMin - a.payMin
      return a.title.localeCompare(b.title)
    })
  }, [jobs, query, city, requirement, sort])

  const hasFilters = query.trim() !== '' || city !== 'All cities' || requirement !== 'all' || sort !== 'top'

  function reset() {
    setQuery('')
    setCity('All cities')
    setRequirement('all')
    setSort('top')
  }

  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <label htmlFor="job-search" className="kicker mb-2 block text-muted-foreground">
              Search careers
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="job-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tech, Quilox, Fitness 3…"
                className="h-10 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus-visible:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="job-city" className="kicker mb-2 block text-muted-foreground">
              City
            </label>
            <select
              id="job-city"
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

          <div>
            <label htmlFor="job-requirement" className="kicker mb-2 block text-muted-foreground">
              Hiring requirement
            </label>
            <select
              id="job-requirement"
              value={requirement}
              onChange={(event) => setRequirement(event.target.value as 'all' | 'none' | 'skill')}
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus-visible:outline-none"
            >
              <option value="all">Any requirement</option>
              <option value="none">No skill required</option>
              <option value="skill">Needs a skill</option>
            </select>
          </div>

          <div>
            <label htmlFor="job-sort" className="kicker mb-2 block text-muted-foreground">
              Sort by
            </label>
            <select
              id="job-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus-visible:outline-none"
            >
              <option value="top">Top pay (high to low)</option>
              <option value="entry">Entry pay (high to low)</option>
              <option value="az">Name (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
          <p role="status" className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {jobs.length} careers
            {city !== 'All cities' ? ` in ${city}` : ' across Lagos, Abuja and Port Harcourt'}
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
          <Briefcase className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-4 font-display text-xl font-semibold">No careers match those filters</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Try a broader search — for example “Lagos”, “Tech” or “No skill required” — or reset the filters.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Show all careers
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-border md:block">
            <table className="w-full min-w-[62rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Lagos Life careers with requirements, workplace, working schedule, salary and guide
              </caption>
              <thead className="bg-surface">
                <tr>
                  {['Career', 'Requirements', 'Workplace', 'Working schedule', 'Salary', 'Guide'].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="border-b border-border px-4 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((job) => {
                  const hasSkill = Boolean(job.skillsRequired?.length)
                  return (
                    <tr key={job.slug} className="even:bg-background/40">
                      <th scope="row" className="border-b border-border/60 px-4 py-3 align-top font-medium">
                        <Link
                          href={`/jobs-and-careers/${job.slug}`}
                          className="text-foreground transition-colors hover:text-primary"
                        >
                          {job.title}
                        </Link>
                        <span className="kicker mt-1 block text-[10px] text-muted-foreground">{job.city}</span>
                      </th>
                      <td className="border-b border-border/60 px-4 py-3 align-top">
                        {hasSkill ? (
                          <span className="text-gold">{job.skillsRequired!.join(' or ')}</span>
                        ) : (
                          <span className="text-muted-foreground">None</span>
                        )}
                      </td>
                      <td className="border-b border-border/60 px-4 py-3 align-top text-foreground/80">
                        {job.locationSlug ? (
                          <Link
                            href={`/locations/${job.locationSlug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {job.workplace}
                          </Link>
                        ) : (
                          job.workplace
                        )}
                      </td>
                      <td className="border-b border-border/60 px-4 py-3 align-top text-foreground/80">
                        {job.days.join(', ')}
                      </td>
                      <td className="border-b border-border/60 px-4 py-3 align-top font-medium text-foreground">
                        {formatNaira(job.payMin)} – {formatNaira(job.payMax)}
                      </td>
                      <td className="border-b border-border/60 px-4 py-3 align-top">
                        <Link
                          href={`/jobs-and-careers/${job.slug}`}
                          className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-gold"
                        >
                          View
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 grid gap-3 md:hidden">
            {filtered.map((job) => (
              <li key={job.slug}>
                <Link
                  href={`/jobs-and-careers/${job.slug}`}
                  className="block rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">{job.title}</h3>
                    <span className="kicker shrink-0 text-muted-foreground">{job.city}</span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {job.workplace}
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="kicker text-[10px] text-muted-foreground">Pay per shift</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {formatNaira(job.payMin)} – {formatNaira(job.payMax)}
                      </dd>
                    </div>
                    <div>
                      <dt className="kicker text-[10px] text-muted-foreground">Requirement</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {job.skillsRequired?.join(' or ') ?? 'None'}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="kicker text-[10px] text-muted-foreground">Work days</dt>
                      <dd className="mt-0.5 text-foreground/80">{job.days.join(', ')}</dd>
                    </div>
                  </dl>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
