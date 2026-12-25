import { NextResponse } from 'next/server'
import { searchSite, searchTypes, type SearchType } from '@/lib/search'

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') ?? ''
  const rawType = searchParams.get('type') ?? 'All'
  const type = searchTypes.includes(rawType as SearchType | 'All') ? (rawType as SearchType | 'All') : 'All'
  const limitParam = Number(searchParams.get('limit') ?? '8')
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(Math.trunc(limitParam), 1), 50) : 8

  const results = searchSite(query, { type, limit }).map((result) => ({
    type: result.type,
    title: result.title,
    description: result.description,
    href: result.href,
    category: result.category,
  }))

  return NextResponse.json(
    { query, type, results },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=300' } },
  )
}
