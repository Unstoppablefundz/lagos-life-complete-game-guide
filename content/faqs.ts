export type FaqGroupSlug = 'general' | 'characters' | 'money' | 'jobs' | 'gameplay' | 'safety'

export type Faq = {
  id: string
  group: FaqGroupSlug
  question: string
  answer: string
  links?: { label: string; href: string }[]
  featured?: boolean
}

export const faqGroups: { slug: FaqGroupSlug; title: string; description: string }[] = [
  {
    slug: 'general',
    title: 'General',
    description: 'What Lagos Life is, where to play it, what it costs and who can join.',
  },
  {
    slug: 'characters',
    title: 'Characters',
    description: 'Creating a Sim, traits, dreams, backgrounds and changing your look.',
  },
  {
    slug: 'money',
    title: 'Money',
    description: 'Game Naira, the wallet, savings, bonds and net worth.',
  },
  {
    slug: 'jobs',
    title: 'Jobs & Businesses',
    description: 'Getting hired, promotions, companies and property.',
  },
  {
    slug: 'gameplay',
    title: 'Gameplay',
    description: 'Exploring the city, needs, other players and getting help.',
  },
  {
    slug: 'safety',
    title: 'Safety & Fair Play',
    description: 'Reporting, blocking, age limits, games of chance and account recovery.',
  },
]

export const faqs: Faq[] = [
  // General
  {
    id: 'what-is-lagos-life',
    group: 'general',
    question: 'What is Lagos Life?',
    answer:
      'Lagos Life is a free online life game set in real African cities. You create a character, find a home, get a job, drive and ride around town, shop, run a business, make friends and take part in events with other players. It started in Lagos and is now part of Vatar, which also covers Port Harcourt, Abuja, Accra, Kumasi and Tema.',
    links: [
      { label: 'What Is Lagos Life? Complete Game Overview', href: '/guides/what-is-lagos-life' },
      { label: 'Getting started', href: '/getting-started' },
    ],
    featured: true,
  },
  {
    id: 'where-can-i-play',
    group: 'general',
    question: 'Where can I play Lagos Life?',
    answer:
      'In a web browser at lagoslife.app, which redirects to vatarverse.com, or in the Vatar app on Android and iPhone. Your account works across them.',
    links: [{ label: 'How to Start Playing Lagos Life', href: '/guides/how-to-start-playing' }],
    featured: true,
  },
  {
    id: 'is-lagos-life-free',
    group: 'general',
    question: 'Is Lagos Life free?',
    answer:
      'Yes. The game is free to play. It is paid for by optional in-game purchases and by advertising. You can top up your game wallet with real money, but you never need to pay to play.',
    links: [{ label: 'Understanding the Lagos Life Money System', href: '/guides/money-system' }],
    featured: true,
  },
  {
    id: 'does-it-need-a-download',
    group: 'general',
    question: 'Does Lagos Life require downloading?',
    answer:
      'No. You can play in the browser at vatarverse.com. If you prefer an app, Vatar is available on Android and iPhone.',
  },
  {
    id: 'is-it-on-mobile',
    group: 'general',
    question: 'Is Lagos Life available on mobile?',
    answer:
      'Yes. There is a Vatar app on Android and iPhone, and the browser version works on phones too. On iPhone, the wiki suggests adding Lagos Life to your Home Screen so notifications work properly.',
  },
  {
    id: 'is-it-multiplayer',
    group: 'general',
    question: 'Is Lagos Life multiplayer?',
    answer:
      'Yes. You share the city with real players: you can message them, join groups, post on Lagos Gist, visit their homes, date and marry them, take them to Live Court, run for governor and see how many players are active today in the top bar.',
    links: [
      { label: 'Relationships and social interactions', href: '/guides/relationships' },
      { label: 'Gameplay features explained', href: '/guides/gameplay-features' },
    ],
  },
  {
    id: 'how-old-to-play',
    group: 'general',
    question: 'How old do I need to be to play?',
    answer:
      'You must be 13 or over to have an account. Running for office or voting needs an account aged 18 or over. The casino, LagosBet and lotto are not in the teen city.',
  },

  // Characters
  {
    id: 'how-do-i-create-a-character',
    group: 'characters',
    question: 'How do I create a character?',
    answer:
      'Creating a Sim takes five steps: Look → Personality → Dream → Birth lottery → Home. You choose a woman or man and customise hairstyle, outfit, fabric, skin tone and colours; pick exactly 2 personality traits; choose a lifetime dream; roll the birth lottery for Nepo Baby or LAPO Baby; then pick a starting home and tap Move in.',
    links: [
      { label: 'Character creation and starting backgrounds', href: '/guides/character-creation' },
      { label: 'All traits, dreams and backgrounds', href: '/characters' },
    ],
    featured: true,
  },
  {
    id: 'can-i-customise-my-character',
    group: 'characters',
    question: 'Can I customise my character?',
    answer:
      'Yes. You choose Woman or Man, then a hairstyle, outfit, fabric, skin tone and colours, and a beard style for a Man. Drag to spin your Sim or tap the shuffle button to randomise.',
    links: [{ label: 'Personality traits explained', href: '/guides/personality-traits' }],
  },
  {
    id: 'what-are-starting-backgrounds',
    group: 'characters',
    question: 'What are starting backgrounds?',
    answer:
      'The birth lottery is rolled once per account and gives you one of two starts. Nepo Baby (1 in 5) comes with ₦500,000, Daddy’s car, a furnished Lekki flat with rent paid and a connected Branch Manager job in Lagos. LAPO Baby gives your home’s starting cash plus a ₦60,000 loan you repay at ₦12,000 a week, with Hustle starting at 2 and all skills growing 25% faster. The UNILAG student start is chosen through your starting home: ₦14,000, a hall bunk at ₦1,200 a week, a ₦3,000 allowance every Monday and your first fees paid.',
    links: [
      { label: 'Character creation and starting backgrounds', href: '/guides/character-creation' },
      { label: 'LAPO Baby', href: '/characters/lapo-baby' },
      { label: 'Nepo Baby', href: '/characters/nepo-baby' },
    ],
    featured: true,
  },
  {
    id: 'can-i-change-my-appearance',
    group: 'characters',
    question: 'Can I change my appearance after creation?',
    answer:
      'The official wiki does not document a full appearance editor after creation, so we have not listed one. You can buy new outfits at The Palms in Lekki, where the boutique has a mirror to try them on, and you can change your username once every 30 days from Sim panel → Profile → Change. If the developers add a full appearance editor, we will update this answer.',
    links: [{ label: 'Editorial policy', href: '/editorial-policy' }],
  },
  {
    id: 'can-i-change-my-dream',
    group: 'characters',
    question: 'Can I change my lifetime dream?',
    answer:
      'Yes. You can change your Dream once a week for free. Completing it gives a trophy and +20 blessings.',
    links: [{ label: 'Lifetime dreams and how to achieve them', href: '/guides/lifetime-dreams' }],
  },
  {
    id: 'how-many-traits',
    group: 'characters',
    question: 'How many personality traits do I choose?',
    answer:
      'Exactly two. There are ten traits to choose from: Hustler, Foodie, Owambe Spirit, Gym Rat, Smooth Talker, Lazy Bone, Clean Pikin, Night Crawler, Tech Bro or Sis, and Musical.',
    links: [{ label: 'Personality traits explained', href: '/guides/personality-traits' }],
  },

  // Money
  {
    id: 'how-do-i-earn-money',
    group: 'money',
    question: 'How do I earn money?',
    answer:
      'The main verified sources are a career (paid per shift), Today’s Hustle daily missions and the 7-day check-in, the daily hidden gem, wishes, selling assets you own, and income from businesses, rentals, trailers and buses. Businesses pay at 6 PM; trailer income arrives in the evening.',
    links: [
      { label: 'How to Make Money in Lagos Life', href: '/guides/how-to-make-money' },
      { label: 'All 35 careers', href: '/jobs-and-careers' },
    ],
    featured: true,
  },
  {
    id: 'what-is-game-naira',
    group: 'money',
    question: 'What is Game Naira?',
    answer:
      'Game Naira (₦) is the fictional money used inside Lagos Life. It is the only currency in the game. It is not real money and not a cryptocurrency.',
    links: [{ label: 'Understanding the Lagos Life Money System', href: '/guides/money-system' }],
  },
  {
    id: 'can-game-naira-be-withdrawn',
    group: 'money',
    question: 'Can Game Naira be withdrawn or cashed out?',
    answer:
      'No. Everything you win, earn or buy in the game is game money and it can never be cashed out. You can buy game money with real money through top-ups, but it does not convert back to real money.',
    links: [{ label: 'Understanding the Lagos Life Money System', href: '/guides/money-system' }],
    featured: true,
  },
  {
    id: 'how-does-the-wallet-work',
    group: 'money',
    question: 'How does the wallet work?',
    answer:
      'Your wallet is the cash you carry. It shows at the top of the screen and in Phone → Bank, next to your net worth. Net worth adds up your wallet, savings and bonds, land, businesses, trailers, buses, cars, furniture and the Property Fund. Tap the money in the top bar or Phone → Bank → Top up wallet to add game money.',
    links: [{ label: 'Understanding the Lagos Life Money System', href: '/guides/money-system' }],
  },
  {
    id: 'how-do-i-increase-net-worth',
    group: 'money',
    question: 'How do I increase my net worth?',
    answer:
      'Save and invest rather than keeping everything in your wallet. Naija Reserve Bank savings earn 0.5% a week, bonds return 2% after seven days, bare land grows in value weekly, and furniture, cars, businesses and the Property Fund all count. The Lekki Landlord dream is to reach ₦1,000,000 net worth.',
    links: [
      { label: 'How to Build Your Net Worth', href: '/guides/build-net-worth' },
      { label: 'Savings, bonds and LAPO', href: '/guides/savings-bonds-and-lapo' },
    ],
  },
  {
    id: 'can-i-send-money-to-players',
    group: 'money',
    question: 'Can I send money to other players?',
    answer:
      'Yes, to a player who has not blocked you. You need to verify your email before you can send money, and the other player does not need to accept the transfer. You can also set a transaction PIN.',
    links: [{ label: 'Money system', href: '/guides/money-system' }],
  },
  {
    id: 'how-do-i-pay-lapo',
    group: 'money',
    question: 'How do I pay off my LAPO loan?',
    answer:
      'Tap your Sim’s portrait to open the Sim panel, then use the LAPO card: tap “Pay ₦12,000 now” to pay one week, or tap “Pay it all off” twice to clear the loan. LAPO collects ₦12,000 every seven days from 10 AM, and a missed payment adds a 10% penalty.',
    links: [{ label: 'Savings, bonds and LAPO', href: '/guides/savings-bonds-and-lapo' }],
  },

  // Jobs & businesses
  {
    id: 'how-do-i-get-a-job',
    group: 'jobs',
    question: 'How do I get a job?',
    answer:
      'Open Phone → Jobs. Each of the 35 careers shows its pay per shift, work days and any skill requirement. Tap Apply — the button tells you whether you can start today, tomorrow or Monday. Some careers need a skill, such as Medicine (Fitness 3), Product Management (Coding 3) or Broadcasting (Comedy 3).',
    links: [
      { label: 'Lagos Life Jobs and Careers Explained', href: '/guides/jobs-and-careers-explained' },
      { label: 'Career explorer', href: '/jobs-and-careers' },
    ],
    featured: true,
  },
  {
    id: 'how-do-promotions-work',
    group: 'jobs',
    question: 'How do promotions work?',
    answer:
      'Each rank has grades I–IV with a 5% step between grades. You move up a grade after a shift ends at 100% performance once you have worked enough shifts at your grade. New ranks need a skill level (usually 1, 3, 5 or 7), Rep levels and 14 or 21 days in grade. The top post needs a board interview, which you can retry after 3 days if you fail.',
    links: [
      { label: 'How promotions, grades and ranks work', href: '/guides/job-promotions-and-ranks' },
      { label: 'How to improve your career', href: '/guides/how-to-improve-your-career' },
    ],
  },
  {
    id: 'how-do-i-start-a-business',
    group: 'jobs',
    question: 'How do I start a business?',
    answer:
      'Open Phone → Company → Register. Choose an industry, district and name (3–24 characters) and pay ₦50,000 to register. Setup costs range from ₦150,000 for a Food spot to ₦10,000,000 for a Tech startup. Set staff, pay a week’s wages up front, choose a manager and a pricing level. You can also buy ready-made Invest businesses from Phone → Invest.',
    links: [
      { label: 'How to start a business in Lagos Life', href: '/guides/how-to-start-a-business' },
      { label: 'Businesses & properties', href: '/businesses' },
    ],
    featured: true,
  },
  {
    id: 'how-do-properties-work',
    group: 'jobs',
    question: 'How do properties work?',
    answer:
      'Phone → Houses lists homes you can rent or buy in your city; rent is due every Saturday at 9 AM. Buying a home costs roughly a year’s rent, and moving into a rented home costs three weeks’ rent. You can live in one home per city and own up to 20. Separate from living: you can own up to 20 bare land plots and up to 5 rental properties that pay you rent.',
    links: [
      { label: 'Lagos Life Property and Investment Guide', href: '/guides/property-investment' },
      { label: 'Businesses and properties', href: '/businesses' },
    ],
  },
  {
    id: 'how-do-i-get-promoted-faster',
    group: 'jobs',
    question: 'What is the fastest way to earn more at work?',
    answer:
      'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus. Clock in within 90 minutes of your start time for Early bird (+3 performance). A degree adds up to 20% to your pay (plus 5% if it is related to the career), a short-course certificate adds 15% performance in its career, and a Master’s and PhD each add 5%.',
    links: [{ label: 'How to improve your career', href: '/guides/how-to-improve-your-career' }],
  },

  // Gameplay
  {
    id: 'how-do-i-explore-lagos',
    group: 'gameplay',
    question: 'How do I explore Lagos?',
    answer:
      'Open the map: it is a 3D view of the city from above. Tap a place to see what you can do there, who is there and how to get there, then choose a ride and tap Go. On the map you can also open billboards, visit neighbours, see Sea Plots, visit the Lagos State House and walk around Yaba.',
    links: [
      { label: 'Lagos Life Locations – Complete Directory', href: '/guides/lagos-life-locations' },
      { label: 'Location directory', href: '/locations' },
    ],
    featured: true,
  },
  {
    id: 'how-do-i-manage-needs',
    group: 'gameplay',
    question: 'How do I manage character needs?',
    answer:
      'You have six needs — Hunger, Energy, Fun, Social, Hygiene and Bladder — each between 0 and 100% and dropping in real time. Tap the need chip beside your face, or tap your face → Needs, to see the bars. Use something that meets the need, such as a fridge, bed or toilet at home, or a venue in the city. Below 20% a need warns you, and 0 Energy means you pass out.',
    links: [
      { label: 'How to manage your character’s daily needs', href: '/guides/daily-needs' },
      { label: 'Tips and tricks', href: '/guides/tips-and-tricks' },
    ],
    featured: true,
  },
  {
    id: 'how-do-i-interact-with-players',
    group: 'gameplay',
    question: 'How do I interact with other players?',
    answer:
      'Phone → Messages handles private chats with text, stickers and voice notes. Groups let you chat and plan meet-ups. Lagos Gist is the public feed, and venues, events, Live Court, LagosBet games and table games (Pool, Ayo Olopon, Whot, Ludo, Chess) all put you with other players.',
    links: [
      { label: 'Understanding relationships and social interactions', href: '/guides/relationships' },
      { label: 'Gameplay features explained', href: '/guides/gameplay-features' },
    ],
  },
  {
    id: 'how-do-i-access-locations',
    group: 'gameplay',
    question: 'How do I access locations?',
    answer:
      'Tap a place on the map and read its card. Choose a ride — trek is free, keke and danfo cost ₦100 + ₦5 a km, okada ₦150 + ₦8 a km, cab ₦300 + ₦15 a km, and your own car costs only fuel — then tap Go. Some places only open at certain hours; the place card shows them.',
    links: [
      { label: 'How to get around Lagos', href: '/guides/getting-around-lagos' },
      { label: 'Locations directory', href: '/locations' },
    ],
  },
  {
    id: 'how-do-i-get-technical-support',
    group: 'gameplay',
    question: 'Where can I get technical support?',
    answer:
      'For game problems, the official developers are the right contact: email support@vatar.com or visit the official Help pages at vatarverse.com/help. You can also use Phone → Support → Contact support inside the game. This fan site cannot access your account, payments or game data.',
    links: [{ label: 'Contact us', href: '/contact' }],
  },
  {
    id: 'how-do-i-play-with-friends',
    group: 'gameplay',
    question: 'Can I visit a friend’s home?',
    answer:
      'Yes. Tap their house on the map in your current city, or use their chat invite. A green dot means they are home, amber means online but out, and grey means away. Knock and wait; if they let you in, walk around and use their things. You can also host guests in your own home.',
    links: [{ label: 'Gameplay features explained', href: '/guides/gameplay-features' }],
  },

  // Safety
  {
    id: 'how-do-i-report-a-player',
    group: 'safety',
    question: 'How do I report or block a player?',
    answer:
      'Use the block and report options in the game: you can block or report a player, and a mute stops some chat and posting features for 24 hours. For serious safety issues, contact the official support team at support@vatar.com.',
    links: [{ label: 'Official wiki: safety', href: 'https://vatarverse.com/wiki/guide/social-safety-blocking-reporting-the-selling-filter-and-mutes' }],
  },
  {
    id: 'is-the-casino-real-gambling',
    group: 'safety',
    question: 'Is the casino or LagosBet real gambling?',
    answer:
      'No. The casino, LagosBet and lotto use game money only, and game money can never be cashed out. They are not in the teen city. The house always has an edge, so set a limit and take breaks.',
    links: [{ label: 'Official wiki: games of chance', href: 'https://vatarverse.com/wiki/games-of-chance' }],
  },
  {
    id: 'someone-took-my-account',
    group: 'safety',
    question: 'Someone got into my account. What should I do?',
    answer:
      'Tap “Not you? Report it” on the security alert, then contact official support through Phone → Support. This fan site cannot recover accounts; only the game’s support team can.',
    links: [{ label: 'Contact us', href: '/contact' }],
  },
  {
    id: 'is-this-the-official-site',
    group: 'safety',
    question: 'Is this the official Lagos Life website?',
    answer:
      'No. This is an independent, fan-made guide. We are not affiliated with Vatar World Nigeria Limited or the game’s developers. The official site is lagoslife.app (which redirects to vatarverse.com), and the official wiki is at vatarverse.com/wiki.',
    links: [{ label: 'Disclaimer', href: '/disclaimer' }],
  },
]

export const featuredFaqs = faqs.filter((faq) => faq.featured)

export const faqsByGroup = (group: FaqGroupSlug) => faqs.filter((faq) => faq.group === group)
