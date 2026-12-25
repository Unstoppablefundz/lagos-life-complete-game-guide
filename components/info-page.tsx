import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { infoPages } from '@/content/pages'
import { formatDate } from '@/lib/format'

export function InfoPageBody({ slug }: { slug: keyof typeof infoPages }) {
  const page = infoPages[slug]
  const siblings = Object.values(infoPages).filter((item) => item.slug !== page.slug)

  return (
    <>
      <PageHeader
        kicker={page.kicker}
        title={page.title}
        description={page.intro}
        crumbs={[{ label: page.title }]}
      >
        <p className="text-xs text-muted-foreground">
          Last updated <time dateTime={page.updatedAt}>{formatDate(page.updatedAt)}</time>
        </p>
      </PageHeader>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <div className="min-w-0 max-w-[46rem] space-y-10">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-pretty text-base leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2.5 pl-5 text-base leading-relaxed text-foreground/85">
                  {section.list.map((item) => (
                    <li key={item} className="list-disc pl-1 marker:text-primary">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside>
          <div className="sticky top-28 rounded-xl border border-border bg-card p-5 text-sm">
            <p className="kicker text-primary">Site information</p>
            <ul className="mt-4 grid gap-1.5">
              {siblings.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.path}
                    className="block rounded px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/sources"
                  className="block rounded px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  Sources &amp; References
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
