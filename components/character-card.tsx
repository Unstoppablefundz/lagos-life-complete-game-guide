import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Character } from '@/content/types'

const kindStyles: Record<Character['kind'], string> = {
  Trait: 'border-primary/40 bg-primary/10 text-primary',
  Dream: 'border-gold/40 bg-gold/10 text-gold',
  Background: 'border-border bg-background text-foreground',
}

export function CharacterCard({ character }: { character: Character }) {
  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 card-lift"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-lg border border-border bg-background font-display text-sm font-bold text-primary"
        >
          {character.glyph}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${kindStyles[character.kind]}`}>
          {character.kind}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
        {character.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{character.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
        Read the breakdown
        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  )
}
