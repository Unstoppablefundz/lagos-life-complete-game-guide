import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { JobsExplorer } from '@/components/jobs-explorer'
import { PageHeader } from '@/components/page-header'
import { JsonLd } from '@/components/json-ld'
import { allArticles } from '@/content'
import { jobs } from '@/content/jobs'
import { siteConfig } from '@/lib/site'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Lagos Life Jobs & Careers – All 35 Careers, Salaries & How to Get Hired',
  description:
    'Every Lagos Life career with workplace, work days, pay range and requirements. Compare all 35 careers in Lagos, Abuja and Port Harcourt, plus money-making guides and pay rules.',
  alternates: { canonical: '/jobs-and-careers' },
}

const payRules = [
  {
    title: 'One shift a day, 60 minutes each',
    body: 'A career pays per shift with one shift on each work day. On a work day you can go to work between 6 AM and 10 PM.',
  },
  {
    title: 'Win 4 tasks: +15% pay',
    body: 'Complete each pop-up task within 2 minutes. Winning 4 tasks in a shift earns Employee of the shift and a 15% pay bonus.',
  },
  {
    title: 'Degrees and courses stack',
    body: 'A degree adds up to 20% (+5% if related), a Master’s and PhD add 5% each, and a UNILAG short course adds 15% performance in its career.',
  },
  {
    title: 'Tax comes off each payday',
    body: 'The first ₦1m a week is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed.',
  },
  {
    title: 'Each grade is worth 5%',
    body: 'Every rank has grades I–IV. You move up a grade after a shift ends at 100% performance once you have worked enough shifts at your grade.',
  },
  {
    title: 'No penalties, no firing',
    body: 'There is no penalty for being late or missing shifts, and you cannot be fired. Clocking in within 90 minutes of your start time gives +3 performance.',
  },
]

export default function JobsPage() {
  const guides = allArticles
    .filter((article) => article.category === 'jobs' || article.category === 'money')
    .slice()
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

  const salaryMin = Math.min(...jobs.map((job) => job.payMin))
  const salaryMax = Math.max(...jobs.map((job) => job.payMax))

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Lagos Life Jobs and Careers',
          description:
            'All 35 Lagos Life careers with workplace, work days, pay range and requirements, plus money-making guides.',
          url: absoluteUrl('/jobs-and-careers'),
          about: { '@type': 'Thing', name: 'Lagos Life careers' },
        }}
      />

      <PageHeader
        kicker="Jobs & money"
        title="Jobs, careers and money-making in Lagos Life"
        description="Compare all 35 careers across Lagos, Abuja and Port Harcourt — pay per shift, work days, workplaces and hiring requirements — then learn how to turn shift pay into lasting wealth."
        crumbs={[{ label: 'Jobs & Careers' }]}
      >
        <div className="flex flex-wrap gap-2" role="navigation" aria-label="On this page">
          <a
            href="#career-explorer"
            className="rounded-full border border-primary bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Career explorer
          </a>
          <a
            href="#pay-rules"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Pay rules
          </a>
          <a
            href="#money-guides"
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Money & career guides
          </a>
        </div>
      </PageHeader>

      <section id="career-explorer" className="wrap scroll-mt-28 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker text-primary">Searchable job comparison</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Career explorer</h2>
            <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              {jobs.length} careers, pay from ₦{salaryMin.toLocaleString('en-NG')} to ₦
              {salaryMax.toLocaleString('en-NG')} a shift. Filter by city, requirement or keyword.
            </p>
          </div>
          <a
            href={`${siteConfig.officialWiki}/jobs`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-gold"
          >
            Official careers list
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-8">
          <JobsExplorer jobs={jobs} />
        </div>
      </section>

      <section id="pay-rules" className="scroll-mt-28 border-y border-border bg-surface/60 py-12 sm:py-16">
        <div className="wrap">
          <p className="kicker text-primary">How pay works</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Six rules that decide your pay</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {payRules.map((rule) => (
              <div key={rule.title} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-display text-lg font-semibold text-foreground">{rule.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{rule.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link
              href="/guides/jobs-and-careers-explained"
              className="font-semibold text-primary hover:text-gold"
            >
              Jobs and careers explained →
            </Link>
            <Link href="/guides/job-promotions-and-ranks" className="font-semibold text-primary hover:text-gold">
              Promotions, grades and ranks →
            </Link>
            <Link href="/guides/school-and-skills" className="font-semibold text-primary hover:text-gold">
              Degrees, courses and skills →
            </Link>
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Pay ranges above are the entry-grade to top-grade figures published in the official wiki’s Every
            career list for build {siteConfig.gameBuild} (checked {siteConfig.verifiedAt}). Exact pay in-game
            also depends on your grade, degree, bonuses and tax.
          </p>
        </div>
      </section>

      <section id="money-guides" className="wrap scroll-mt-28 py-12 sm:py-16">
        <p className="kicker text-primary">Money & career guides</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Learn how to earn more</h2>
        <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          From your first application to your first million — the guides below cover jobs, promotions, study,
          the wallet, the bank and the wider game economy.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  )
}
