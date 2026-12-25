import type { Article, Block, CategorySlug } from './types'
import { beginnerArticles } from './articles/beginner'
import { characterArticles } from './articles/characters'
import { moneyArticles } from './articles/money'
import { jobArticles } from './articles/jobs'
import { worldArticles } from './articles/world'
import { tipArticles } from './articles/tips'

export const allArticles: Article[] = [
  ...beginnerArticles,
  ...characterArticles,
  ...moneyArticles,
  ...jobArticles,
  ...worldArticles,
  ...tipArticles,
]

export const articlesBySlug = Object.fromEntries(allArticles.map((article) => [article.slug, article])) as Record<
  string,
  Article
>

export function getArticle(slug: string): Article | undefined {
  return articlesBySlug[slug]
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return allArticles.filter((article) => article.category === category)
}

export function getFeaturedArticles(limit = 6): Article[] {
  const featured = allArticles.filter((article) => article.featured)
  return [...featured].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)).slice(0, limit)
}

export function getLatestArticles(limit = 6): Article[] {
  return [...allArticles].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).slice(0, limit)
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const explicit = (article.related ?? [])
    .map((slug) => articlesBySlug[slug])
    .filter((item): item is Article => Boolean(item))
  if (explicit.length >= limit) return explicit.slice(0, limit)

  const fillers = allArticles.filter(
    (candidate) =>
      candidate.slug !== article.slug &&
      candidate.category === article.category &&
      !explicit.some((item) => item.slug === candidate.slug),
  )
  return [...explicit, ...fillers].slice(0, limit)
}

export function blockText(block: Block): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
      return block.text
    case 'list':
      return block.items.join(' ')
    case 'steps':
      return block.items.map((item) => `${item.title} ${item.body}`).join(' ')
    case 'tip':
    case 'warning':
    case 'note':
      return `${block.title ?? ''} ${block.text}`
    case 'table':
      return [block.headers.join(' '), ...block.rows.map((row) => row.join(' ')), block.caption ?? ''].join(' ')
    case 'quote':
      return `${block.text} ${block.cite ?? ''}`
    default:
      return ''
  }
}

export function articlePlainText(article: Article): string {
  return [article.lede, ...article.blocks.map(blockText)].join(' ')
}

export function getReadingMinutes(article: Article): number {
  const words = articlePlainText(article).split(/\s+/).filter(Boolean).length
  return Math.max(3, Math.round(words / 200))
}
