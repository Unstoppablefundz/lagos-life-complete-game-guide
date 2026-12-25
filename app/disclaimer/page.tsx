import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Disclaimer – Lagos Life Guide',
  description: infoPages.disclaimer.description,
  alternates: { canonical: '/disclaimer' },
}

export default function DisclaimerPage() {
  return <InfoPageBody slug="disclaimer" />
}
