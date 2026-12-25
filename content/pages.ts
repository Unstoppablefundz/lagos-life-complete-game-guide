export type PageSection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export type InfoPage = {
  slug: string
  path: string
  kicker: string
  title: string
  metadataTitle: string
  description: string
  updatedAt: string
  intro: string
  sections: PageSection[]
}

const UPDATED = '2026-12-25'

export const infoPages: Record<string, InfoPage> = {
  about: {
    slug: 'about',
    path: '/about',
    kicker: 'About us',
    title: 'About Lagos Life – The Complete Game Guide',
    metadataTitle: 'About Us – Independent Lagos Life Fan Resource',
    description:
      'Who we are, why we built an independent Lagos Life knowledge platform, how we verify information against the official wiki and how to get in touch.',
    updatedAt: UPDATED,
    intro:
      'Lagos Life – The Complete Game Guide is an independent, fan-made knowledge platform dedicated to the browser-based Lagos Life simulation game. We are not the developers, and we are not affiliated with them. Our job is simpler: explain the game clearly, accurately and in one place.',
    sections: [
      {
        heading: 'What this site is',
        paragraphs: [
          'We combine four things players kept asking for in separate places: a gaming wiki that explains how systems work, a news desk for official updates, a beginner platform that teaches the first day in plain English, and a searchable database of careers, locations, characters, businesses and FAQs.',
          'Everything here is free to read. There are no accounts, no paywalls and no ads sold by us. The game itself is free to play and is paid for by optional in-game purchases and advertising inside the game, not on this site.',
        ],
      },
      {
        heading: 'How we are independent',
        paragraphs: [
          'Lagos Life is developed and operated by Vatar World Nigeria Limited, a games company based in Lagos. The game is also known as Vatar, and lagoslife.app now redirects to vatarverse.com. We are a separate fan project. We do not receive payment from the developers, and we do not speak for them.',
          'When we link to the official site, the official wiki or an official blog post, we mark it as an external source. We never present our own words as an official announcement.',
        ],
      },
      {
        heading: 'How we research and verify',
        paragraphs: [
          'Our primary reference is the official Lagos Life Wiki, which the team republishes with every game build. At the time of our latest check it was handbook version 77, dated 22 December 2026 and applying to the game as of 25 December 2026 (build 1798199166).',
          'We also use the official About page, the official “What’s new” feed and official blog posts. Where a figure is not published in those sources, we say so and mark the page unverified rather than inventing a number.',
        ],
        list: [
          'Verified — checked directly against the official handbook or game site.',
          'Community-reported — reported by players but not confirmed officially; we label these clearly.',
          'Unverified — we could not confirm it yet, and we tell you that on the page.',
          'Coming soon — announced or teased by the team but not live yet.',
        ],
      },
      {
        heading: 'What we will never do',
        list: [
          'Invent characters, salaries, profits, codes, updates, rewards or requirements.',
          'Claim affiliation with the developers or present this site as official.',
          'Promise that Game Naira can be converted into real money.',
          'Publish unconfirmed rumours as if they were confirmed news.',
        ],
      },
      {
        heading: 'How to reach us',
        paragraphs: [
          'For anything about this website — a correction, a source you think we missed, or an idea for a guide — email the editorial team at hello@lagoslifeguide.com. For game problems such as accounts, payments or bugs, the official support team is the only one who can help.',
        ],
      },
    ],
  },
  contact: {
    slug: 'contact',
    path: '/contact',
    kicker: 'Contact',
    title: 'Contact the Lagos Life Guide team',
    metadataTitle: 'Contact Us – Lagos Life Guide',
    description:
      'How to contact the editorial team behind Lagos Life – The Complete Game Guide, and where to get official support for account, payment and game issues.',
    updatedAt: UPDATED,
    intro:
      'We are a small, volunteer-run editorial team. We do not have a contact form that pretends to send messages — email is the honest way to reach us, and we read everything.',
    sections: [
      {
        heading: 'For website issues',
        paragraphs: [
          'Spotted an error, an outdated number, a broken link or a typo? Email hello@lagoslifeguide.com with the page URL and what you think is wrong. If you have an official source that proves it, include the link — it makes fixing the page much faster.',
          'We cannot recover game accounts, reverse transactions, change usernames or access your game data. Those requests belong with the official team.',
        ],
      },
      {
        heading: 'For official game support',
        list: [
          'Email the game’s support team: support@vatar.com',
          'Visit the official help page: https://vatarverse.com/help',
          'In-game: Phone → Support → Contact support',
          'Security or account takeover: use the security alert in-game first, then contact official support.',
        ],
      },
      {
        heading: 'For corrections',
        paragraphs: [
          'Please include the page title, the section heading, what the page currently says and the correct information with a source. We log every correction we make on our Corrections Policy page.',
        ],
      },
      {
        heading: 'For press or partnership enquiries',
        paragraphs: [
          'We are an independent fan publication, so we do not speak on behalf of the developers. If you represent the game and want us to update or remove something, email us with the details and we will respond.',
        ],
      },
    ],
  },
  'editorial-policy': {
    slug: 'editorial-policy',
    path: '/editorial-policy',
    kicker: 'Editorial policy',
    title: 'Editorial Policy',
    metadataTitle: 'Editorial Policy – Lagos Life Guide',
    description:
      'Our editorial standards: how we choose guides, verify facts against the official wiki, label unverified information and keep content up to date.',
    updatedAt: UPDATED,
    intro:
      'Accuracy is the whole point of this site. This policy explains how we research, write, label and update every page so you can judge how much weight to put on what we publish.',
    sections: [
      {
        heading: 'Independence',
        paragraphs: [
          'Lagos Life – The Complete Game Guide is not operated by the developers of Lagos Life and receives no payment from them. We are a fan publication. Opinions, when we give them (such as “our pick for a first career”), are clearly marked as ours.',
        ],
      },
      {
        heading: 'Sourcing standards',
        list: [
          'Primary sources: the official Lagos Life Wiki handbook, the official game site, official “What’s new” notes and official blog posts.',
          'Every guide carries a “last verified” date and the handbook version we checked.',
          'We record the sources we used at the bottom of every substantial article.',
          'Where the official sources disagree with each other, we say so in a note and explain which figure we use and why.',
          'If a figure is missing from official sources, we say it is not published instead of estimating it.',
        ],
      },
      {
        heading: 'Labels for verification',
        paragraphs: [
          'We use four labels across the site: Verified, Community-reported, Unverified and Coming soon. Each has a short definition on the badge and on the About page. A page without a label has been checked against the official handbook like the rest of the site.',
        ],
      },
      {
        heading: 'Reviews and updates',
        paragraphs: [
          'The game ships new builds regularly, and the official handbook updates with them. When the handbook version changes, we re-check the figures we quote — pay ranges, prices, rent, needs decay, fees and rules — and update the build number in the page footer and in each guide’s verification line.',
          'If you believe a page is out of date, email hello@lagoslifeguide.com with the URL and a source, and we will review it.',
        ],
      },
      {
        heading: 'Corrections',
        paragraphs: [
          'Mistakes are corrected as soon as we verify them. Our Corrections Policy explains what we do and how we record fixes.',
        ],
      },
      {
        heading: 'Imagery',
        paragraphs: [
          'All artwork on this site is original illustrative artwork, not an in-game screenshot. Every image caption says so. We do not present illustrative art as real gameplay and we do not edit real screenshots to change what they show.',
        ],
      },
      {
        heading: 'What we do not publish',
        list: [
          'Leaked, hacked or private information about players or developers.',
          'Exploits, cheats, hacks or account-trading and selling advice.',
          'Rumours presented as confirmed news.',
          'Claims that Game Naira can be withdrawn or exchanged for real money.',
        ],
      },
    ],
  },
  'corrections-policy': {
    slug: 'corrections-policy',
    path: '/corrections-policy',
    kicker: 'Corrections',
    title: 'Corrections Policy',
    metadataTitle: 'Corrections Policy – Lagos Life Guide',
    description:
      'How to report an error, how we investigate and fix corrections, and how we update pages when the game changes.',
    updatedAt: UPDATED,
    intro:
      'Even with careful checking, numbers in a live game change and mistakes happen. We take corrections seriously: we verify the fix against the official sources, update the page and note what changed.',
    sections: [
      {
        heading: 'How to report a correction',
        paragraphs: [
          'Email hello@lagoslifeguide.com with the subject “Correction”, the page URL, the exact text or number you believe is wrong, and — if you have one — a link or screenshot from an official source. If the issue is urgent (for example something that could mislead players about money), say so in the subject.',
        ],
      },
      {
        heading: 'What we do with a report',
        list: [
          'We check it against the official wiki handbook, the official site and the current game build.',
          'If the report is right, we update the page and its “last updated” date, along with the verification date.',
          'If the report is not right, we reply with the source we relied on and why.',
          'If the official sources disagree or are unclear, we mark the affected claim as unverified rather than choosing a side.',
        ],
      },
      {
        heading: 'What counts as a correction',
        list: [
          'Wrong numbers: pay, prices, rent, decay rates, fees, odds or limits.',
          'Wrong rules: how a shift, promotion, bank deposit or property sale works.',
          'Wrong or outdated names: a renamed place, career or feature.',
          'Broken links or missing sources.',
          'Factual errors in an update or news post.',
        ],
      },
      {
        heading: 'Changes to the game',
        paragraphs: [
          'Separate from corrections, we update guides when the developers change the game. When a new handbook version or build is published, the build number shown in the footer and in each guide’s verification line changes along with the figures we re-checked.',
        ],
      },
      {
        heading: 'Correction log',
        paragraphs: [
          'This site launched on 25 December 2026 against handbook version 77 (build 1798199166). We will list material corrections here. Minority wording fixes that do not change meaning are not logged.',
        ],
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    kicker: 'Privacy',
    title: 'Privacy Policy',
    metadataTitle: 'Privacy Policy – Lagos Life Guide',
    description:
      'What data this fan site collects (very little), how Vercel analytics and logs are used, and your choices. No accounts, no tracking cookies, no sale of data.',
    updatedAt: UPDATED,
    intro:
      'Lagos Life – The Complete Game Guide is a static reading site. We do not have user accounts, sign-ups, comment systems or contact forms, and we do not ask you for personal information.',
    sections: [
      {
        heading: 'What we do not collect',
        list: [
          'No names, emails or passwords — there is no account system.',
          'No comments or uploaded content.',
          'No advertising trackers and no data sold to third parties.',
          'No cookies are set by us for tracking or profiling.',
        ],
      },
      {
        heading: 'Analytics',
        paragraphs: [
          'In production we use Vercel Analytics to understand which pages are read. It is designed to record aggregated page views without collecting personal information, and it does not use third-party advertising cookies. This only applies to our own site, not to the game or the official site.',
        ],
      },
      {
        heading: 'Chat assistant (Voiceflow)',
        paragraphs: [
          'Our optional chat assistant is powered by Voiceflow, a third-party conversational AI platform. The widget loads on every page from Voiceflow’s CDN and calls Voiceflow’s runtime to fetch the assistant’s configuration.',
          'If you open the chat and send a message, the message content and basic technical information needed to deliver the service (such as your browser type and a chat session identifier) are processed by Voiceflow and by the assistant configured for this site so it can reply. We do not use chats for advertising, and we do not link them to an account because this site has no accounts.',
          'Please do not type passwords, account numbers, payment details or other sensitive personal information into the chat. For private account issues, contact the official game support team instead.',
        ],
      },
      {
        heading: 'Server logs',
        paragraphs: [
          'Our hosting provider keeps standard request logs (such as IP address, user agent, requested URL and timestamp) for security and reliability. These are processed by the host under its own terms and are not used by us to identify individual readers.',
        ],
      },
      {
        heading: 'Outbound links',
        paragraphs: [
          'We link to the official game site, the official wiki, official blog posts and social media. Once you follow an external link, that website’s own privacy policy applies. We do not control those sites.',
        ],
      },
      {
        heading: 'Search',
        paragraphs: [
          'The site search runs on our own server against a local content index. Search queries are not tied to an account because there are no accounts. If you search from the quick-search dialog, your query is sent to our own /api/search endpoint only.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'This site is a general-audience guide to a game rated for players 13 and over. We do not knowingly collect personal information from anyone, including children.',
        ],
      },
      {
        heading: 'Changes and contact',
        paragraphs: [
          'If we change this policy, we will update the date at the top of this page. Questions about privacy can be sent to hello@lagoslifeguide.com.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    path: '/terms',
    kicker: 'Terms',
    title: 'Terms of Use',
    metadataTitle: 'Terms of Use – Lagos Life Guide',
    description:
      'The terms for using Lagos Life – The Complete Game Guide: informational use, independence from the developers, intellectual property and acceptable use.',
    updatedAt: UPDATED,
    intro:
      'By using this website you agree to these terms. They are written in plain English. If you do not agree, please do not use the site.',
    sections: [
      {
        heading: 'An independent fan site',
        paragraphs: [
          'This site is an independent fan resource. It is not operated by, endorsed by or affiliated with Vatar World Nigeria Limited, the developers of Lagos Life. “Lagos Life”, “Vatar” and related names, logos, places and systems belong to their respective owners.',
        ],
      },
      {
        heading: 'Informational purpose only',
        paragraphs: [
          'Everything here is provided for general information and entertainment. Game mechanics change between builds, so the official wiki and the game itself are always the final authority. We do not promise that the site will be available without interruption or that every figure is current at the moment you read it.',
        ],
      },
      {
        heading: 'Acceptable use',
        list: [
          'You may read, quote briefly and share links to our pages with attribution.',
          'Do not copy whole guides or republish them as your own content.',
          'Do not attempt to disrupt, scrape at scale or abuse this website or its search endpoint.',
          'Do not use the site to break the game’s own terms, including account trading, cheating or exploits.',
        ],
      },
      {
        heading: 'Third-party links',
        paragraphs: [
          'We link to the official game, the official wiki and other external pages for reference. We are not responsible for the content, availability or policies of external websites.',
        ],
      },
      {
        heading: 'Game money',
        paragraphs: [
          'Game Naira is fictional in-game currency. Nothing on this site should be read as an offer to sell, buy or cash out game money or game accounts, and we never provide such services.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'We may update these terms if the site changes. The date at the top of the page shows when the current version was published.',
        ],
      },
    ],
  },
  disclaimer: {
    slug: 'disclaimer',
    path: '/disclaimer',
    kicker: 'Disclaimer',
    title: 'Disclaimer',
    metadataTitle: 'Disclaimer – Lagos Life Guide',
    description:
      'Lagos Life – The Complete Game Guide is an independent fan-made resource and is not affiliated with the developers. Game Naira is not real money.',
    updatedAt: UPDATED,
    intro:
      'Lagos Life – The Complete Game Guide is an independent, fan-made website. It is not the official Lagos Life website and it is not operated by, endorsed by or connected to the game’s developers.',
    sections: [
      {
        heading: 'No affiliation with the developers',
        paragraphs: [
          'Lagos Life is developed and operated by Vatar World Nigeria Limited. The official site is lagoslife.app, which now redirects to vatarverse.com, and the official wiki is at vatarverse.com/wiki. Any names, places, systems or logos referenced here belong to their respective owners and are used for identification and commentary only.',
        ],
      },
      {
        heading: 'Accuracy and change',
        paragraphs: [
          'We verify every guide against the official Lagos Life Wiki handbook and record the build and date we checked. Even so, the game updates often, and mechanics, prices and rules can change between builds. The handbook and the in-game screens are always authoritative.',
        ],
      },
      {
        heading: 'Game Naira is not real money',
        paragraphs: [
          'Game Naira is fictional in-game currency. It can be bought through official top-ups with real money, but it can never be withdrawn, cashed out or exchanged for real money. This site does not sell game money, accounts or boosting services, and we make no claims about earning real money through the game.',
        ],
      },
      {
        heading: 'Not advice',
        paragraphs: [
          'Strategy advice on this site is about playing a game. It is not financial, legal or tax advice, and it says nothing about real-world money or investments.',
        ],
      },
      {
        heading: 'Images',
        paragraphs: [
          'Illustrations on this site are original artwork created for this guide. They are not in-game screenshots and are captioned as illustrative where they appear.',
        ],
      },
      {
        heading: 'Official links',
        list: [
          'Official game: https://lagoslife.app (redirects to https://vatarverse.com)',
          'Official wiki: https://vatarverse.com/wiki',
          'Official support: support@vatar.com',
        ],
      },
    ],
  },
}
