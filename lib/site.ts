export const siteConfig = {
  name: 'Lagos Life',
  subtitle: 'The Complete Game Guide',
  tagline: 'Everything You Need to Know About Life in Lagos.',
  description:
    'An independent, fan-run guide to Lagos Life: beginner tutorials, money and career strategies, a searchable location directory, businesses, character traits, updates and FAQs — all checked against the official game wiki.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lagoslifeguide.vercel.app',
  officialSite: 'https://lagoslife.app',
  officialWiki: 'https://vatarverse.com/wiki',
  officialSupport: 'support@vatar.com',
  editorialEmail: 'hello@lagoslifeguide.com',
  verifiedAt: '25 December 2026',
  handbookVersion: '77',
  gameBuild: '1798199166',
  xHandle: '@lagoslifeapp',
} as const

export type NavItem = {
  label: string
  shortLabel: string
  href: string
}

export const mainNav: NavItem[] = [
  { label: 'Home', shortLabel: 'Home', href: '/' },
  { label: 'Getting Started', shortLabel: 'Start', href: '/getting-started' },
  { label: 'Game Guides', shortLabel: 'Guides', href: '/guides' },
  { label: 'Characters', shortLabel: 'Characters', href: '/characters' },
  { label: 'Jobs & Money', shortLabel: 'Jobs', href: '/jobs-and-careers' },
  { label: 'Locations', shortLabel: 'Locations', href: '/locations' },
  { label: 'Businesses', shortLabel: 'Business', href: '/businesses' },
  { label: 'Tips & Tricks', shortLabel: 'Tips', href: '/tips-and-tricks' },
  { label: 'Updates', shortLabel: 'Updates', href: '/updates' },
  { label: 'FAQ', shortLabel: 'FAQ', href: '/faq' },
]

export const footerColumns: { heading: string; links: NavItem[] }[] = [
  {
    heading: 'Learn',
    links: [
      { label: 'Getting Started', shortLabel: 'Getting Started', href: '/getting-started' },
      { label: 'All Game Guides', shortLabel: 'All Game Guides', href: '/guides' },
      { label: 'Characters & Personalities', shortLabel: 'Characters', href: '/characters' },
      { label: 'Tips & Tricks', shortLabel: 'Tips & Tricks', href: '/tips-and-tricks' },
    ],
  },
  {
    heading: 'Database',
    links: [
      { label: 'Jobs & Careers', shortLabel: 'Jobs & Careers', href: '/jobs-and-careers' },
      { label: 'Locations Directory', shortLabel: 'Locations', href: '/locations' },
      { label: 'Businesses & Properties', shortLabel: 'Businesses', href: '/businesses' },
      { label: 'Game Updates', shortLabel: 'Game Updates', href: '/updates' },
      { label: 'FAQ', shortLabel: 'FAQ', href: '/faq' },
    ],
  },
  {
    heading: 'About this site',
    links: [
      { label: 'About Us', shortLabel: 'About Us', href: '/about' },
      { label: 'Contact Us', shortLabel: 'Contact Us', href: '/contact' },
      { label: 'Editorial Policy', shortLabel: 'Editorial Policy', href: '/editorial-policy' },
      { label: 'Corrections Policy', shortLabel: 'Corrections Policy', href: '/corrections-policy' },
      { label: 'Sources & References', shortLabel: 'Sources', href: '/sources' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Disclaimer', shortLabel: 'Disclaimer', href: '/disclaimer' },
      { label: 'Privacy Policy', shortLabel: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', shortLabel: 'Terms of Use', href: '/terms' },
    ],
  },
]

export function absoluteUrl(path: string) {
  if (!path.startsWith('/')) return path
  return `${siteConfig.url.replace(/\/$/, '')}${path === '/' ? '' : path}`
}
