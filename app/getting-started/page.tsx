import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { PageHeader } from '@/components/page-header'
import { articlesBySlug, getArticlesByCategory } from '@/content'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: "Getting Started – Lagos Life Beginner's Guide",
  description:
    'New to Lagos Life? Start here: create an account, build your Sim, pick a starter home, learn the six needs, get your first job and save your first Game Naira.',
  alternates: { canonical: '/getting-started' },
}

const journey = [
  {
    title: 'What is Lagos Life?',
    body: 'A free multiplayer life sim set in Lagos, Abuja and Port Harcourt. Read the overview before you sign up.',
    href: '/guides/what-is-lagos-life',
  },
  {
    title: 'How to start playing',
    body: 'Account, Sim creation, starter home, the screen and your first job — the exact steps.',
    href: '/guides/how-to-start-playing',
  },
  {
    title: 'The complete beginner guide',
    body: 'The daily loop, first shift, first savings and a seven-day checklist in one long read.',
    href: '/guides/getting-started',
  },
  {
    title: 'Manage your daily needs',
    body: 'Hunger, Energy, Fun, Social, Hygiene and Bladder: decay rates, warnings and cheap fixes.',
    href: '/guides/daily-needs',
  },
  {
    title: 'Get your first job',
    body: 'How Phone → Jobs works, which careers hire with no skill, and how to finish a shift.',
    href: '/guides/jobs-and-careers-explained',
  },
  {
    title: 'Make your first money',
    body: 'Shifts, Today’s Hustle, the gem hunt, savings and bonds — ranked for a new player.',
    href: '/guides/how-to-make-money',
  },
]

const curriculum = [
  { label: 'What is Lagos Life?', href: '/guides/what-is-lagos-life' },
  { label: 'How to access the game', href: '/guides/how-to-start-playing' },
  { label: 'How to create an account', href: '/guides/how-to-start-playing' },
  { label: 'Character creation', href: '/guides/character-creation' },
  { label: 'Character customization', href: '/guides/character-creation' },
  { label: 'Starting backgrounds', href: '/guides/character-creation' },
  { label: 'Personality traits', href: '/guides/personality-traits' },
  { label: 'Lifetime dreams', href: '/guides/lifetime-dreams' },
  { label: 'Understanding the game interface', href: '/guides/how-to-start-playing' },
  { label: 'Navigating the virtual city', href: '/guides/getting-around-lagos' },
  { label: 'Understanding the in-game phone', href: '/guides/gameplay-features' },
  { label: 'Managing daily activities', href: '/guides/daily-needs' },
  { label: 'Understanding character needs', href: '/guides/daily-needs' },
  { label: 'Getting your first job', href: '/guides/jobs-and-careers-explained' },
  { label: 'Completing work shifts', href: '/guides/jobs-and-careers-explained' },
  { label: 'Managing expenses', href: '/guides/avoid-running-out-of-money' },
  { label: 'Building your first savings', href: '/guides/savings-bonds-and-lapo' },
  { label: 'Common beginner mistakes', href: '/guides/beginner-mistakes' },
]

const starterHomes = [
  ['Mushin face-me-I-face-you', '₦16,000', '₦2,400'],
  ['Yaba self-contain', '₦36,000', '₦6,000'],
  ['Lekki mini-flat (Nepo only)', '₦104,000', '₦17,000'],
  ['UNILAG student start', '₦14,000 + ₦3,000 weekly allowance', '₦1,200 bunk'],
]

const freeStartCareers = [
  ['Ride-hailing', '₦18,900 – ₦63,000', 'Mon–Sat'],
  ['Tech', '₦17,800 – ₦76,500', 'Mon–Fri'],
  ['Airport Staff', '₦15,600 – ₦54,000', '5 days'],
  ['Trading', '₦14,900 – ₦63,000', 'Mon–Sat'],
  ['Hairstyling', '₦13,300 – ₦67,500', 'Mon–Sat'],
  ['Chef', '₦13,300 – ₦70,500', 'Mon–Sat'],
]

export default function GettingStartedPage() {
  const beginnerGuides = getArticlesByCategory('beginner')
  const nextSteps = ['how-to-make-money', 'character-creation', 'tips-and-tricks', 'how-to-improve-your-career']
    .map((slug) => articlesBySlug[slug])
    .filter(Boolean)

  return (
    <>
      <PageHeader
        kicker="Getting started"
        title="Start your Lagos Life journey"
        description="Everything a new player needs in the right order: your account, your Sim, your first home, your first job and your first savings — with the verified numbers."
        crumbs={[{ label: 'Getting Started' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/guides/getting-started"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Read the complete beginner&apos;s guide
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={siteConfig.officialSite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Play the official game
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </PageHeader>

      <section className="wrap py-12 sm:py-16" aria-labelledby="journey-heading">
        <p className="kicker text-primary">Your first steps</p>
        <h2 id="journey-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          Six guides, in this order
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <li key={step.href + step.title}>
              <Link
                href={step.href}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 card-lift"
              >
                <span className="kicker flex items-center gap-2 text-muted-foreground">
                  Step {index + 1}
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                </span>
                <span className="mt-3 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {step.title}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{step.body}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  Open guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-surface/60 py-12 sm:py-16" aria-labelledby="curriculum-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="kicker text-primary">Beginner curriculum</p>
            <h2 id="curriculum-heading" className="mt-2 text-balance font-display text-3xl font-bold sm:text-4xl">
              Everything you need to learn to play
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              These are the eighteen topics a new player has to get comfortable with. Each one links to the
              guide or section where we cover it in plain English, with the numbers from the official wiki.
            </p>
            <div className="mt-6 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
              <p className="font-display font-semibold text-foreground">How to use this page</p>
              <p className="mt-2">
                Read the six guides above in order, then use this curriculum as a checklist. If a topic feels
                unclear, tap it — most open straight to the section you need.
              </p>
            </div>
          </div>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {curriculum.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group flex items-start gap-2.5 rounded-md px-2 py-2 text-sm text-foreground/85 transition-colors hover:bg-card hover:text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="group-hover:underline">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16" aria-labelledby="cheatsheet-heading">
        <p className="kicker text-primary">Cheat sheet</p>
        <h2 id="cheatsheet-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          The three numbers you need on day one
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h3 className="font-display text-lg font-semibold">Starter homes, cash and rent</h3>
              <p className="mt-1 text-sm text-muted-foreground">Rent is due every Saturday at 9 AM.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-surface">
                  <tr>
                    {['Home', 'Starting cash', 'Rent a week'].map((heading) => (
                      <th key={heading} scope="col" className="border-b border-border px-5 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {starterHomes.map((row) => (
                    <tr key={row[0]} className="even:bg-background/40">
                      <th scope="row" className="border-b border-border/60 px-5 py-3 font-medium text-foreground">{row[0]}</th>
                      <td className="border-b border-border/60 px-5 py-3 text-foreground/80">{row[1]}</td>
                      <td className="border-b border-border/60 px-5 py-3 text-foreground/80">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h3 className="font-display text-lg font-semibold">Careers that hire without a skill</h3>
              <p className="mt-1 text-sm text-muted-foreground">A sample of the no-requirement careers in Phone → Jobs.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-surface">
                  <tr>
                    {['Career', 'Pay per shift', 'Work days'].map((heading) => (
                      <th key={heading} scope="col" className="border-b border-border px-5 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {freeStartCareers.map((row) => (
                    <tr key={row[0]} className="even:bg-background/40">
                      <th scope="row" className="border-b border-border/60 px-5 py-3 font-medium text-foreground">{row[0]}</th>
                      <td className="border-b border-border/60 px-5 py-3 text-foreground/80">{row[1]}</td>
                      <td className="border-b border-border/60 px-5 py-3 text-foreground/80">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pb-8" aria-labelledby="beginner-guides-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker text-primary">Beginner library</p>
            <h2 id="beginner-guides-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Every beginner guide
            </h2>
          </div>
          <Link href="/guides?category=beginner" className="text-sm font-semibold text-primary hover:text-gold">
            See in the library →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beginnerGuides.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="wrap py-12 sm:py-16" aria-labelledby="next-heading">
        <p className="kicker text-primary">When you are ready</p>
        <h2 id="next-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          What to read next
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {nextSteps.map((article) =>
            article ? <ArticleCard key={article.slug} article={article} variant="compact" /> : null,
          )}
        </div>
      </section>
    </>
  )
}
