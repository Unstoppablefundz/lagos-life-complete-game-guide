import { AlertTriangle, Info, Lightbulb } from 'lucide-react'
import type { Block } from '@/content/types'

function Callout({
  tone,
  title,
  text,
}: {
  tone: 'tip' | 'warning' | 'note'
  title?: string
  text: string
}) {
  const styles = {
    tip: {
      wrapper: 'border-primary/35 bg-primary/[0.07]',
      icon: 'text-primary',
      label: 'Tip',
      Icon: Lightbulb,
    },
    warning: {
      wrapper: 'border-destructive/45 bg-destructive/[0.09]',
      icon: 'text-destructive',
      label: 'Important',
      Icon: AlertTriangle,
    },
    note: {
      wrapper: 'border-border bg-surface',
      icon: 'text-gold',
      label: 'Note',
      Icon: Info,
    },
  }[tone]

  return (
    <aside className={`rounded-lg border p-5 ${styles.wrapper}`}>
      <div className="flex items-center gap-2">
        <styles.Icon className={`size-4 shrink-0 ${styles.icon}`} aria-hidden="true" />
        <p className="kicker text-foreground">{title ?? styles.label}</p>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">{text}</p>
    </aside>
  )
}

function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[]
  rows: string[][]
  caption?: string
}) {
  return (
    <figure className="not-prose">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead className="bg-surface">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="border-b border-border px-4 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="even:bg-background/40">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-border/60 px-4 py-3 align-top leading-relaxed ${
                      cellIndex === 0 ? 'font-medium text-foreground' : 'text-foreground/80'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  )
}

export function ArticleBody({ blocks, headingIds }: { blocks: Block[]; headingIds: (string | null)[] }) {
  let headingIndex = -1
  let firstH2Seen = false

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2': {
            headingIndex += 1
            const id = headingIds[headingIndex] ?? undefined
            const isFirst = !firstH2Seen
            firstH2Seen = true
            return (
              <h2
                key={index}
                id={id}
                className={`scroll-mt-28 font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] ${
                  isFirst ? 'mt-10' : 'mt-14 border-t border-border/70 pt-8'
                }`}
              >
                {block.text}
              </h2>
            )
          }
          case 'h3':
            return (
              <h3 key={index} className="mt-8 scroll-mt-28 font-display text-xl font-semibold text-foreground">
                {block.text}
              </h3>
            )
          case 'p':
            return (
              <p key={index} className="text-pretty text-base leading-relaxed text-foreground/85">
                {block.text}
              </p>
            )
          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul'
            return (
              <ListTag
                key={index}
                className={`space-y-2.5 pl-5 text-base leading-relaxed text-foreground/85 ${
                  block.ordered ? 'list-decimal marker:font-semibold marker:text-primary' : 'list-disc marker:text-primary'
                }`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1 text-pretty">
                    {item}
                  </li>
                ))}
              </ListTag>
            )
          }
          case 'steps':
            return (
              <ol key={index} className="space-y-3">
                {block.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex gap-4 rounded-lg border border-border bg-surface/70 p-4 sm:p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/15 font-display text-sm font-bold text-primary"
                    >
                      {itemIndex + 1}
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/80 sm:text-[0.95rem]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )
          case 'tip':
          case 'warning':
          case 'note':
            return <Callout key={index} tone={block.type} title={block.title} text={block.text} />
          case 'table':
            return <DataTable key={index} headers={block.headers} rows={block.rows} caption={block.caption} />
          case 'quote':
            return (
              <blockquote key={index} className="border-l-2 border-primary pl-4">
                <p className="text-pretty font-display text-lg leading-snug text-foreground">{block.text}</p>
                {block.cite && <cite className="mt-2 block text-sm text-muted-foreground">{block.cite}</cite>}
              </blockquote>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
