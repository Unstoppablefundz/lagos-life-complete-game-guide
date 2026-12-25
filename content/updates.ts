import type { GameUpdate } from './types'

export const updateCategories = ['New feature', 'Gameplay', 'City', 'Events', 'Handbook'] as const

export const updates: GameUpdate[] = [
  {
    slug: 'handbook-v77',
    title: 'Wiki handbook reaches version 77',
    category: 'Handbook',
    publishedAt: '2026-12-22',
    image: '/images/thumb-updates.webp',
    imageAlt: 'Illustration of a glowing phone showing news cards above a Lagos skyline.',
    summary:
      'The official Lagos Life Wiki handbook was updated to version 77 on 22 December 2026. The notes apply to the game as of 25 December 2026, build 1798199166.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'p',
        text: 'The official wiki republishes its handbook each time the game build changes. Handbook version 77 is dated 22 December 2026 and states that it applies to the game as of 25 December 2026 (build 1798199166).',
      },
      {
        type: 'list',
        items: [
          'Every guide page carries the same “Last updated” date and build number, so you can check whether a page matches your game.',
          'The wiki now lists 85 guides, 188 places and 35 careers across Lagos, Abuja and Port Harcourt.',
          'A new how-to guide covered becoming an interior decorator through Hustle (published 10 December 2026).',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Numbers on this site — pay ranges, prices, rent, needs decay and fees — are checked against handbook version 77. When a new build arrives, pages are re-checked and the build number in the footer changes.',
      },
      {
        type: 'note',
        title: 'How we use the handbook',
        text: 'This is an independent guide. We do not publish a change until it appears in the official handbook or the official “What’s new” feed.',
      },
    ],
    source: { label: 'Official Lagos Life Wiki', url: 'https://vatarverse.com/wiki' },
    related: ['what-is-lagos-life', 'gameplay-features'],
  },
  {
    slug: 'two-seats-talk-to-strangers',
    title: 'Two Seats: talk to strangers online as 3D avatars',
    category: 'New feature',
    publishedAt: '2026-12-12',
    image: '/images/thumb-updates.webp',
    imageAlt: 'Illustration of a glowing phone showing news cards above a Lagos skyline.',
    summary:
      'Two Seats is a free stranger-chat mode where you talk as 3D avatars. Pick a topic, sit down and chat — no download and no real name needed.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'p',
        text: 'The Vatar team announced Two Seats on 12 December 2026: a free stranger chat where you talk as 3D avatars, choose a topic and sit down with someone new. It needs no download and no real name.',
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'list',
        items: [
          'You get a new way to meet people outside your existing friends list and groups.',
          'The companion reaction guide lists 16 Two Seats reactions, including wave, laugh, hug, high five, dance, slow dance and kiss.',
          'It sits alongside Lagos Gist, Messages and groups as a social tool — your Sim is still the same character.',
        ],
      },
      {
        type: 'tip',
        title: 'Our tip',
        text: 'If your Social need is low, a quick Two Seats chat is a cheap way to meet the need before a shift.',
      },
    ],
    source: {
      label: 'Two Seats: Talk to Strangers Online as 3D Avatars',
      url: 'https://vatarverse.com/wiki/blog/two-seats-talk-to-strangers-online',
    },
    related: ['relationships', 'gameplay-features'],
  },
  {
    slug: 'gardens-pets-family-care',
    title: 'Gardens, pets and family care',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/scene-lagos.webp',
    imageAlt: 'Illustration of a busy Lagos street at golden hour.',
    summary:
      'Plant a garden, adopt a dog, cat or parrot and keep them happy. Holiday mode pauses it all for 7 days while you are away.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'You can plant a garden and water it at home.',
          'You can adopt a dog, cat or parrot from the strip at home and feed your pet.',
          'Holiday mode pauses gardens and pets for 7 days; it lives in your profile.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Home is now more than furniture. Gardens and pets need attention, so a long trip or a busy week can cost you. Holiday mode means you can step away without losing your plants or your pet’s happiness.',
      },
      { type: 'tip', title: 'Our tip', text: 'Turn on Holiday mode before you book a night bus or flight abroad and save your pet’s happiness.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['daily-needs', 'gameplay-features'],
  },
  {
    slug: 'lagos-is-alive-dramas-markets-secrets',
    title: 'Lagos is alive: dramas, markets and secrets',
    category: 'City',
    publishedAt: '2026-10-26',
    image: '/images/scene-lagos.webp',
    imageAlt: 'Illustration of a busy Lagos street at golden hour.',
    summary:
      'Dramas break out across the city, night markets pop up, and locked places and 50 lizards hide around Lagos.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'City dramas can break out while you explore Lagos.',
          'Night markets pop up at certain times.',
          'Locked places and 50 hidden lizards are scattered around the city.',
          'The Gist Times app publishes a new paper every morning at 6.',
          'Listen for gist at the salon, the barber and the buka.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Exploring now pays off beyond the usual goals. Tuning in to city clues at the salon or the buka, and reading the morning Gist Times, is the fastest way to find out what is happening in Lagos today.',
      },
      { type: 'tip', title: 'Our tip', text: 'Start the day with the Gist Times at 6 AM, then plan your route around any night market or drama on the feed.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['lagos-life-locations', 'gameplay-features'],
  },
  {
    slug: 'city-jobs-judge-doctor-dj',
    title: 'Real players can hold city jobs: judge, doctor, DJ and more',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/thumb-jobs.webp',
    imageAlt: 'Illustration of a Lagos office district at blue hour.',
    summary:
      'Real players can hold city roles such as judge, police, detective, doctor, DJ and radio host. Pass the trials, win a seat and go on duty at the workplace.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'p',
        text: 'Open Phone → Who’s Who, pick a role, pass its trials, then go on duty at that role’s workplace. The team says seats are skill-only — no seat can be bought.',
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'list',
        items: [
          'City jobs sit on top of the 35 careers: they are roles held by real players.',
          'Each role has trials you must pass before you can go on duty.',
          'The workplace matters: you take up the role where that job is based.',
        ],
      },
      { type: 'tip', title: 'Our tip', text: 'Read the role’s trials first. They usually test the skill that role depends on, so build the skill before you apply.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['jobs-and-careers-explained', 'school-and-skills'],
  },
  {
    slug: 'daily-hustles-and-season',
    title: 'Daily Hustles and the Season story',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/thumb-tips.webp',
    imageAlt: 'Illustration of a strategy notebook, pen and controller on a dark desk.',
    summary:
      'Three daily tasks and a seven-step weekly story. Each pays cash, album cards and Season XP; new tasks arrive every morning.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'Tap the Today’s Hustle chip under the top bar to open Today’s Hustle.',
          'Three tasks arrive each morning: Easy, Out & about and Hustle.',
          'A seven-step story runs each week.',
          'Each task pays cash, album cards and Season XP.',
          'Go takes you to the task; ride steps send you across town.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Today’s Hustle is now one of the most reliable daily incomes to pair with a job. There is also a 7-day check-in you can claim for Lagos Rep.',
      },
      { type: 'tip', title: 'Our tip', text: 'Claim the 7-day check-in every day you play. Lagos Rep is checked for higher ranks in careers.' },
    ],
    source: { label: 'Official wiki: Today’s Hustle', url: 'https://vatarverse.com/wiki/guide/life-today-s-hustle-the-daily-check-in-and-the-gift-button' },
    related: ['how-to-make-money', 'getting-started'],
  },
  {
    slug: 'life-ladder-goals-skills',
    title: 'Life: your Ladder, Goals and Skills',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/thumb-beginner.webp',
    imageAlt: 'Illustration of a Sim on a bed at night in a small Yaba room.',
    summary:
      'Climb the City Ladder from your first home to the top of Lagos, chase Life Goals and level up your skills. Find it in Phone → Life.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'p',
        text: 'Phone → Life has three tabs: Ladder, Goals and Skills. The Ladder shows your next move; Goals and Skills sit beside it.',
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'list',
        items: [
          'The City Ladder gives you a clear next step instead of guessing what to do next.',
          'Life Goals work alongside the five lifetime dreams you pick during character creation.',
          'The Skills tab shows all nine skills, each of which levels from 0 to 10.',
        ],
      },
      { type: 'tip', title: 'Our tip', text: 'Open the Ladder whenever you are lost for what to do next — it is designed to tell you your next move.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['getting-started', 'school-and-skills', 'lifetime-dreams'],
  },
  {
    slug: 'city-album',
    title: 'The City Album: collect cards as you play',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/thumb-locations.webp',
    imageAlt: 'Illustration of a stylized map of Lagos with pins and glowing routes.',
    summary:
      'Collect a card for places you visit and things you do. Finish a set for its prize, and trade spares with friends from Phone → Album.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'Cards drop as you play in the city.',
          'Finish a set to claim its prize.',
          'Trade spare cards with friends using the Trade tab in Phone → Album.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Visiting new places now builds a collection as well as your character. If you are going to visit a place anyway, check whether you already have its card.',
      },
      { type: 'tip', title: 'Our tip', text: 'Use the location directory to plan a route, then visit the new places in one run and let the cards drop.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['lagos-life-locations', 'getting-around-lagos'],
  },
  {
    slug: 'adventures-and-papers',
    title: 'Adventures and your papers: NIN, licence, passport, C of O',
    category: 'Gameplay',
    publishedAt: '2026-10-26',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    summary:
      'Solve cases with the city’s people and earn real papers: NIN, driving licence, passport, C of O and a marriage certificate.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'Phone → Adventures holds cases to solve with the city’s people.',
          'Earn papers and keep them in your wallet: NIN at NIMC, licence at driving school, and a marriage certificate from a wedding.',
          'The C of O is a land document — look for it when you buy titled land.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Papers turn ordinary errands into progress. A driving licence is the obvious companion to a car, and a marriage certificate follows a wedding.',
      },
      { type: 'tip', title: 'Our tip', text: 'Start the NIN errand at NIMC early; it is the first paper most players collect.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['gameplay-features', 'property-investment'],
  },
  {
    slug: 'city-raids-crowns-cup',
    title: 'City Raids, crowns and the City Cup',
    category: 'Events',
    publishedAt: '2026-10-26',
    image: '/images/hero-lagos.webp',
    imageAlt: 'Illustration of Lagos at dusk with the Third Mainland Bridge and the skyline.',
    summary:
      'Raids run at 1 PM, 7 PM and 9 PM with everyone nearby. Win landmark seats and crowns, and help Lagos win the City Cup.',
    blocks: [
      { type: 'h2', text: 'What changed' },
      {
        type: 'list',
        items: [
          'City Raids happen at 1 PM, 7 PM and 9 PM with players nearby.',
          'A raid shows on the chip 30 minutes before it starts.',
          'Winning earns landmark seats and crowns.',
          'Seats, crowns and the City Cup table live in Phone → Gist Times.',
          'City Raids also let you help Lagos win the City Cup.',
        ],
      },
      { type: 'h2', text: 'How it affects players' },
      {
        type: 'p',
        text: 'Raids are time-boxed events, so plan your day around 1 PM, 7 PM or 9 PM if you want to take part. Arrive early — the chip warning gives you about half an hour of notice.',
      },
      { type: 'tip', title: 'Our tip', text: 'Keep Energy above 50% before a raid and finish any shift that would overlap the start time first.' },
    ],
    source: { label: 'Official wiki: What’s new', url: 'https://vatarverse.com/wiki/whats-new' },
    related: ['gameplay-features', 'getting-around-lagos'],
  },
]

export const updatesBySlug = Object.fromEntries(updates.map((u) => [u.slug, u])) as Record<string, GameUpdate>

export const updatesSorted = [...updates].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
