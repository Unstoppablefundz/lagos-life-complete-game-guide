import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Clock, Info, Lightbulb, MapPin, Sparkles, Users } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { VerificationBadge } from '@/components/verification-badge'
import { articlesBySlug } from '@/content'
import { formatNaira, jobsBySlug } from '@/content/jobs'
import { locations, locationsBySlug } from '@/content/locations'
import { locationImage, locationImageAlt } from '@/lib/images'
import { absoluteUrl, siteConfig } from '@/lib/site'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const location = locationsBySlug[slug]
  if (!location) return {}

  const path = `/locations/${location.slug}`
  const description = `${location.name} in ${location.area}, ${location.city}: ${location.category}, open ${location.hours}. ${location.description}`.slice(0, 158)
  return {
    title: `${location.name} – Lagos Life Location Guide (${location.city})`,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${location.name} – Lagos Life Location`,
      description,
      images: [{ url: locationImage(location.category), alt: locationImageAlt(location.name, location.category) }],
    },
  }
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params
  const location = locationsBySlug[slug]
  if (!location) notFound()

  const image = locationImage(location.category)
  const imageAlt = locationImageAlt(location.name, location.category)
  const relatedJobs = location.relatedJobs
    .map((jobSlug) => jobsBySlug[jobSlug])
    .filter((job): job is NonNullable<typeof job> => Boolean(job))
  const relatedLocations = location.relatedLocations
    .map((item) => locationsBySlug[item])
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const relatedGuides = ['lagos-life-locations', 'getting-around-lagos', 'jobs-and-careers-explained']
    .map((guideSlug) => articlesBySlug[guideSlug])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${location.name} – Lagos Life Location Guide`,
          description: location.description,
          articleSection: `${location.category} · ${location.city}`,
          image: [absoluteUrl(image)],
          dateModified: '2026-12-25',
          author: { '@type': 'Organization', name: 'Lagos Life Guide editorial team' },
          publisher: { '@type': 'Organization', name: 'Lagos Life – The Complete Game Guide', url: absoluteUrl('/') },
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/locations/${location.slug}`) },
        }}
      />

      <article>
        <header className="border-b border-border bg-surface/60">
          <div className="wrap py-8 sm:py-10">
            <Breadcrumbs items={[{ label: 'Locations', href: '/locations' }, { label: location.name }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                {location.category}
              </span>
              <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {location.city}
              </span>
              <VerificationBadge />
            </div>
            <h1 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {location.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                {location.area}, {location.city}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                {location.hours}
              </span>
              {location.thingsToDo ? (
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-4 text-primary" aria-hidden="true" />
                  {location.thingsToDo} things to do
                </span>
              ) : null}
            </div>
          </div>
        </header>

        <div className="wrap pt-8">
          <figure className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="relative aspect-[16/9] sm:aspect-[21/9]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" aria-hidden="true" />
            </div>
            <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              Illustrative artwork, not an in-game screenshot of Lagos Life.
            </figcaption>
          </figure>
        </div>

        <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div className="min-w-0 max-w-[46rem]">
            <p className="text-pretty text-lg leading-relaxed text-foreground/85">{location.description}</p>

            <section className="mt-10" aria-labelledby="activities">
              <h2 id="activities" className="font-display text-2xl font-bold">
                What you can do here
              </h2>
              <ul className="mt-5 grid gap-3">
                {location.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {activity}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="services">
                <h2 id="services" className="font-display text-lg font-semibold">
                  Available services
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {location.services.map((service) => (
                    <li key={service} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                      {service}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="requirements">
                <h2 id="requirements" className="font-display text-lg font-semibold">
                  Requirements &amp; hours
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {location.requirements.map((requirement) => (
                    <li key={requirement} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {requirement}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {relatedJobs.length > 0 && (
              <section className="mt-10" aria-labelledby="related-jobs">
                <h2 id="related-jobs" className="font-display text-2xl font-bold">
                  Careers at this location
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  This is a workplace in Phone → Jobs. These careers list it as their workplace.
                </p>
                <ul className="mt-5 grid gap-3">
                  {relatedJobs.map((job) => (
                    <li key={job.slug}>
                      <Link
                        href={`/jobs-and-careers/${job.slug}`}
                        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                      >
                        <span>
                          <span className="block font-display text-base font-semibold text-foreground">
                            {job.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {job.days.join(', ')}
                            {job.skillsRequired?.length ? ` · Needs ${job.skillsRequired.join(' or ')}` : ' · No skill required'}
                          </span>
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="text-sm font-medium text-primary">
                            {formatNaira(job.payMin)} – {formatNaira(job.payMax)}
                          </span>
                          <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-10 rounded-xl border border-primary/30 bg-primary/[0.06] p-5 sm:p-6" aria-labelledby="tips">
              <h2 id="tips" className="flex items-center gap-2 font-display text-lg font-semibold">
                <Lightbulb className="size-4 text-primary" aria-hidden="true" />
                Useful tips
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
                {location.tips.map((tip, index) => (
                  <li key={tip} className="flex gap-3">
                    <span aria-hidden="true" className="font-display text-sm font-bold text-primary">
                      {index + 1}.
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>

            {relatedLocations.length > 0 && (
              <section className="mt-10" aria-labelledby="nearby">
                <h2 id="nearby" className="font-display text-2xl font-bold">
                  Related locations
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {relatedLocations.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/locations/${item.slug}`}
                        className="flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                      >
                        <span>
                          <span className="block font-display text-base font-semibold text-foreground">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {item.category} · {item.area}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-12 border-t border-border pt-8" aria-labelledby="location-guides">
              <h2 id="location-guides" className="font-display text-2xl font-bold">
                Related guides
              </h2>
              <div className="mt-6 grid gap-4">
                {relatedGuides.map((article) => (
                  <ArticleCard key={article.slug} article={article} variant="compact" />
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="kicker text-primary">Place card</p>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Category</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{location.category}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">City &amp; area</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {location.area}, {location.city}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Hours</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{location.hours}</dd>
                </div>
                {location.thingsToDo ? (
                  <div>
                    <dt className="text-muted-foreground">Things to do</dt>
                    <dd className="mt-0.5 font-medium text-foreground">{location.thingsToDo}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-muted-foreground">Workplace for</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {relatedJobs.length > 0 ? relatedJobs.map((job) => job.title).join(', ') : 'No career listed'}
                  </dd>
                </div>
              </dl>
              <Link
                href="/locations"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"
              >
                <Users className="size-4" aria-hidden="true" />
                Back to the directory
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5 text-sm">
              <p className="flex items-center gap-2 font-display font-semibold text-foreground">
                <Info className="size-4 text-primary" aria-hidden="true" />
                Verified source
              </p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Name, area, category, hours and things-to-do count come from the official wiki’s Places A–Z
                (build {siteConfig.gameBuild}), checked {siteConfig.verifiedAt}. Open the place card in-game for
                current actions and prices.
              </p>
              <a
                href={`${siteConfig.officialWiki}/places`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-medium text-primary hover:text-gold"
              >
                Open the official places list
              </a>
            </div>
          </aside>
        </div>
      </article>
    </>
  )
}
