import Link from 'next/link'
import { Logo } from '@/components/logo'
import { footerColumns, siteConfig } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            An independent, fan-made knowledge platform for Lagos Life. Every guide is checked against
            the official game wiki and marked with the date we last verified it.
          </p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground/80">
            Lagos Life is developed and operated by Vatar World Nigeria Limited. This site is not
            affiliated with, endorsed by, or operated by the game’s developers.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="kicker text-primary">{column.heading}</h2>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="wrap flex flex-col gap-3 pt-6 pb-24 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Lagos Life – The Complete Game Guide. Game names, places and systems belong to
            their respective owners.
          </p>
          <p>
            Verified {siteConfig.verifiedAt} · Handbook v{siteConfig.handbookVersion} · Build{' '}
            {siteConfig.gameBuild}
          </p>
        </div>
      </div>
    </footer>
  )
}
