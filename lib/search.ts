import { allArticles, articlePlainText } from '@/content'
import { jobs, formatNaira } from '@/content/jobs'
import { locations } from '@/content/locations'
import { characters } from '@/content/characters'
import { businesses } from '@/content/businesses'
import { updatesSorted } from '@/content/updates'
import { faqs } from '@/content/faqs'
import { categoriesBySlug } from '@/content/categories'

export type SearchType = 'Guide' | 'Location' | 'Career' | 'Character' | 'Business' | 'Update' | 'FAQ'

export type SearchResult = {
  type: SearchType
  title: string
  description: string
  href: string
  category: string
  image?: string
  score: number
}

type SearchDoc = Omit<SearchResult, 'score'> & {
  keywords: string
  body: string
}

let cachedDocs: SearchDoc[] | null = null

function getDocs(): SearchDoc[] {
  if (cachedDocs) return cachedDocs

  const docs: SearchDoc[] = []

  for (const article of allArticles) {
    docs.push({
      type: 'Guide',
      title: article.title,
      description: article.description,
      href: `/guides/${article.slug}`,
      category: categoriesBySlug[article.category].name,
      image: article.image,
      keywords: [article.keywords.join(' '), article.category, 'guide', 'tutorial'].join(' '),
      body: articlePlainText(article),
    })
  }

  for (const location of locations) {
    docs.push({
      type: 'Location',
      title: location.name,
      description: `${location.category} in ${location.area}, ${location.city} · ${location.hours}`,
      href: `/locations/${location.slug}`,
      category: `${location.category} · ${location.city}`,
      image: '/images/thumb-locations.webp',
      keywords: [location.city, location.area, location.category, 'place', 'location', 'map'].join(' '),
      body: [location.description, ...location.activities, ...location.services, ...location.tips].join(' '),
    })
  }

  for (const job of jobs) {
    docs.push({
      type: 'Career',
      title: job.title,
      description: `${job.city} · ${job.workplace} · ${formatNaira(job.payMin)} – ${formatNaira(job.payMax)} a shift`,
      href: `/jobs-and-careers/${job.slug}`,
      category: `Career · ${job.city}`,
      image: '/images/thumb-jobs.webp',
      keywords: [job.city, job.workplace, 'job', 'career', 'salary', 'work', ...(job.skillsRequired ?? [])].join(' '),
      body: [job.workplace, job.days.join(' '), job.notes ?? '', job.skillsRequired?.join(' ') ?? ''].join(' '),
    })
  }

  for (const character of characters) {
    docs.push({
      type: 'Character',
      title: character.name,
      description: character.summary,
      href: `/characters/${character.slug}`,
      category: character.kind,
      image: '/images/thumb-characters.webp',
      keywords: [character.kind, 'character', 'sim', 'trait', 'personality', 'dream', 'background'].join(' '),
      body: [character.description, ...character.effects, ...character.advantages, ...character.tips].join(' '),
    })
  }

  for (const business of businesses) {
    docs.push({
      type: 'Business',
      title: business.name,
      description: `${business.kind} · ${business.price} · ${business.tagline}`,
      href: `/businesses/${business.slug}`,
      category: business.kind,
      image: '/images/thumb-businesses.webp',
      keywords: [business.kind, 'business', 'invest', 'property', 'income'].join(' '),
      body: [
        business.overview,
        ...business.access,
        ...business.howItWorks,
        ...business.benefits,
        ...business.risks,
      ].join(' '),
    })
  }

  for (const update of updatesSorted) {
    docs.push({
      type: 'Update',
      title: update.title,
      description: update.summary,
      href: `/updates/${update.slug}`,
      category: update.category,
      image: update.image,
      keywords: [update.category, 'update', 'news', 'patch', 'what changed'].join(' '),
      body: update.summary,
    })
  }

  for (const faq of faqs) {
    docs.push({
      type: 'FAQ',
      title: faq.question,
      description: faq.answer.slice(0, 160),
      href: `/faq#${faq.id}`,
      category: 'FAQ',
      keywords: ['faq', 'question', 'answer', 'help'].join(' '),
      body: faq.answer,
    })
  }

  cachedDocs = docs
  return docs
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[₦,]/g, ' ')
}

function tokenize(query: string) {
  return normalize(query)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1)
}

function scoreDoc(doc: SearchDoc, tokens: string[], phrase: string) {
  if (tokens.length === 0) return 0

  const title = normalize(doc.title)
  const keywords = normalize(doc.keywords)
  const description = normalize(doc.description)
  const body = normalize(doc.body)
  const category = normalize(doc.category)

  let score = 0
  if (phrase && title.includes(phrase)) score += 60
  if (phrase && keywords.includes(phrase)) score += 14
  if (phrase && body.includes(phrase)) score += 6

  for (const token of tokens) {
    if (title.startsWith(token)) score += 26
    else if (title.includes(token)) score += 18

    if (keywords.split(/\s+/).includes(token)) score += 12
    else if (keywords.includes(token)) score += 6

    if (description.includes(token)) score += 4
    if (category.includes(token)) score += 5
    if (body.includes(token)) score += 1
  }

  const coveredTokens = tokens.filter(
    (token) => title.includes(token) || keywords.includes(token) || description.includes(token) || body.includes(token),
  ).length
  if (coveredTokens === tokens.length) score += 8

  return score
}

export function searchSite(query: string, options: { type?: SearchType | 'All'; limit?: number } = {}): SearchResult[] {
  const phrase = normalize(query).trim()
  const tokens = tokenize(query)
  if (tokens.length === 0) return []

  const type = options.type ?? 'All'
  const limit = options.limit ?? 60

  return getDocs()
    .filter((doc) => type === 'All' || doc.type === type)
    .map((doc) => ({ doc, score: scoreDoc(doc, tokens, phrase) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title))
    .slice(0, limit)
    .map(({ doc, score }) => ({
      type: doc.type,
      title: doc.title,
      description: doc.description,
      href: doc.href,
      category: doc.category,
      image: doc.image,
      score,
    }))
}

export const searchTypes: (SearchType | 'All')[] = [
  'All',
  'Guide',
  'Location',
  'Career',
  'Character',
  'Business',
  'Update',
  'FAQ',
]

export function getSearchCounts(query: string) {
  const results = searchSite(query, { limit: 500 })
  const counts = new Map<SearchType | 'All', number>()
  counts.set('All', results.length)
  for (const result of results) {
    counts.set(result.type, (counts.get(result.type) ?? 0) + 1)
  }
  return counts
}
