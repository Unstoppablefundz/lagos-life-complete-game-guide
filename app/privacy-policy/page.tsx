import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Privacy Policy – Lagos Life Guide',
  description: infoPages['privacy-policy'].description,
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return <InfoPageBody slug="privacy-policy" />
}
