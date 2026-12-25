import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Briefcase, CalendarDays, Info, MapPin, Wallet } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { VerificationBadge } from '@/components/verification-badge'
import { articlesBySlug } from '@/content'
import { formatNaira, jobs, jobsBySlug } from '@/content/jobs'
import { locationsBySlug } from '@/content/locations'
import { absoluteUrl, siteConfig } from '@/lib/site'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const job = jobsBySlug[slug]
  if (!job) return {}

  const path = `/jobs-and-careers/${job.slug}`
  const description = `${job.title} at ${job.workplace} (${job.city}) in Lagos Life: ${formatNaira(job.payMin)}–${formatNaira(job.payMax)} a shift, work days ${job.days.join(', ')}${job.skillsRequired ? `, needs ${job.skillsRequired.join(' or ')}` : ', no skill requirement'}.`
  return {
    title: `${job.title} Career in Lagos Life – Pay, Requirements & Workplace`,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${job.title} – Lagos Life Career Guide`, description },
  }
}

function careerDescription(job: (typeof jobs)[number]) {
  const requirement = job.skillsRequired?.length
    ? `To be hired you need ${job.skillsRequired.join(' or ')}; build the skill before you apply, because the game checks it at the application screen.`
    : 'There is no skill requirement, so you can apply straight away and start on the next available work day.'
  return `${job.title} is one of the ${jobs.length} careers in Lagos Life. It is based at ${job.workplace} in ${job.city}, and it works ${job.days.join(', ')}. ${requirement} A shift lasts 60 real minutes, with one shift on each work day, and pay runs from ${formatNaira(job.payMin)} at the entry grade to ${formatNaira(job.payMax)} at the top grade.`
}

export default async function CareerPage({ params }: PageProps) {
  const { slug } = await params
  const job = jobsBySlug[slug]
  if (!job) notFound()

  const workplace = job.locationSlug ? locationsBySlug[job.locationSlug] : undefined
  const relatedGuides = (job.relatedGuides ?? ['jobs-and-careers-explained'])
    .map((guideSlug) => articlesBySlug[guideSlug])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
  const sameCareer = jobs.filter((other) => other.title === job.title && other.slug !== job.slug)

  const description = careerDescription(job)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${job.title} Career in Lagos Life – Pay, Requirements & Workplace`,
          description,
          articleSection: 'Jobs & Careers',
          image: [absoluteUrl('/images/thumb-jobs.webp')],
          dateModified: '2026-12-25',
          author: { '@type': 'Organization', name: 'Lagos Life Guide editorial team' },
          publisher: { '@type': 'Organization', name: 'Lagos Life – The Complete Game Guide', url: absoluteUrl('/') },
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/jobs-and-careers/${job.slug}`) },
        }}
      />

      <div className="border-b border-border bg-surface/60">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs
            items={[
              { label: 'Jobs & Careers', href: '/jobs-and-careers' },
              { label: `${job.title} (${job.city})` },
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {job.city}
            </span>
            <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Career
            </span>
            <VerificationBadge />
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {job.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            {job.workplace} · {job.days.join(', ')}
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-3">
            <div>
              <p className="kicker text-muted-foreground">Pay per shift</p>
              <p className="mt-1 font-display text-2xl font-bold text-primary sm:text-3xl">
                {formatNaira(job.payMin)} – {formatNaira(job.payMax)}
              </p>
            </div>
            <div>
              <p className="kicker text-muted-foreground">Requirement</p>
              <p className="mt-1 font-display text-xl font-semibold text-foreground">
                {job.skillsRequired?.join(' or ') ?? 'None'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="min-w-0 max-w-[46rem]">
          <p className="text-pretty text-base leading-relaxed text-foreground/85">{description}</p>

          {job.notes && (
            <aside className="mt-6 rounded-lg border border-primary/35 bg-primary/[0.07] p-5 text-sm leading-relaxed text-foreground/85">
              <span className="font-semibold text-foreground">Good to know: </span>
              {job.notes}
            </aside>
          )}

          <section className="mt-10" aria-labelledby="how-to-apply">
            <h2 id="how-to-apply" className="font-display text-2xl font-bold">
              How to get the {job.title} job
            </h2>
            <ol className="mt-5 space-y-3">
              {[
                {
                  title: 'Open Phone → Jobs',
                  body: 'Each career card shows its pay per shift, work days and any skill requirement.',
                },
                {
                  title: job.skillsRequired?.length ? `Reach ${job.skillsRequired.join(' or ')}` : 'Apply straight away',
                  body: job.skillsRequired?.length
                    ? 'Train the skill at home or at a venue, then come back. The game checks the skill when you tap Apply.'
                    : 'No skill is required, so tap Apply. The button tells you whether you can start today, tomorrow or Monday.',
                },
                {
                  title: 'Go to work on a work day',
                  body: `Between 6 AM and 10 PM, tap Go to work, choose your ride and pick a work style. Complete each task within 2 minutes.`,
                },
                {
                  title: 'Turn on automatic work',
                  body: 'Tick “Go automatically” and your Sim heads to work at shift time if nothing else is queued.',
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-lg border border-border bg-surface/70 p-4 sm:p-5">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/15 font-display text-sm font-bold text-primary"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-foreground">{step.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10" aria-labelledby="pay-growth">
            <h2 id="pay-growth" className="font-display text-2xl font-bold">
              How {job.title} pay grows
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground/85">
              Each rank in the {job.title} ladder has grades I–IV, and each grade is worth 5% more pay. You move
              up a grade after a shift ends at 100% performance once you have worked enough shifts at your grade.
              Higher ranks also ask for a skill level (usually 1, 3, 5 or 7), Rep levels and 14 or 21 days in
              grade; the top post needs a board interview, which you can retry after 3 days.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <caption className="sr-only">Pay boosters that stack on top of {job.title} shift pay</caption>
                <thead className="bg-surface">
                  <tr>
                    {['Booster', 'Effect'].map((heading) => (
                      <th key={heading} scope="col" className="border-b border-border px-4 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Employee of the shift', '+15% pay for winning 4 tasks in a shift'],
                    ['Degree', 'Up to +20%, plus 5% if the degree is related to the career'],
                    ['Short-course certificate', '+15% performance in its career'],
                    ['Master’s and PhD', '+5% each to every shift'],
                    ['Hustler trait', '+20% work performance'],
                  ].map((row) => (
                    <tr key={row[0]} className="even:bg-background/40">
                      <th scope="row" className="border-b border-border/60 px-4 py-3 font-medium text-foreground">{row[0]}</th>
                      <td className="border-b border-border/60 px-4 py-3 text-foreground/80">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Income tax is taken off after the weekly allowance: the first ₦1m a week is tax-free, then a flat 7%.
            </p>
          </section>

          {sameCareer.length > 0 && (
            <section className="mt-10 rounded-xl border border-border bg-card p-5" aria-labelledby="other-cities">
              <h2 id="other-cities" className="font-display text-xl font-semibold">
                Same career in another city
              </h2>
              <ul className="mt-4 grid gap-2">
                {sameCareer.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/jobs-and-careers/${other.slug}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background px-4 py-3 text-sm transition-colors hover:border-primary/60"
                    >
                      <span className="font-medium text-foreground">
                        {other.title} · {other.city}
                      </span>
                      <span className="text-muted-foreground">
                        {formatNaira(other.payMin)} – {formatNaira(other.payMax)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relatedGuides.length > 0 && (
            <section className="mt-12 border-t border-border pt-8" aria-labelledby="career-guides">
              <h2 id="career-guides" className="font-display text-2xl font-bold">
                Related guides
              </h2>
              <div className="mt-6 grid gap-4">
                {relatedGuides.map((article) => (
                  <ArticleCard key={article.slug} article={article} variant="compact" />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="kicker text-primary">Career facts</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden="true" /> City
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">{job.city}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <Briefcase className="size-3.5" aria-hidden="true" /> Workplace
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {workplace ? (
                    <Link href={`/locations/${workplace.slug}`} className="hover:text-primary">
                      {job.workplace}
                    </Link>
                  ) : (
                    job.workplace
                  )}
                  {workplace && (
                    <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                      {workplace.area} · {workplace.hours}
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-3.5" aria-hidden="true" /> Work days
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">{job.days.join(', ')}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <Wallet className="size-3.5" aria-hidden="true" /> Pay per shift
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {formatNaira(job.payMin)} – {formatNaira(job.payMax)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Requirement</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {job.skillsRequired?.join(' or ') ?? 'None'}
                </dd>
              </div>
            </dl>
            <Link
              href="/jobs-and-careers#career-explorer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"
            >
              Compare all careers
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 text-sm">
            <p className="flex items-center gap-2 font-display font-semibold text-foreground">
              <Info className="size-4 text-primary" aria-hidden="true" />
              Verified source
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Pay, workplace, work days and requirements come from the official wiki’s Every career list for
              build {siteConfig.gameBuild}, checked {siteConfig.verifiedAt}.
            </p>
            <a
              href={`${siteConfig.officialWiki}/jobs`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-medium text-primary hover:text-gold"
            >
              Open the official careers list
            </a>
          </div>
        </aside>
      </div>
    </>
  )
}
