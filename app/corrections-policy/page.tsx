import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Corrections Policy – Lagos Life Guide',
  description: infoPages['corrections-policy'].description,
  alternates: { canonical: '/corrections-policy' },
}

export default function CorrectionsPolicyPage() {
  return <InfoPageBody slug="corrections-policy" />
}
