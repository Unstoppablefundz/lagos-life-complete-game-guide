import type { Metadata } from 'next'
import { InfoPageBody } from '@/components/info-page'
import { infoPages } from '@/content/pages'

export const metadata: Metadata = {
  title: 'About Us – Independent Lagos Life Fan Resource',
  description: infoPages.about.description,
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return <InfoPageBody slug="about" />
}
