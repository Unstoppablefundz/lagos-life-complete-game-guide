import type { Metadata } from 'next'
import { ExternalLink } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { JsonLd } from '@/components/json-ld'
import { LocationsDirectory } from '@/components/locations-directory'
import { PageHeader } from '@/components/page-header'
import { getArticlesByCategory } from '@/content'
import { locationCategories, locations } from '@/content/locations'
import { absoluteUrl, siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Lagos Life Locations – Searchable City Directory for Lagos, Abuja & Port Harcourt',
  description:
    'A searchable Lagos Life location directory: Balogun Market, Amala Shitta, UNILAG, CcHub, Quilox, Freedom Park, Eko Hotels, hospitals, stadiums and more, with hours, activities and related jobs.',
  alternates: { canonical: '/locations' },
}

export default function LocationsPage() {
  const guideArticles = getArticlesByCategory('locations')

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Lagos Life Locations Directory',
          description:
            'A searchable directory of Lagos Life places in Lagos, Abuja and Port Harcourt, with categories, opening hours, activities and related careers.',
          url: absoluteUrl('/locations'),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: locations.length,
            itemListElement: locations.slice(0, 40).map((location, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: location.name,
              url: absoluteUrl(`/locations/${location.slug}`),
            })),
          },
        }}
      />

      <PageHeader
        kicker="Locations & city map"
        title="The Lagos Life location directory"
        description="Forty featured places across Lagos, Abuja and Port Harcourt — filter by city, category or keyword, then open any place for its activities, related careers and tips."
        crumbs={[{ label: 'Locations' }]}
      >
        <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
          The official wiki lists 188 places in total. This directory covers a curated selection drawn from
          that list (build {siteConfig.gameBuild}). Names, areas, categories, hours and things-to-do counts are
          verified; images are illustrative artwork, not in-game screenshots.
        </p>
      </PageHeader>

      <section className="wrap py-10 sm:py-14">
        <LocationsDirectory locations={locations} categories={locationCategories} />

        <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          Looking for the full official list?
          <a
            href={`${siteConfig.officialWiki}/places`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary hover:text-gold"
          >
            Places A–Z on the official wiki
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </p>
      </section>

      <section className="border-t border-border bg-surface/60 py-14">
        <div className="wrap">
          <p className="kicker text-primary">Location guides</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Read before you travel</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            How place cards work, how to read the map, how much every ride costs and how to plan a route that
            saves both game money and Energy.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guideArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
