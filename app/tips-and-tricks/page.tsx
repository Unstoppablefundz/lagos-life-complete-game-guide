import type { Metadata } from 'next'
import Link from 'next/link'
import { Lightbulb } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { PageHeader } from '@/components/page-header'
import { getArticlesByCategory } from '@/content'

export const metadata: Metadata = {
  title: 'Lagos Life Tips and Tricks – Verified Strategies for Every Player',
  description:
    'Verified Lagos Life tips and tricks: beginner advice, money habits, career boosters, business timing and advanced strategies — all based on official game mechanics.',
  alternates: { canonical: '/tips-and-tricks' },
}

const quickWins = [
  {
    text: 'Clock in within 90 minutes of your shift start for Early bird (+3 performance).',
    href: '/guides/jobs-and-careers-explained',
  },
  {
    text: 'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus.',
    href: '/guides/job-promotions-and-ranks',
  },
  {
    text: 'Keep your mood above 40 and every skill grows 15% faster.',
    href: '/guides/daily-needs',
  },
  {
    text: 'Claim Today’s Hustle daily — all three missions pay a ₦15,000, 2 blessings and 80 Rep bonus.',
    href: '/guides/how-to-make-money',
  },
  {
    text: 'Save excess cash in Naija Reserve Bank: 0.5% a week and it cannot be robbed.',
    href: '/guides/savings-bonds-and-lapo',
  },
  {
    text: 'Buy land during a Market Rally, not a CBN Rate Hike.',
    href: '/guides/property-investment',
  },
  {
    text: 'Cash out your company till every session — till money is not in your wallet.',
    href: '/guides/how-to-start-a-business',
  },
  {
    text: 'Sleep, eat and use the toilet before logging off: the game catches up for 12 hours.',
    href: '/guides/beginner-mistakes',
  },
]

export default function TipsPage() {
  const tips = getArticlesByCategory('tips').slice().sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
  const [lead, ...rest] = tips

  return (
    <>
      <PageHeader
        kicker="Tips & tricks"
        title="Play smarter, not longer"
        description="Practical strategies drawn only from verified game mechanics — the habits, timings and multipliers that make the biggest difference in Lagos Life."
        crumbs={[{ label: 'Tips & Tricks' }]}
      />

      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          {lead ? <ArticleCard article={lead} priority headingLevel="h2" /> : null}

          <div className="rounded-xl border border-border bg-card p-6">
            <p className="kicker flex items-center gap-2 text-primary">
              <Lightbulb className="size-3.5" aria-hidden="true" />
              Quick wins
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">Eight tips you can use today</h2>
            <ul className="mt-5 divide-y divide-border/70">
              {quickWins.map((win) => (
                <li key={win.text} className="py-3">
                  <Link
                    href={win.href}
                    className="text-sm leading-relaxed text-foreground/85 transition-colors hover:text-primary"
                  >
                    {win.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {rest.length > 0 && (
          <div className="mt-14">
            <p className="kicker text-primary">Strategy library</p>
            <h2 className="mt-2 font-display text-3xl font-bold">More tips and strategy guides</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
