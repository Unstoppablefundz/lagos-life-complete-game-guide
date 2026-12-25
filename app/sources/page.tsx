import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, ShieldCheck } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { sources } from '@/content/sources'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sources & References – Lagos Life Guide',
  description:
    'Every official source used to verify Lagos Life – The Complete Game Guide: the official wiki handbook, the official game site, the What’s new feed and official blog posts.',
  alternates: { canonical: '/sources' },
}

export default function SourcesPage() {
  const groups = [
    { title: 'Official game site', items: sources.filter((source) => source.publisher === 'Official game site') },
    { title: 'Official Lagos Life Wiki handbook', items: sources.filter((source) => source.publisher === 'Official wiki') },
    { title: 'Official blog', items: sources.filter((source) => source.publisher === 'Official wiki blog') },
  ]

  return (
    <>
      <PageHeader
        kicker="Sources & references"
        title="Where our information comes from"
        description={`Every fact on this site is checked against the sources below. Our latest check was ${siteConfig.verifiedAt}, against handbook version ${siteConfig.handbookVersion} for build ${siteConfig.gameBuild}.`}
        crumbs={[{ label: 'Sources & References' }]}
      />

      <div className="wrap py-10 sm:py-14">
        <div className="mb-10 flex max-w-3xl items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <span className="font-semibold text-foreground">How to read this list. </span>
            The official wiki is republished by the Vatar team with every game build. When a new build arrives,
            pages that quote figures are re-checked and the build number in the footer changes. Found something
            outdated?{' '}
            <Link href="/corrections-policy" className="font-medium text-primary hover:text-gold">
              Tell us here
            </Link>
            .
          </p>
        </div>

        <div className="grid gap-12">
          {groups.map((group) => (
            <section key={group.title} aria-labelledby={group.title}>
              <h2 className="font-display text-2xl font-bold">{group.title}</h2>
              <ol className="mt-5 grid gap-3">
                {group.items.map((source) => (
                  <li key={source.id} className="rounded-xl border border-border bg-card p-5">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-pretty font-display text-lg font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {source.label}
                      <ExternalLink className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    </a>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{source.note}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {source.publisher} · Accessed {source.accessedAt}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section className="mt-14 rounded-2xl border border-primary/30 bg-card p-8">
          <p className="kicker text-primary">A note on independence</p>
          <h2 className="mt-2 font-display text-2xl font-bold">We are a fan site, not the developers</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Lagos Life is developed by Vatar World Nigeria Limited. This guide is independent and not
            affiliated with them. We link to official sources so you can check anything yourself — and we
            never present our own words as an official announcement.
          </p>
        </section>
      </div>
    </>
  )
}
