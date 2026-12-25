# Lagos Life – The Complete Game Guide

An independent, fan-made knowledge platform for **Lagos Life**, the free browser-based life-simulation game set in real African cities. The site combines a gaming wiki, a searchable encyclopedia, beginner tutorials, a careers and locations database, and an updates desk — all built with Next.js App Router and checked against the official Lagos Life Wiki.

![Lagos Life – The Complete Game Guide homepage](public/images/hero-lagos.webp)

> **Fan project notice.** This repository is not the official Lagos Life website and is not affiliated with, endorsed by, or operated by Vatar World Nigeria Limited, the game's developer. Lagos Life is also part of the wider **Vatar** service, and `lagoslife.app` currently redirects to `vatarverse.com`. Game Naira is fictional in-game currency and can never be cashed out.

---

## What is in the guide

| Section | What it covers |
| --- | --- |
| **29 long-form guides** | Beginner tutorials, money strategy, careers, characters, locations, businesses, advanced tips |
| **35 careers** | Every career across Lagos, Abuja and Port Harcourt with pay range, work days, workplace and hiring skill |
| **40 featured locations** | A curated directory drawn from the official 188-place list, with activities, services, related careers and tips |
| **18 character entries** | All 10 personality traits, 5 lifetime dreams and 3 starting backgrounds |
| **14 business profiles** | Invest businesses, company, haulage trailer, rentals, bus company, player store, Lagos Property Fund |
| **10 game updates** | New features, city events, gameplay changes and handbook updates, each linked to its source |
| **35 FAQ answers** | Grouped into General, Characters, Money, Jobs & Businesses, Gameplay and Safety |

The production build generates **171 routes** and the sitemap lists **164 URLs**.

### Features

- **Real site search** over guides, careers, locations, characters, businesses, updates and FAQs, with debounced suggestions in a `Ctrl`/`Cmd` + `K` dialog, type filters, highlighted matches and empty states.
- **Filterable databases**: career explorer (city, requirement, sort), location directory (city, category, keyword), updates feed and category pages.
- **Premium article template** with sticky desktop table of contents, collapsible mobile TOC, scroll-spy, numbered steps, tables, tip/warning callouts, FAQs, sources and related guides.
- **SEO infrastructure**: unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, Article / FAQPage / BreadcrumbList / WebSite JSON-LD.
- **Accessibility**: semantic landmarks, skip link, labelled controls, visible focus states, native `<details>` accordions and reduced-motion support.
- **Performance**: static generation wherever possible, WebP artwork (about 1 MB total), `next/font` self-hosting and no unnecessary client JavaScript.
- **Security headers** in `next.config.mjs`: `nosniff`, strict referrer policy, HSTS, permissions policy and a report-only CSP starter that allows the Voiceflow widget origins.

### Chat assistant (Voiceflow)

The "Lagos Life Ai" chat assistant is a Voiceflow agent embedded globally from `components/voiceflow-chat.tsx`, mounted once in `app/layout.tsx` with `next/script` (project ID `6b2ed25617f842c1174c0773`).

- The loader is guarded, so the widget never initializes twice, including across client-side navigation.
- On phones and tablets the launcher uses Voiceflow's compact icon mode; on wider screens it keeps the configured label pill.
- The widget is hidden while the mobile navigation panel is open, and the footer reserves bottom space so the launcher never covers footer text or links.
- The report-only CSP in `next.config.mjs` lists the Voiceflow origins used by the widget and its voice runtime.

---

## Tech stack

- [Next.js 16](https://nextjs.org) App Router (Turbopack) with React 19 and TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) with design tokens in `app/globals.css`
- [lucide-react](https://lucide.dev) icons
- `@base-ui/react` + `shadcn` conventions for UI primitives (`components/ui`)
- `next/font` with Space Grotesk (headings) and Inter (body)
- `@vercel/analytics` (production only)

---

## Getting started

Requires Node.js 20 or newer and pnpm (the project pins `pnpm@12.3.4`).

```bash
pnpm install
pnpm dev        # start the dev server at http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
pnpm exec tsc --noEmit   # type-check
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site origin used for metadata, sitemap and structured data. Defaults to `https://lagoslifeguide.vercel.app`. Set this to your production domain before publishing. |

---

## Project structure

```text
app/
  page.tsx                     Homepage
  layout.tsx                   Fonts, metadata, header/footer shell
  globals.css                  Design tokens, utilities, base styles
  guides/                      Guide library and /guides/[slug] article template
  getting-started/             Beginner hub
  characters/                  Character encyclopedia and /characters/[slug]
  jobs-and-careers/            Career explorer and /jobs-and-careers/[slug]
  locations/                   Location directory and /locations/[slug]
  businesses/                  Business directory and /businesses/[slug]
  tips-and-tricks/             Tips hub
  updates/                     Update feed and /updates/[slug]
  faq/                         Grouped FAQ with FAQPage structured data
  search/                      Full search results page
  api/search/route.ts          JSON endpoint behind the quick-search dialog
  about, contact, ...          Editorial and legal pages
  sitemap.ts, robots.ts        SEO routes
  not-found.tsx                Branded 404

components/
  site-header.tsx              Sticky masthead, desktop nav, mobile menu, Ctrl+K
  search-dialog.tsx            Accessible quick-search dialog with suggestions
  search-form.tsx              Search input used on /search
  article-card.tsx             Guide cards (default and compact)
  article-body.tsx             Renders the structured content blocks
  table-of-contents.tsx        Sticky desktop TOC and collapsible mobile TOC
  jobs-explorer.tsx            Client-side career filters, table and mobile cards
  locations-directory.tsx      Client-side location filters and cards
  updates-explorer.tsx         Update category filters
  faq-accordion.tsx            Native <details> accordion
  ...                          Breadcrumbs, badges, JSON-LD, share buttons, etc.

content/
  articles/                    Guide articles grouped by section
  types.ts                     Shared content types and block schema
  categories.ts                Themed sections, verification labels
  jobs.ts                      Careers (35)
  locations.ts                 Location directory (40)
  characters.ts                Traits, dreams and backgrounds (18)
  businesses.ts                Business profiles (14)
  updates.ts                   Update archive (10)
  faqs.ts                      FAQ database (35)
  sources.ts                   Official source references
  pages.ts                     About, contact, policy and legal copy
  index.ts                     Aggregates articles and reading-time helpers

lib/
  site.ts                      Site config, navigation, footer columns
  search.ts                    Weighted search index and scoring
  toc.ts                       Heading IDs and table of contents builder
  images.ts                    Location-to-artwork mapping
  format.ts                    Date formatting
```

---

## Content architecture

All content lives in typed TypeScript files under `content/`, so pages render from structured data rather than hard-coded JSX.

- **Adding a guide:** add an `Article` object to the relevant array in `content/articles/*.ts`. It automatically gets an article page, category listing, search entry, related-guide slots and a sitemap URL. Set `publishedAt`, `updatedAt`, `verifiedAt`, `author`, `keywords`, `sources` (IDs from `content/sources.ts`) and `related` (guide slugs).
- **Rich blocks:** `Article.blocks` accepts paragraphs, `h2`/`h3`, lists, numbered `steps`, `tip`, `warning` and `note` callouts, `table` and `quote`. Heading IDs for the table of contents are generated from `h2` text.
- **Adding a career / location / character / business / update / FAQ:** append an object to the matching file in `content/`. Detail pages are generated with `generateStaticParams`; new items also appear in search, filters and the sitemap.
- **Verification labels:** `verified`, `community`, `unverified` and `upcoming`, defined in `content/categories.ts` and rendered by `components/verification-badge.tsx`.
- **Sources:** every guide lists the official pages its facts came from. `content/sources.ts` is the single reference list shown on `/sources` and at the foot of articles.

Content is structured so a CMS can replace these modules later without touching page templates.

---

## Accuracy and editorial policy

Every number published on the site is checked against the official **Lagos Life Wiki** handbook:

- **Handbook version 77** (last updated 22 December 2026)
- Applies to the game as of **25 December 2026**, build **1798199166**
- Primary source: <https://vatarverse.com/wiki>

Where the official wiki does not publish a detail (for example the detailed steps to get funded at CcHub for the Yaba Unicorn dream), the site says so instead of inventing one. Where two official pages give different starting-pay figures, the guide explains which figure is used and why.

We never publish invented characters, salaries, business profits, game codes, updates or rewards. Corrections are welcome — see `app/corrections-policy/page.tsx` and `app/editorial-policy/page.tsx`.

### Artwork

All images in `public/images/` are original AI-generated illustrative artwork, not in-game screenshots. Every image caption says so, and the location directory uses category artwork rather than implying real gameplay captures. Images are WebP for fast loading.

---

## Deployment

The repository is ready for [Vercel](https://vercel.com): import the repo, keep the default build command (`pnpm build`) and output settings, and set `NEXT_PUBLIC_SITE_URL` to the production origin.

The app expects no database or external API keys. Search runs against a local in-memory index. The chat assistant loads the Voiceflow widget from Voiceflow's CDN, and Vercel Analytics is loaded automatically in production.

---

## Trademark and licence

The source code in this repository is provided for the Lagos Life fan guide. Game names, places, systems and any related marks belong to **Vatar World Nigeria Limited** and their respective owners. The written guides are editorial content of this project; brief quotations with attribution and links are welcome, but do not republish whole guides as your own work.

This site is an independent fan resource and is not the official Lagos Life website.
