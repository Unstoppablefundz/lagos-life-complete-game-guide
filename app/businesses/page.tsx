import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Info } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { articlesBySlug } from '@/content'
import { businesses, investBusinesses } from '@/content/businesses'
import { absoluteUrl, siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Lagos Life Businesses & Properties – Costs, Income & Guides',
  description:
    'Every Lagos Life business and property option: eight Invest businesses with prices, daily takings and costs, plus companies, trailers, rentals, buses, player stores and the Lagos Property Fund.',
  alternates: { canonical: '/businesses' },
}

export default function BusinessesPage() {
  const guides = ['businesses-and-properties', 'property-investment', 'how-to-start-a-business']
    .map((slug) => articlesBySlug[slug])
    .filter(Boolean)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Lagos Life Businesses and Properties',
          description:
            'Lagos Life businesses, property and investments: costs, daily takings, risks and guides.',
          url: absoluteUrl('/businesses'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: businesses.map((business, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: business.name,
              url: absoluteUrl(`/businesses/${business.slug}`),
            })),
          },
        }}
      />

      <PageHeader
        kicker="Businesses & properties"
        title="Build income that keeps paying"
        description="Invest businesses, companies, rentals, trailers, buses, land and the Property Fund — compared side by side with verified prices, takings, costs and risks."
        crumbs={[{ label: 'Businesses' }]}
      >
        <div className="flex flex-wrap gap-2">
          <a
            href="#invest-table"
            className="rounded-full border border-primary bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Compare Invest businesses
          </a>
          <a
            href="#directory"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Business directory
          </a>
          <Link
            href="/guides/businesses-and-properties"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Read the full guide
          </Link>
        </div>
      </PageHeader>

      <section id="invest-table" className="wrap scroll-mt-28 py-12 sm:py-16">
        <p className="kicker text-primary">Invest app</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">The eight Invest businesses</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Payments arrive at 6 PM every day. You can own one of each, selling returns 60% of the purchase price,
          and about 1 day in 10 is a bad day costing roughly one day’s profit.
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <caption className="sr-only">Lagos Life Invest businesses compared by price, daily takings and daily costs</caption>
            <thead className="bg-surface">
              <tr>
                {['Business', 'Price', 'Daily takings', 'Daily costs', 'Guide'].map((heading) => (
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
              {investBusinesses.map((business) => (
                <tr key={business.slug} className="even:bg-background/40">
                  <th scope="row" className="border-b border-border/60 px-4 py-3 font-medium">
                    <Link href={`/businesses/${business.slug}`} className="text-foreground hover:text-primary">
                      {business.name}
                    </Link>
                  </th>
                  <td className="border-b border-border/60 px-4 py-3 text-foreground/80">{business.price}</td>
                  <td className="border-b border-border/60 px-4 py-3 text-foreground/80">{business.takings}</td>
                  <td className="border-b border-border/60 px-4 py-3 text-foreground/80">{business.costs}</td>
                  <td className="border-b border-border/60 px-4 py-3">
                    <Link
                      href={`/businesses/${business.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-primary hover:text-gold"
                    >
                      View
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Source: official wiki, Businesses and investments (handbook v{siteConfig.handbookVersion}, build{' '}
          {siteConfig.gameBuild}, checked {siteConfig.verifiedAt}). Takings are ranges and are not guaranteed.
        </p>
      </section>

      <section id="directory" className="scroll-mt-28 border-y border-border bg-surface/60 py-12 sm:py-16">
        <div className="wrap">
          <p className="kicker text-primary">Directory</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Every business and property option</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Fourteen ways to own an asset in Lagos Life, each with its own page covering access, requirements,
            how it works, benefits, risks and tips.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.map((business) => (
              <Link
                key={business.slug}
                href={`/businesses/${business.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 card-lift"
              >
                <span className="kicker text-primary">{business.kind}</span>
                <span className="mt-2 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {business.name}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{business.tagline}</span>
                <span className="mt-4 grid gap-1 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                  <span>
                    <span className="font-semibold text-foreground">Price:</span> {business.price}
                  </span>
                  {business.takings && (
                    <span>
                      <span className="font-semibold text-foreground">Income:</span> {business.takings}
                    </span>
                  )}
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Read the business guide
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <span className="font-semibold text-foreground">No guaranteed profits. </span>
            Every business has bad days and every asset can be sold for less than you paid. Game Naira is
            fictional in-game money and can never be cashed out.
          </p>
        </div>

        <p className="kicker text-primary">Guides</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Learn the systems first</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((article) =>
            article ? <ArticleCard key={article.slug} article={article} /> : null,
          )}
        </div>
      </section>
    </>
  )
}
