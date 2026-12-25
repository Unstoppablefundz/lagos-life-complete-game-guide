import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleCard } from '@/components/article-card'
import { PageHeader } from '@/components/page-header'
import { JsonLd } from '@/components/json-ld'
import { allArticles, getFeaturedArticles } from '@/content'
import { categories, categoriesBySlug } from '@/content/categories'
import type { CategorySlug } from '@/content/types'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Lagos Life Game Guides – Every Guide in One Place',
  description:
    'Browse every Lagos Life guide: beginner tutorials, money strategies, careers, character traits, locations, businesses, tips and updates — all checked against the official wiki.',
  alternates: { canonical: '/guides' },
}

type PageProps = {
  searchParams: Promise<{ category?: string }>
}

export default async function GuidesPage({ searchParams }: PageProps) {
  const { category } = await searchParams
  const activeCategory =
    category && category in categoriesBySlug ? (category as CategorySlug) : undefined

  const articles = (
    activeCategory ? allArticles.filter((article) => article.category === activeCategory) : allArticles
  )
    .slice()
    .sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      return a.publishedAt < b.publishedAt ? 1 : -1
    })

  const counts = new Map<CategorySlug, number>()
  for (const article of allArticles) {
    counts.set(article.category, (counts.get(article.category) ?? 0) + 1)
  }

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Lagos Life Game Guides',
          description:
            'Every Lagos Life guide: beginner tutorials, money strategies, careers, characters, locations, businesses, tips and updates.',
          url: absoluteUrl('/guides'),
          hasPart: getFeaturedArticles(6).map((article) => ({
            '@type': 'Article',
            headline: article.title,
            url: absoluteUrl(`/guides/${article.slug}`),
          })),
        }}
      />

      <PageHeader
        kicker="Game guides"
        title="Every Lagos Life guide in one place"
        description="From your first account to your first business empire. Use the filters to jump into a section, or browse the full library newest-first below."
        crumbs={[{ label: 'Game Guides' }]}
      >
        <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter guides by category">
          <Link
            href="/guides"
            aria-current={!activeCategory ? 'page' : undefined}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              !activeCategory
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
            }`}
          >
            All guides ({allArticles.length})
          </Link>
          {categories.map((item) => {
            const active = activeCategory === item.slug
            const count = counts.get(item.slug) ?? 0
            return (
              <Link
                key={item.slug}
                href={`/guides?category=${item.slug}`}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {item.shortName}
                {count > 0 ? ` (${count})` : ''}
              </Link>
            )
          })}
        </div>
      </PageHeader>

      <section className="wrap py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold">
            {activeCategory ? categoriesBySlug[activeCategory].name : 'All guides'}
          </h2>
          <p role="status" className="text-sm text-muted-foreground">
            {articles.length} {articles.length === 1 ? 'guide' : 'guides'}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold">No guides here yet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another category, or view all guides.
            </p>
            <Link
              href="/guides"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              View all guides
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
