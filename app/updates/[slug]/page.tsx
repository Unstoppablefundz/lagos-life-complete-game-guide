import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CalendarDays, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react'
import { ArticleBody } from '@/components/article-body'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { ShareButtons } from '@/components/share-buttons'
import { articlesBySlug } from '@/content'
import { updatesBySlug, updatesSorted } from '@/content/updates'
import { formatDate } from '@/lib/format'
import { ILLUSTRATIVE_NOTE } from '@/lib/images'
import { absoluteUrl } from '@/lib/site'
import { buildTableOfContents } from '@/lib/toc'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return updatesSorted.map((update) => ({ slug: update.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const update = updatesBySlug[slug]
  if (!update) return {}

  const path = `/updates/${update.slug}`
  return {
    title: `${update.title} – Lagos Life Update`,
    description: update.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: update.title,
      description: update.summary,
      publishedTime: update.publishedAt,
      modifiedTime: update.updatedAt ?? update.publishedAt,
      images: [{ url: update.image, alt: update.imageAlt }],
    },
  }
}

export default async function UpdatePage({ params }: PageProps) {
  const { slug } = await params
  const update = updatesBySlug[slug]
  if (!update) notFound()

  const related = (update.related ?? [])
    .map((item) => articlesBySlug[item])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
  const { items, ids } = buildTableOfContents(update.blocks)
  const url = absoluteUrl(`/updates/${update.slug}`)
  const index = updatesSorted.findIndex((item) => item.slug === update.slug)
  const newer = index > 0 ? updatesSorted[index - 1] : undefined
  const older = index < updatesSorted.length - 1 ? updatesSorted[index + 1] : undefined

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: update.title,
          description: update.summary,
          image: [absoluteUrl(update.image)],
          datePublished: update.publishedAt,
          dateModified: update.updatedAt ?? update.publishedAt,
          articleSection: update.category,
          inLanguage: 'en',
          author: { '@type': 'Organization', name: 'Lagos Life Guide editorial team' },
          publisher: { '@type': 'Organization', name: 'Lagos Life – The Complete Game Guide', url: absoluteUrl('/') },
          mainEntityOfPage: { '@type': 'WebPage', '@id': url },
          isBasedOn: update.source.url,
        }}
      />

      <article>
        <header className="border-b border-border bg-surface/60">
          <div className="wrap py-8 sm:py-10">
            <Breadcrumbs items={[{ label: 'Updates', href: '/updates' }, { label: update.title }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                {update.category}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                Published <time dateTime={update.publishedAt}>{formatDate(update.publishedAt)}</time>
              </span>
              {update.updatedAt && (
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  Updated <time dateTime={update.updatedAt}>{formatDate(update.updatedAt)}</time>
                </span>
              )}
            </div>
            <h1 className="mt-4 max-w-4xl text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {update.title}
            </h1>
            <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {update.summary}
            </p>
          </div>
        </header>

        <div className="wrap pt-8">
          <figure className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="relative aspect-[16/9] sm:aspect-[21/9]">
              <Image
                src={update.image}
                alt={update.imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              {ILLUSTRATIVE_NOTE}
            </figcaption>
          </figure>
        </div>

        <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div className="min-w-0 max-w-[46rem]">
            <ArticleBody blocks={update.blocks} headingIds={ids} />

            <section className="mt-12 rounded-xl border border-border bg-card p-5 sm:p-6" aria-labelledby="source">
              <h2 id="source" className="flex items-center gap-2 font-display text-lg font-semibold">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Original source
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                This update is based on the official post below. Details can change as the developers ship
                new builds — always check the source for the latest wording.
              </p>
              <a
                href={update.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-primary/50 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {update.source.label}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </section>

            <div className="mt-8">
              <ShareButtons title={update.title} url={url} />
            </div>

            <nav aria-label="More updates" className="mt-10 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
              {older && (
                <Link
                  href={`/updates/${older.slug}`}
                  className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                >
                  <span className="kicker text-muted-foreground">Older update</span>
                  <span className="mt-1.5 block font-display font-semibold text-foreground">{older.title}</span>
                </Link>
              )}
              {newer && (
                <Link
                  href={`/updates/${newer.slug}`}
                  className="rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary/60 sm:col-start-2"
                >
                  <span className="kicker text-muted-foreground">Newer update</span>
                  <span className="mt-1.5 block font-display font-semibold text-foreground">{newer.title}</span>
                </Link>
              )}
            </nav>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="kicker text-primary">In this update</p>
              <ol className="mt-4 space-y-1.5">
                {items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
              <Link
                href="/updates"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                All updates
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="border-t border-border bg-surface/60 py-14" aria-labelledby="update-related">
            <div className="wrap">
              <p className="kicker text-primary">Go deeper</p>
              <h2 id="update-related" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Related guides
              </h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ArticleCard key={item.slug} article={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  )
}
