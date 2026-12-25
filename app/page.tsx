import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  Map,
  MapPin,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { CategoryCard } from '@/components/category-card'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd, organizationSchema, websiteSchema } from '@/components/json-ld'
import { SectionHeading } from '@/components/section-heading'
import { categories } from '@/content/categories'
import { featuredFaqs } from '@/content/faqs'
import { getFeaturedArticles } from '@/content'
import { updatesSorted } from '@/content/updates'
import { formatShortDate } from '@/lib/format'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: {
    absolute: 'Lagos Life – The Complete Game Guide | Guides, Jobs, Locations & Tips',
  },
  description:
    'Everything you need to know about Lagos Life. Beginner tutorials, money and career strategies, all 35 careers, a searchable location directory, character traits, businesses, updates and FAQs — checked against the official game wiki.',
  alternates: { canonical: '/' },
}

const firstFiveSteps = [
  {
    title: 'Make your account',
    body: 'Sign up with an email, username and date of birth. Free, and you must be 13+.',
    href: '/guides/how-to-start-playing',
  },
  {
    title: 'Create your Sim',
    body: 'Look, two personality traits, a lifetime dream, the birth lottery and a starter home.',
    href: '/guides/character-creation',
  },
  {
    title: 'Keep your six needs up',
    body: 'Hunger, Energy, Fun, Social, Hygiene and Bladder drop in real time.',
    href: '/guides/daily-needs',
  },
  {
    title: 'Get a job',
    body: 'Phone → Jobs → Apply. A career pays per shift, one shift on each work day.',
    href: '/guides/jobs-and-careers-explained',
  },
  {
    title: 'Go out into Lagos',
    body: 'Open the map, pick a place and pick your ride — danfo, keke, okada, cab or on foot.',
    href: '/guides/getting-around-lagos',
  },
]

const glanceFacts = [
  { label: 'Category', value: 'Free multiplayer life simulation and social game' },
  { label: 'Developer', value: 'Vatar World Nigeria Limited, Lagos, Nigeria' },
  { label: 'Platforms', value: 'Web browser at lagoslife.app, plus Vatar on Android and iPhone' },
  { label: 'Price', value: 'Free to play, with optional in-game purchases and ads' },
  { label: 'Cities', value: 'Lagos, Abuja and Port Harcourt in the official wiki' },
  { label: 'Players', value: 'Online multiplayer with a shared, persistent city' },
  { label: 'Currency', value: 'Game Naira (₦) — fictional, never cashable' },
]

export default function HomePage() {
  const featured = getFeaturedArticles(6)
  const latestUpdates = updatesSorted.slice(0, 3)

  return (
    <>
      <JsonLd data={[websiteSchema(), organizationSchema()]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <Image
          src="/images/hero-lagos.webp"
          alt="Illustration of Lagos at dusk: the Third Mainland Bridge, yellow danfos and the city skyline lit in amber."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/25"
        />

        <div className="wrap relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.35fr_0.9fr] lg:items-center lg:py-28">
          <div className="animate-rise">
            <p className="kicker inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-primary">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Your ultimate Lagos Life resource
            </p>

            <h1 className="mt-6 text-balance font-display font-bold tracking-tight">
              <span className="block text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">LAGOS LIFE</span>
              <span className="text-gradient-gold mt-2 block text-2xl leading-tight sm:text-3xl lg:text-[2.6rem]">
                THE COMPLETE GAME GUIDE
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-display text-lg font-medium text-foreground sm:text-xl">
              Explore the City. Build Your Wealth. Master the Game.
            </p>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              Discover everything you need to know about Lagos Life. Learn how to earn money, explore
              locations, understand careers, build businesses and master the strategies that help you
              progress through the game.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/guides"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold tracking-wide text-primary-foreground uppercase transition-colors hover:bg-primary/90"
              >
                Explore game guides
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/getting-started"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-background/70 px-6 text-sm font-bold tracking-wide text-foreground uppercase backdrop-blur transition-colors hover:border-primary hover:text-primary"
              >
                Start here
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="size-3.5 text-primary" aria-hidden="true" />
                Checked against the official wiki
              </span>
              <span>Handbook v{siteConfig.handbookVersion}</span>
              <span>Verified {siteConfig.verifiedAt}</span>
              <span>Independent fan resource</span>
            </div>
          </div>

          <aside className="rounded-2xl border border-border/90 bg-surface/90 p-6 shadow-2xl backdrop-blur-md sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="kicker text-primary">Start here in 5 steps</h2>
              <span className="kicker text-muted-foreground">Official order</span>
            </div>
            <ol className="mt-5 space-y-1">
              {firstFiveSteps.map((step, index) => (
                <li key={step.title}>
                  <Link
                    href={step.href}
                    className="group flex gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-accent/70"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md border border-border bg-background font-display text-sm font-bold text-primary"
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                        {step.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{step.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href="/guides/getting-started"
              className="mt-4 flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Read the complete beginner&apos;s guide
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* Game overview */}
      <section aria-labelledby="overview-heading" className="wrap py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              kicker="Game overview"
              title="What is Lagos Life?"
              description="A free online life game set in real African cities. You make a character, find a home, get a job, drive and ride around town, shop, run a business, make friends and take part in events with other players."
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Lagos Life started in Lagos and is now part of{' '}
                <strong className="font-semibold text-foreground">Vatar</strong>, which also covers Port
                Harcourt, Abuja, Accra, Kumasi and Tema. It plays like a life simulation with a shared city:
                six needs drain in real time, careers pay per 60-minute shift, and real players run
                businesses, hold city jobs, vote for a governor and visit each other&apos;s homes.
              </p>
              <p>
                The official wiki documents <strong className="font-semibold text-foreground">35 careers</strong>,{' '}
                <strong className="font-semibold text-foreground">188 places</strong> and 85 guides for the
                Nigerian cities. Everything on this site is checked against that handbook and marked with the
                date we last verified it.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={siteConfig.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-primary/60 bg-primary/10 px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Visit the official game
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/guides/what-is-lagos-life"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                Read the full game overview
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-3 border-b border-border px-6 py-4">
              <BookOpen className="size-4 text-primary" aria-hidden="true" />
              <h2 id="overview-heading" className="font-display text-lg font-semibold">
                Game at a glance
              </h2>
            </div>
            <dl className="divide-y divide-border/70">
              {glanceFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="kicker pt-0.5 text-muted-foreground">{fact.label}</dt>
                  <dd className="text-sm leading-relaxed text-foreground/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-border px-6 py-3 text-xs leading-relaxed text-muted-foreground">
              Verified 25 December 2026 against the official About page and Lagos Life Wiki. lagoslife.app
              currently redirects to vatarverse.com.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading" className="border-y border-border bg-surface/60 py-16 sm:py-20">
        <div className="wrap">
          <SectionHeading
            kicker="Explore the guide"
            title="Everything in Lagos Life, in one place"
            description="Eight sections covering the whole game, from your first account to your first business empire."
            href="/guides"
            linkLabel="Browse all guides"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured guides */}
      <section aria-labelledby="featured-heading" className="wrap py-16 sm:py-20">
        <SectionHeading
          kicker="Editor's picks"
          title="Popular Lagos Life guides"
          description="The six guides players open most, each verified against the current game build."
          href="/guides"
          linkLabel="See all guides"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((article, index) => (
            <ArticleCard key={article.slug} article={article} priority={index < 2} />
          ))}
        </div>
      </section>

      {/* Latest updates */}
      <section aria-labelledby="updates-heading" className="border-y border-border bg-surface/60 py-16 sm:py-20">
        <div className="wrap">
          <SectionHeading
            kicker="Latest updates"
            title="What changed in Lagos Life"
            description="New features, gameplay changes and handbook updates, newest first from the official team feed."
            href="/updates"
            linkLabel="All updates"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {latestUpdates.map((update) => (
              <article
                key={update.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card card-lift"
              >
                <Link
                  href={`/updates/${update.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-background"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={update.image}
                    alt={update.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                      {update.category}
                    </span>
                    <time dateTime={update.publishedAt}>{formatShortDate(update.publishedAt)}</time>
                  </div>
                  <h3 className="mt-3 text-pretty font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                    <Link href={`/updates/${update.slug}`}>{update.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{update.summary}</p>
                  <Link
                    href={`/updates/${update.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"
                  >
                    Read more
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner band */}
      <section aria-labelledby="beginner-heading" className="wrap py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="relative z-10 p-8 sm:p-10 lg:p-12">
              <p className="kicker flex items-center gap-2 text-primary">
                <span className="h-px w-6 bg-primary" aria-hidden="true" />
                Brand new to the city?
              </p>
              <h2
                id="beginner-heading"
                className="mt-3 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                New to Lagos Life?
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                Start your journey with our complete beginner&apos;s guide. Learn the basics, understand the
                game interface and discover how to make your first progress — from your first account to your
                first savings and your first real pay rise.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  'Account and Sim creation, step by step',
                  'How the six needs and mood work',
                  'Getting hired and finishing your first shift',
                  'Rent, savings, bonds and LAPO explained',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/guides/getting-started"
                className="group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold tracking-wide text-primary-foreground uppercase transition-colors hover:bg-primary/90"
              >
                Read the beginner&apos;s guide
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative min-h-64 lg:min-h-full">
              <Image
                src="/images/thumb-beginner.webp"
                alt="Illustration of a new Lagos Life player on their bed at night in a small Yaba room, looking at a glowing phone."
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-card via-card/40 to-transparent lg:bg-gradient-to-r"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section aria-labelledby="faq-heading" className="wrap pb-16 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              kicker="FAQ"
              title="Questions players ask most"
              description="Short, verified answers about the game, money, jobs and accounts. The full FAQ covers six categories and dozens of questions."
            />
            <div className="mt-6 grid gap-3">
              <Link
                href="/faq"
                className="group inline-flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Read the complete FAQ
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Users className="size-4 text-primary" aria-hidden="true" />
                  35 careers
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  188 places
                </span>
                <span className="flex items-center gap-2">
                  <Building2 className="size-4 text-primary" aria-hidden="true" />
                  Businesses &amp; property
                </span>
                <span className="flex items-center gap-2">
                  <Smartphone className="size-4 text-primary" aria-hidden="true" />
                  Browser, Android, iPhone
                </span>
                <span className="flex items-center gap-2">
                  <Map className="size-4 text-primary" aria-hidden="true" />
                  Lagos · Abuja · Port Harcourt
                </span>
              </div>
            </div>
          </div>
          <FaqAccordion items={featuredFaqs.slice(0, 6)} />
        </div>
      </section>
    </>
  )
}
