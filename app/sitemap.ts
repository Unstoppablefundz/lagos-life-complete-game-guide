import type { MetadataRoute } from 'next'
import { allArticles } from '@/content'
import { characters } from '@/content/characters'
import { jobs } from '@/content/jobs'
import { locations } from '@/content/locations'
import { businesses } from '@/content/businesses'
import { updates } from '@/content/updates'
import { infoPages } from '@/content/pages'
import { absoluteUrl } from '@/lib/site'

const LAST_MODIFIED = '2026-12-25'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, changeFrequency: 'daily' },
    { path: '/getting-started', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/guides', priority: 0.9, changeFrequency: 'daily' },
    { path: '/characters', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/jobs-and-careers', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/locations', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/businesses', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/tips-and-tricks', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/updates', priority: 0.8, changeFrequency: 'daily' },
    { path: '/faq', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/sources', priority: 0.4, changeFrequency: 'monthly' },
    ...Object.values(infoPages).map((page) => ({
      path: page.path,
      priority: 0.3,
      changeFrequency: 'monthly' as const,
    })),
  ]

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...allArticles.map((article) => ({
      url: absoluteUrl(`/guides/${article.slug}`),
      lastModified: article.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: article.featured ? 0.8 : 0.7,
    })),
    ...characters.map((character) => ({
      url: absoluteUrl(`/characters/${character.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...jobs.map((job) => ({
      url: absoluteUrl(`/jobs-and-careers/${job.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...locations.map((location) => ({
      url: absoluteUrl(`/locations/${location.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...businesses.map((business) => ({
      url: absoluteUrl(`/businesses/${business.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...updates.map((update) => ({
      url: absoluteUrl(`/updates/${update.slug}`),
      lastModified: update.updatedAt ?? update.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
