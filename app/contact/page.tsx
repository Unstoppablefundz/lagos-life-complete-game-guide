import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, Mail } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { infoPages } from '@/content/pages'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us – Lagos Life Guide',
  description: infoPages.contact.description,
  alternates: { canonical: '/contact' },
}

const page = infoPages.contact

export default function ContactPage() {
  return (
    <>
      <PageHeader kicker={page.kicker} title={page.title} description={page.intro} crumbs={[{ label: 'Contact Us' }]} />

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="min-w-0 max-w-[46rem] space-y-10">
          {page.sections.slice(0, 1).map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-pretty text-base leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              ))}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${siteConfig.editorialEmail}?subject=Website%20feedback`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Email the editorial team
                </a>
                <Link
                  href="/corrections-policy"
                  className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  How corrections work
                </Link>
              </div>
            </section>
          ))}

          <section>
            <h2 className="font-display text-2xl font-bold">For official game support</h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/85">
              Account recovery, missing payments, bugs and in-game safety reports can only be handled by the
              developers. Use the official channels below.
            </p>
            <ul className="mt-5 grid gap-3">
              <li>
                <a
                  href={`mailto:${siteConfig.officialSupport}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                >
                  <span>
                    <span className="block font-medium text-foreground">Official support email</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{siteConfig.officialSupport}</span>
                  </span>
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://vatarverse.com/help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                >
                  <span>
                    <span className="block font-medium text-foreground">Official help pages</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">vatarverse.com/help</span>
                  </span>
                  <ExternalLink className="size-4 shrink-0 text-primary" aria-hidden="true" />
                </a>
              </li>
              <li>
                <div className="rounded-xl border border-border bg-card p-4">
                  <span className="block font-medium text-foreground">Inside the game</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    Phone → Support → Contact support
                  </span>
                </div>
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Never share your password with anyone, including us. We will never ask for it.
            </p>
          </section>

          {page.sections.slice(2).map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-pretty text-base leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside>
          <div className="sticky top-28 rounded-xl border border-border bg-surface p-5 text-sm">
            <p className="kicker text-primary">What to include</p>
            <ul className="mt-4 space-y-2.5 leading-relaxed text-muted-foreground">
              <li>The page URL, if your message is about this website.</li>
              <li>The exact text or number you believe is wrong.</li>
              <li>An official link or screenshot as evidence, if you have one.</li>
              <li>Your in-game @username only if it helps explain a correction.</li>
            </ul>
            <p className="mt-4 border-t border-border/70 pt-4 text-xs leading-relaxed text-muted-foreground">
              We cannot reply to requests for account help — only the official support team can access game
              accounts.
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
