import type { Metadata } from 'next'
import { ExternalLink, ShieldCheck } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { UpdatesExplorer } from '@/components/updates-explorer'
import { updateCategories, updatesSorted } from '@/content/updates'
import { absoluteUrl, siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Lagos Life Game Updates & News – New Features, Changes & Fixes',
  description:
    'Lagos Life updates and gaming news, newest first: new features, gameplay changes, city events and official wiki handbook updates, each linked to its original source.',
  alternates: { canonical: '/updates' },
}

export default function UpdatesPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Lagos Life Game Updates',
          description: 'Lagos Life updates and game news, newest first, with original sources.',
          url: absoluteUrl('/updates'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: updatesSorted.map((update, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: update.title,
              url: absoluteUrl(`/updates/${update.slug}`),
            })),
          },
        }}
      />

      <PageHeader
        kicker="Updates & gaming news"
        title="What changed in Lagos Life"
        description="New features, gameplay changes, city events and handbook updates — newest first. Every update links to the official post or wiki page it came from."
        crumbs={[{ label: 'Updates' }]}
      />

      <section className="wrap py-10 sm:py-14">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <span className="font-semibold text-foreground">No rumours, no invented patches. </span>
            We only publish a change once it appears on the official “What’s new” feed, the official blog or
            the wiki handbook. The latest handbook update we checked is version {siteConfig.handbookVersion}, for
            build {siteConfig.gameBuild}.{' '}
            <a
              href={`${siteConfig.officialWiki}/whats-new`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:text-gold"
            >
              Official feed
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>

        <UpdatesExplorer updates={updatesSorted} categories={updateCategories} />
      </section>
    </>
  )
}
