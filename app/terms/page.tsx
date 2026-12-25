import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Terms of Use – Lagos Life Guide',
  description: infoPages.terms.description,
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return <InfoPageBody slug="terms" />
}
