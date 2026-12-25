import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd, faqSchema } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { faqGroups, faqs } from '@/content/faqs'

export const metadata: Metadata = {
  title: 'Lagos Life FAQ – Answers About Gameplay, Money, Jobs & Accounts',
  description:
    'Frequently asked questions about Lagos Life: what the game is, how to play, characters, Game Naira, jobs, businesses, gameplay, safety and support — with links to full guides.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs.map((faq) => ({ question: faq.question, answer: faq.answer })))} />

      <PageHeader
        kicker="FAQ database"
        title="Lagos Life frequently asked questions"
        description="Every question we get asked, grouped into six categories and answered from the official handbook. Tap a question to open the answer and the guides behind it."
        crumbs={[{ label: 'FAQ' }]}
      >
        <nav aria-label="FAQ categories" className="flex flex-wrap gap-2">
          {faqGroups.map((group) => (
            <a
              key={group.slug}
              href={`#${group.slug}`}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            >
              {group.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="wrap py-10 sm:py-14">
        <div className="grid gap-12 lg:gap-16">
          {faqGroups.map((group) => {
            const items = faqs.filter((faq) => faq.group === group.slug)
            return (
              <section key={group.slug} id={group.slug} className="scroll-mt-28" aria-labelledby={`${group.slug}-heading`}>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="kicker text-primary">
                      {items.length} {items.length === 1 ? 'question' : 'questions'}
                    </p>
                    <h2 id={`${group.slug}-heading`} className="mt-2 font-display text-3xl font-bold">
                      {group.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {group.description}
                    </p>
                  </div>
                </div>
                <FaqAccordion
                  className="mt-6"
                  items={items.map((faq) => ({
                    id: faq.id,
                    question: faq.question,
                    answer: faq.answer,
                    links: faq.links,
                  }))}
                />
              </section>
            )
          })}
        </div>

        <section className="mt-16 rounded-2xl border border-primary/30 bg-card p-8 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="kicker text-primary">Still stuck?</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Search the whole guide, or contact the developers
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Account, payment and technical problems can only be solved by the official support team. For
                everything else, our search covers guides, careers, locations, characters, businesses, updates
                and FAQs.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:w-52">
              <Link
                href="/search"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Search the guide
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
