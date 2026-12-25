import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Editorial Policy – Lagos Life Guide',
  description: infoPages['editorial-policy'].description,
  alternates: { canonical: '/editorial-policy' },
}

export default function EditorialPolicyPage() {
  return <InfoPageBody slug="editorial-policy" />
}
