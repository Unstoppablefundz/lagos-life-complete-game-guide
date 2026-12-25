import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'

export type AccordionItem = {
  id?: string
  question: string
  answer: string
  links?: { label: string; href: string }[]
}

export function FaqAccordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <div className={`divide-y divide-border overflow-hidden rounded-xl border border-border bg-card ${className ?? ''}`}>
      {items.map((item, index) => (
        <details key={item.id ?? `${item.question}-${index}`} id={item.id} className="group scroll-mt-28">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-accent/50 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <span className="text-pretty font-display text-base font-medium text-foreground sm:text-lg">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-border bg-background text-primary transition-transform duration-200 group-open:rotate-45 group-open:border-primary"
            >
              <Plus className="size-3.5" />
            </span>
          </summary>
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">{item.answer}</p>
            {item.links && item.links.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {item.links.map((link) =>
                  link.href.startsWith('http') ? (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-gold"
                      >
                        {link.label}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-gold"
                      >
                        {link.label}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
