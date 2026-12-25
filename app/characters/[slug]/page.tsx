import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, Info, Lightbulb, TriangleAlert } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { VerificationBadge } from '@/components/verification-badge'
import { articlesBySlug } from '@/content'
import { characterKindMeta, characters, charactersBySlug } from '@/content/characters'
import { formatDate } from '@/lib/format'
import { absoluteUrl } from '@/lib/site'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return characters.map((character) => ({ slug: character.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const character = charactersBySlug[slug]
  if (!character) return {}

  const path = `/characters/${character.slug}`
  const description = `${character.name} (${character.kind}) in Lagos Life: ${character.summary}`
  return {
    title: `${character.name} – ${character.kind} | Lagos Life Characters`,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${character.name} – Lagos Life ${character.kind}`,
      description,
      images: [{ url: '/images/thumb-characters.webp', alt: 'Illustration of Lagos Life characters.' }],
    },
  }
}

export default async function CharacterPage({ params }: PageProps) {
  const { slug } = await params
  const character = charactersBySlug[slug]
  if (!character) notFound()

  const relatedGuides = character.relatedGuides
    .map((guideSlug) => articlesBySlug[guideSlug])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
  const relatedCharacters = (character.related ?? [])
    .map((item) => charactersBySlug[item])
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${character.name} – Lagos Life ${character.kind}`,
          description: character.description,
          articleSection: characterKindMeta[character.kind].plural,
          image: [absoluteUrl('/images/thumb-characters.webp')],
          dateModified: '2026-12-25',
          author: { '@type': 'Organization', name: 'Lagos Life Guide editorial team' },
          publisher: { '@type': 'Organization', name: 'Lagos Life – The Complete Game Guide', url: absoluteUrl('/') },
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/characters/${character.slug}`) },
        }}
      />

      <div className="border-b border-border bg-surface/60">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs items={[{ label: 'Characters', href: '/characters' }, { label: character.name }]} />

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <span
              aria-hidden="true"
              className="grid size-20 shrink-0 place-items-center rounded-2xl border border-border bg-background font-display text-2xl font-bold text-primary"
            >
              {character.glyph}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/characters"
                  className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {character.kind}
                </Link>
                <VerificationBadge />
                {character.odds && <span className="text-xs text-muted-foreground">{character.odds}</span>}
              </div>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{character.name}</h1>
              <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {character.summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="min-w-0 max-w-[46rem]">
          <p className="text-pretty text-base leading-relaxed text-foreground/85">{character.description}</p>

          <section className="mt-8 rounded-xl border border-primary/30 bg-primary/[0.06] p-5 sm:p-6" aria-labelledby="effects">
            <h2 id="effects" className="kicker text-primary">
              Gameplay effects
            </h2>
            <ul className="mt-4 space-y-2.5">
              {character.effects.map((effect) => (
                <li key={effect} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {effect}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="advantages">
              <h2 id="advantages" className="flex items-center gap-2 font-display text-lg font-semibold">
                <Check className="size-4 text-primary" aria-hidden="true" />
                Advantages
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {character.advantages.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="limitations">
              <h2 id="limitations" className="flex items-center gap-2 font-display text-lg font-semibold">
                <TriangleAlert className="size-4 text-gold" aria-hidden="true" />
                Limitations
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {character.limitations.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-8 rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="tips">
            <h2 id="tips" className="flex items-center gap-2 font-display text-lg font-semibold">
              <Lightbulb className="size-4 text-primary" aria-hidden="true" />
              Helpful tips
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
              {character.tips.map((tip, index) => (
                <li key={tip} className="flex gap-3">
                  <span aria-hidden="true" className="font-display text-sm font-bold text-primary">
                    {index + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {relatedCharacters.length > 0 && (
            <section className="mt-10" aria-labelledby="related-characters">
              <h2 id="related-characters" className="font-display text-xl font-semibold">
                Related options
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {relatedCharacters.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/characters/${item.slug}`}
                    className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {item.name}
                    <span className="ml-1.5 text-xs text-muted-foreground">{item.kind}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedGuides.length > 0 && (
            <section className="mt-12 border-t border-border pt-8" aria-labelledby="related-guides">
              <h2 id="related-guides" className="font-display text-2xl font-bold">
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
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Type</dt>
                <dd className="mt-0.5 font-medium text-foreground">{characterKindMeta[character.kind].label}</dd>
              </div>
              {character.odds && (
                <div>
                  <dt className="text-muted-foreground">Odds</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{character.odds}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">Verified</dt>
                <dd className="mt-0.5 font-medium text-foreground">{formatDate('2026-12-25')}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5 text-sm">
            <p className="flex items-center gap-2 font-display font-semibold text-foreground">
              <Info className="size-4 text-primary" aria-hidden="true" />
              Verified information
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Trait effects, dreams and lottery outcomes come from the official wiki’s “Creating your Sim” page
              (handbook v77). We do not list undocumented traits or abilities.
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
