import type { Block } from '@/content/types'

export type TocItem = {
  id: string
  text: string
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function buildTableOfContents(blocks: Block[]): { items: TocItem[]; ids: (string | null)[] } {
  const used = new Map<string, number>()
  const items: TocItem[] = []
  const ids: (string | null)[] = []

  for (const block of blocks) {
    if (block.type !== 'h2') {
      ids.push(null)
      continue
    }
    const base = slugifyHeading(block.text) || 'section'
    const count = used.get(base) ?? 0
    used.set(base, count + 1)
    const id = count === 0 ? base : `${base}-${count + 1}`
    items.push({ id, text: block.text })
    ids.push(id)
  }

  return { items, ids }
}
