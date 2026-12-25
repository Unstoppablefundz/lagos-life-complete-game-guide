import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, Info, Lightbulb, TriangleAlert } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { VerificationBadge } from '@/components/verification-badge'
import { articlesBySlug } from '@/content'
import { businesses, businessesBySlug } from '@/content/businesses'
import { absoluteUrl, siteConfig } from '@/lib/site'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const business = businessesBySlug[slug]
  if (!business) return {}

  const path = `/businesses/${business.slug}`
  const description = `${business.name} in Lagos Life: ${business.tagline} Price: ${business.price}.${business.takings ? ` Income: ${business.takings}.` : ''}`.slice(0, 158)
  return {
    title: `${business.name} – Lagos Life ${business.kind} Guide`,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${business.name} – Lagos Life ${business.kind}`,
      description,
      images: [{ url: '/images/thumb-businesses.webp', alt: 'Illustration of a Lagos market street at night.' }],
    },
  }
}

export default async function BusinessPage({ params }: PageProps) {
  const { slug } = await params
  const business = businessesBySlug[slug]
  if (!business) notFound()

  const relatedGuides = business.relatedGuides
    .map((guideSlug) => articlesBySlug[guideSlug])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${business.name} – Lagos Life ${business.kind} Guide`,
          description: business.overview,
          articleSection: 'Businesses & Properties',
          image: [absoluteUrl('/images/thumb-businesses.webp')],
          dateModified: '2026-12-25',
          author: { '@type': 'Organization', name: 'Lagos Life Guide editorial team' },
          publisher: { '@type': 'Organization', name: 'Lagos Life – The Complete Game Guide', url: absoluteUrl('/') },
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/businesses/${business.slug}`) },
        }}
      />

      <div className="border-b border-border bg-surface/60">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs
            items={[{ label: 'Businesses', href: '/businesses' }, { label: business.name }]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {business.kind}
            </span>
            <VerificationBadge />
          </div>
          <h1 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {business.name}
          </h1>
          <p className="mt-3 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {business.tagline}
          </p>

          <dl className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <dt className="kicker text-muted-foreground">Price</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground">{business.price}</dd>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <dt className="kicker text-muted-foreground">Income</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                {business.takings ?? 'See how it works'}
              </dd>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <dt className="kicker text-muted-foreground">Costs</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                {business.costs ?? 'See how it works'}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="min-w-0 max-w-[46rem]">
          <section aria-labelledby="overview">
            <h2 id="overview" className="font-display text-2xl font-bold">
              Business overview
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-foreground/85">{business.overview}</p>
          </section>

          <section className="mt-10" aria-labelledby="access">
            <h2 id="access" className="font-display text-2xl font-bold">
              How to access it
            </h2>
            <ol className="mt-5 space-y-3">
              {business.access.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-lg border border-border bg-surface/70 p-4 sm:p-5">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/15 font-display text-sm font-bold text-primary"
                  >
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="requirements">
              <h2 id="requirements" className="font-display text-lg font-semibold">
                Requirements
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {business.requirements.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="how-it-works">
              <h2 id="how-it-works" className="font-display text-lg font-semibold">
                How the system works
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {business.howItWorks.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {business.table && (
            <section className="mt-10" aria-labelledby="business-table">
              <h2 id="business-table" className="font-display text-2xl font-bold">
                Key numbers
              </h2>
              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      {business.table.headers.map((heading) => (
                        <th key={heading} scope="col" className="border-b border-border px-4 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {business.table.rows.map((row) => (
                      <tr key={row.join('-')} className="even:bg-background/40">
                        {row.map((cell, index) => (
                          <td key={index} className={`border-b border-border/60 px-4 py-3 align-top ${index === 0 ? 'font-medium text-foreground' : 'text-foreground/80'}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {business.table.caption && (
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{business.table.caption}</p>
              )}
            </section>
          )}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="benefits">
              <h2 id="benefits" className="flex items-center gap-2 font-display text-lg font-semibold">
                <Check className="size-4 text-primary" aria-hidden="true" />
                Potential benefits
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {business.benefits.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="risks">
              <h2 id="risks" className="flex items-center gap-2 font-display text-lg font-semibold">
                <TriangleAlert className="size-4 text-gold" aria-hidden="true" />
                Risks and limitations
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {business.risks.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-10 rounded-xl border border-primary/30 bg-primary/[0.06] p-5 sm:p-6" aria-labelledby="tips">
            <h2 id="tips" className="flex items-center gap-2 font-display text-lg font-semibold">
              <Lightbulb className="size-4 text-primary" aria-hidden="true" />
              Tips for beginners
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
              {business.tips.map((tip, index) => (
                <li key={tip} className="flex gap-3">
                  <span aria-hidden="true" className="font-display text-sm font-bold text-primary">
                    {index + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {relatedGuides.length > 0 && (
            <section className="mt-12 border-t border-border pt-8" aria-labelledby="business-guides">
              <h2 id="business-guides" className="font-display text-2xl font-bold">
                Related guides
              </h2>
              <div className="mt-6 grid gap-4">
                {relatedGuides.map((article) => (
                  <ArticleCard key={article.slug} article={article} variant="compact" />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="kicker text-primary">Quick facts</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Type</dt>
                <dd className="mt-0.5 font-medium text-foreground">{business.kind}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Price</dt>
                <dd className="mt-0.5 font-medium text-foreground">{business.price}</dd>
              </div>
              {business.takings && (
                <div>
                  <dt className="text-muted-foreground">Income</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{business.takings}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">Where in the game</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {business.kind === 'Company'
                    ? 'Phone → Company'
                    : business.kind === 'Rental'
                      ? 'Phone → Houses → Invest'
                      : business.kind === 'Bus company'
                        ? 'Phone → Bus Co.'
                        : business.kind === 'Player store'
                          ? 'Phone → Shops'
                          : 'Phone → Invest'}
                </dd>
              </div>
            </dl>
            <Link
              href="/businesses"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"
            >
              All businesses
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 text-sm">
            <p className="flex items-center gap-2 font-display font-semibold text-foreground">
              <Info className="size-4 text-primary" aria-hidden="true" />
              Verified source
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Prices, takings, costs and limits come from the official wiki’s Businesses and investments page
              (handbook v{siteConfig.handbookVersion}), checked {siteConfig.verifiedAt}. Returns are not
              guaranteed.
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
