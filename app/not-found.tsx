import Link from 'next/link'
import { ArrowRight, Compass, Search } from 'lucide-react'

const popular = [
  { label: 'Complete beginner’s guide', href: '/guides/getting-started' },
  { label: 'How to make money in Lagos Life', href: '/guides/how-to-make-money' },
  { label: 'All 35 careers', href: '/jobs-and-careers' },
  { label: 'Location directory', href: '/locations' },
  { label: 'Businesses & properties', href: '/businesses' },
  { label: 'Frequently asked questions', href: '/faq' },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="wrap relative flex flex-col items-center py-24 text-center sm:py-32">
        <span className="grid size-14 place-items-center rounded-2xl border border-border bg-card text-primary">
          <Compass className="size-6" aria-hidden="true" />
        </span>
        <p className="kicker mt-6 text-primary">Error 404 · Wrong turn in Lagos</p>
        <h1 className="mt-3 max-w-2xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
          This page is not on the map
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          The page you were looking for has moved, been renamed, or never existed. Try the search, or jump
          straight to one of the guides players open most.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/search"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Search className="size-4" aria-hidden="true" />
            Search the guide
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Back to homepage
          </Link>
        </div>

        <ul className="mt-12 grid w-full max-w-2xl gap-2 sm:grid-cols-2">
          {popular.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-left text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                {item.label}
                <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
