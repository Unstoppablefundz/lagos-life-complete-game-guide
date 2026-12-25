'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { SearchDialog } from '@/components/search-dialog'
import { mainNav, siteConfig } from '@/lib/site'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('nav-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      document.body.classList.remove('nav-open')
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="hidden border-b border-border/70 bg-surface/70 md:block">
        <div className="wrap flex h-8 items-center justify-between gap-4 text-[11px] text-muted-foreground">
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Independent fan-run resource. Not affiliated with the developers.
          </p>
          <p>
            Checked against the official wiki · Handbook v{siteConfig.handbookVersion} · Build{' '}
            {siteConfig.gameBuild}
          </p>
        </div>
      </div>

      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-haspopup="dialog"
            className="flex h-10 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            <Search className="size-4 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline">Search the guide</span>
            <span className="sr-only sm:hidden">Search the guide</span>
            <kbd className="ml-2 hidden items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] text-muted-foreground lg:inline-flex">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-10 place-items-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/60 lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav aria-label="Main navigation" className="hidden border-t border-border/70 lg:block">
        <div className="wrap flex h-11 items-center gap-0.5">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-11 items-center px-2.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-primary"
                  />
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-surface shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="wrap py-4">
            <ul className="grid gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-md border px-3 py-3 font-display text-lg font-medium transition-colors ${
                        active
                          ? 'border-primary/60 bg-primary/10 text-primary'
                          : 'border-transparent text-foreground hover:border-border hover:bg-card'
                      }`}
                    >
                      {item.label}
                      {active && <span className="kicker text-primary">You are here</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setSearchOpen(true)
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Search className="size-4" aria-hidden="true" />
              Search the whole guide
            </button>
          </nav>
        </div>
      )}

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
