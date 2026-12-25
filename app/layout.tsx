import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { VoiceflowChat } from '@/components/voiceflow-chat'
import { siteConfig } from '@/lib/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Lagos Life – The Complete Game Guide | Guides, Jobs, Locations & Tips',
    template: '%s | Lagos Life – The Complete Game Guide',
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} – ${siteConfig.subtitle}`,
  keywords: [
    'Lagos Life game',
    'Lagos Life complete guide',
    'Lagos Life game guide',
    'how to play Lagos Life',
    'Lagos Life beginner guide',
    'how to make money in Lagos Life',
    'Lagos Life jobs',
    'Lagos Life locations',
    'Lagos Life characters',
    'Lagos Life businesses',
    'Lagos Life tips and tricks',
    'Lagos Life game updates',
    'Lagos Life FAQ',
  ],
  authors: [{ name: 'Lagos Life Guide editorial team' }],
  creator: 'Lagos Life Guide editorial team',
  publisher: 'Lagos Life Guide',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: '/',
    siteName: 'Lagos Life – The Complete Game Guide',
    title: 'Lagos Life – The Complete Game Guide',
    description: siteConfig.description,
    images: [
      {
        url: '/images/hero-lagos.webp',
        width: 1536,
        height: 1024,
        alt: 'Illustration of Lagos at dusk with the Third Mainland Bridge and the city skyline.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lagos Life – The Complete Game Guide',
    description: siteConfig.description,
    images: ['/images/hero-lagos.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
  category: 'gaming',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101116',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <VoiceflowChat />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
