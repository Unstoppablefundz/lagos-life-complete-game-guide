import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BookOpen, CalendarDays, ExternalLink, RefreshCw, ShieldCheck, User } from 'lucide-react'
import { ArticleBody } from '@/components/article-body'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd, faqSchema } from '@/components/json-ld'
import { ShareButtons } from '@/components/share-buttons'
import { DesktopTableOfContents, MobileTableOfContents } from '@/components/table-of-contents'
import { VerificationBadge } from '@/components/verification-badge'
import { articlesBySlug, allArticles, getReadingMinutes, getRelatedArticles } from '@/content'
import { categoriesBySlug } from '@/content/categories'
import { sourcesById } from '@/content/sources'
import type { Article } from '@/content/types'
import { formatDate } from '@/lib/format'
import { ILLUSTRATIVE_NOTE } from '@/lib/images'
import { absoluteUrl, siteConfig } from '@/lib/site'
import { buildTableOfContents } from '@/lib/toc'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return allArticles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = articlesBySlug[slug]
  if (!article) return {}

  const path = `/guides/${article.slug}`
  return {
    title: article.seoTitle ?? article.title,
    description: article.description,
    alternates: { canonical: path },
    keywords: article.keywords,
    openGraph: {
      type: 'article',
      url: path,
      title: article.seoTitle ?? article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle ?? article.title,
      description: article.description,
      images: [article.image],
    },
  }
}

function articleSchema(article: Article) {
  const category = categoriesBySlug[article.category]
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: [absoluteUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: category.name,
    keywords: article.keywords.join(', '),
    inLanguage: 'en',
    author: { '@type': 'Organization', name: article.author, url: absoluteUrl('/about') },
    publisher: {
      '@type': 'Organization',
      name: 'Lagos Life – The Complete Game Guide',
      url: absoluteUrl('/'),
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/guides/${article.slug}`) },
    isAccessibleForFree: true,
  }
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params
  const article = articlesBySlug[slug]
  if (!article) notFound()

  const category = categoriesBySlug[article.category]
  const related = getRelatedArticles(article, 3)
  const minutes = getReadingMinutes(article)
  const toc = buildTableOfContents(article.blocks)
  const articleSources = (article.sources ?? [])
    .map((id) => sourcesById[id])
    .filter((source): source is NonNullable<typeof source> => Boolean(source))
  const url = absoluteUrl(`/guides/${article.slug}`)

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      {article.faqs && article.faqs.length > 0 && <JsonLd data={faqSchema(article.faqs)} />}

      <article>
        <header className="border-b border-border bg-surface/60">
          <div className="wrap py-8 sm:py-10">
            <Breadcrumbs
              items={[{ label: 'Game Guides', href: '/guides' }, { label: article.title }]}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={category.href}
                className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {category.name}
              </Link>
              <VerificationBadge />
              <span className="text-xs text-muted-foreground">
                Checked against handbook v{siteConfig.handbookVersion}
              </span>
            </div>

            <h1 className="mt-4 max-w-4xl text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {article.lede}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="size-4" aria-hidden="true" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />
                Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <RefreshCw className="size-4" aria-hidden="true" />
                Last updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="size-4" aria-hidden="true" />
                {minutes} min read
              </span>
            </div>
          </div>
        </header>

        <div className="wrap pt-8">
          <figure className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="relative aspect-[16/9] sm:aspect-[21/9]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              {ILLUSTRATIVE_NOTE} Screenshot-free artwork used for illustration only.
            </figcaption>
          </figure>
        </div>

        <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:py-12">
          <div className="min-w-0 max-w-[46rem]">
            <MobileTableOfContents items={toc.items} />

            <ArticleBody blocks={article.blocks} headingIds={toc.ids} />

            {article.faqs && article.faqs.length > 0 && (
              <section className="mt-14 border-t border-border pt-8" aria-labelledby="article-faq">
                <p className="kicker text-primary">Quick answers</p>
                <h2 id="article-faq" className="mt-2 font-display text-2xl font-bold sm:text-[1.75rem]">
                  Frequently asked questions
                </h2>
                <FaqAccordion items={article.faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))} className="mt-5" />
              </section>
            )}

            {articleSources.length > 0 && (
              <section className="mt-12 border-t border-border pt-8" aria-labelledby="article-sources">
                <p className="kicker text-primary">Sources &amp; references</p>
                <h2 id="article-sources" className="mt-2 font-display text-2xl font-bold sm:text-[1.75rem]">
                  Where these facts come from
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  This guide was checked on {formatDate(article.verifiedAt ?? article.updatedAt)}. The
                  official handbook is updated with each game build, so a number can change between builds.
                </p>
                <ol className="mt-5 grid gap-3">
                  {articleSources.map((source) => (
                    <li key={source.id} className="rounded-lg border border-border bg-card p-4">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-2 font-medium text-foreground transition-colors hover:text-primary"
                      >
                        {source.label}
                        <ExternalLink className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      </a>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {source.publisher} · {source.note} · Accessed {source.accessedAt}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="mt-12 flex flex-col gap-5 rounded-xl border border-border bg-surface p-6">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/15 font-display text-base font-bold text-primary">
                  LL
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-foreground">
                    {article.author}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    We are an independent, fan-run guide to Lagos Life. We check every mechanic against the
                    official wiki and say so when something is unverified.{' '}
                    <Link href="/editorial-policy" className="text-primary hover:text-gold">
                      Read our editorial policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
              <div className="border-t border-border/70 pt-4">
                <ShareButtons title={article.title} url={url} />
              </div>
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-4">
              <DesktopTableOfContents items={toc.items} />
              <div className="rounded-xl border border-border bg-surface p-5 text-sm">
                <p className="flex items-center gap-2 font-display font-semibold text-foreground">
                  <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                  Last verified
                </p>
                <p className="mt-2 text-muted-foreground">
                  {formatDate(article.verifiedAt ?? article.updatedAt)} · Handbook v
                  {siteConfig.handbookVersion} · Build {siteConfig.gameBuild}
                </p>
                <a
                  href={siteConfig.officialWiki}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-gold"
                >
                  Official wiki
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="border-t border-border bg-surface/60 py-14" aria-labelledby="related-guides">
            <div className="wrap">
              <p className="kicker text-primary">Keep reading</p>
              <h2 id="related-guides" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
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
