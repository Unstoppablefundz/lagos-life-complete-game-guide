import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleCard } from '@/components/article-card'
import { CharacterCard } from '@/components/character-card'
import { PageHeader } from '@/components/page-header'
import { characterKindMeta, characterKinds, characters } from '@/content/characters'
import { getArticlesByCategory } from '@/content'
import type { CharacterKind } from '@/content/types'

export const metadata: Metadata = {
  title: 'Lagos Life Characters: Traits, Dreams & Starting Backgrounds',
  description:
    'The Lagos Life character encyclopedia: all 10 personality traits with exact effects, the 5 lifetime dreams, the birth lottery and every starting background.',
  alternates: { canonical: '/characters' },
}

type PageProps = {
  searchParams: Promise<{ kind?: string }>
}

const kindLookup: Record<string, CharacterKind> = {
  trait: 'Trait',
  traits: 'Trait',
  dream: 'Dream',
  dreams: 'Dream',
  background: 'Background',
  backgrounds: 'Background',
}

export default async function CharactersPage({ searchParams }: PageProps) {
  const { kind } = await searchParams
  const activeKind = kind ? kindLookup[kind.toLowerCase()] : undefined
  const visibleKinds = activeKind ? [activeKind] : characterKinds
  const characterGuides = getArticlesByCategory('characters')

  const traitTable = characters.filter((character) => character.kind === 'Trait')

  return (
    <>
      <PageHeader
        kicker="Characters & personalities"
        title="Build a Sim that fits how you play"
        description="Every Sim chooses two personality traits, a lifetime dream and a birth lottery start. Here is every option with its exact effect, advantages, limitations and tips."
        crumbs={[{ label: 'Characters' }]}
      >
        <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter characters by type">
          <Link
            href="/characters"
            aria-current={!activeKind ? 'page' : undefined}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              !activeKind
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
            }`}
          >
            Everything ({characters.length})
          </Link>
          {characterKinds.map((item) => {
            const meta = characterKindMeta[item]
            const count = characters.filter((character) => character.kind === item).length
            const active = activeKind === item
            return (
              <Link
                key={item}
                href={`/characters?kind=${item.toLowerCase()}`}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {meta.plural} ({count})
              </Link>
            )
          })}
        </div>
      </PageHeader>

      <section className="wrap py-12 sm:py-16">
        {visibleKinds.includes('Trait') && (
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-display text-xl font-bold">All ten traits at a glance</h2>
              <p className="mt-1 text-sm text-muted-foreground">{characterKindMeta.Trait.blurb}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="bg-surface">
                  <tr>
                    {['Trait', 'Exact effect', 'Best for'].map((heading) => (
                      <th key={heading} scope="col" className="border-b border-border px-5 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {traitTable.map((trait) => (
                    <tr key={trait.slug} className="even:bg-background/40">
                      <th scope="row" className="border-b border-border/60 px-5 py-3 font-medium">
                        <Link href={`/characters/${trait.slug}`} className="text-foreground transition-colors hover:text-primary">
                          {trait.name}
                        </Link>
                      </th>
                      <td className="border-b border-border/60 px-5 py-3 text-foreground/80">{trait.effects.join(' · ')}</td>
                      <td className="border-b border-border/60 px-5 py-3 text-muted-foreground">{trait.advantages[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {visibleKinds.map((item) => {
          const meta = characterKindMeta[item]
          const list = characters.filter((character) => character.kind === item)
          return (
            <div key={item} className="mt-12 first:mt-0">
              <p className="kicker text-primary">{meta.label}s</p>
              <h2 className="mt-2 font-display text-3xl font-bold">{meta.plural}</h2>
              <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {meta.blurb}
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((character) => (
                  <CharacterCard key={character.slug} character={character} />
                ))}
              </div>
            </div>
          )
        })}
      </section>

      <section className="border-t border-border bg-surface/60 py-14">
        <div className="wrap">
          <p className="kicker text-primary">Deep dives</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Character guides</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {characterGuides.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
