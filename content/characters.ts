import type { Character } from './types'

export const characters: Character[] = [
  // ───────────── Traits ─────────────
  {
    slug: 'hustler',
    name: 'Hustler',
    kind: 'Trait',
    glyph: 'HU',
    summary: 'Hustle grows 1.5× faster and work performance is 20% higher.',
    description:
      'The Hustler trait is built for the daily grind. It speeds up your Hustle skill and adds a flat 20% to work performance, which feeds directly into Employee of the shift bonuses and promotions.',
    effects: ['Hustle ×1.5', 'Work performance +20%'],
    advantages: [
      'Faster Hustle growth helps you meet the Hustle 3 hiring check for Civil Service.',
      'Better performance makes high grades and top ranks easier to reach.',
      'Hustle powers Hustle missions and business runs.',
    ],
    limitations: ['No effect on your six needs or their decay rates.'],
    tips: [
      'Pair Hustler with a skill trait such as Tech Bro or Sis, or with Owambe Spirit for a strong work-and-play build.',
      'Stack the work bonus with a degree and short-course certificates for the biggest shift pay.',
    ],
    relatedGuides: ['personality-traits', 'jobs-and-careers-explained', 'how-to-improve-your-career'],
    related: ['tech-bro-or-sis', 'lazy-bone'],
  },
  {
    slug: 'foodie',
    name: 'Foodie',
    kind: 'Trait',
    glyph: 'FO',
    summary: 'Cooking grows 1.6× faster and food is more fun.',
    description:
      'Foodie turns the kitchen into a power source. Cooking levels faster, and eating gives more Fun than it does for other Sims — so meals do double duty for Hunger and Fun.',
    effects: ['Cooking ×1.6', 'Food gives more Fun'],
    advantages: [
      'Home-cooked meals fix two needs at once: Hunger and Fun.',
      'Cooking is one of nine skills that reach level 10.',
      'Useful if you like low-cost home routines instead of paid venues.',
    ],
    limitations: ['Cooking is not a hiring requirement for any of the 35 listed careers.'],
    tips: [
      'Keep a stocked fridge at home so low Hunger warnings are cheap to fix.',
      'If you want a Chef career at Amala Shitta, this trait is a natural fit.',
    ],
    relatedGuides: ['personality-traits', 'daily-needs', 'how-to-make-money'],
    related: ['owambe-spirit', 'clean-pikin'],
  },
  {
    slug: 'owambe-spirit',
    name: 'Owambe Spirit',
    kind: 'Trait',
    glyph: 'OW',
    summary: 'Fun drains 1.3× faster, but parties give lots of Fun.',
    description:
      'Owambe Spirit is the party trait. Fun decays faster than usual, but parties top it up quickly, so your social schedule matters more than your sofa.',
    effects: ['Fun drains ×1.3', 'Parties give lots of Fun'],
    advantages: [
      'Events and parties are a fast Fun refill.',
      'Pairs well with a high Social life and nightlife venues.',
    ],
    limitations: [
      'Fun drains faster, so quiet days at home leave you Bored sooner.',
      'You will need a steady plan for Fun, especially while working long shifts.',
    ],
    tips: [
      'Plan at least one party, concert or nightlife visit a week.',
      'The Owambe season governor policy makes Fun 30% stronger city-wide.',
    ],
    relatedGuides: ['personality-traits', 'relationships', 'daily-needs'],
    related: ['night-crawler', 'foodie'],
  },
  {
    slug: 'gym-rat',
    name: 'Gym Rat',
    kind: 'Trait',
    glyph: 'GR',
    summary: 'Fitness grows 1.6× faster.',
    description:
      'Gym Rat accelerates Fitness, the skill that unlocks Aviation, Medicine and the Port Harcourt Oil & Gas career.',
    effects: ['Fitness ×1.6'],
    advantages: [
      'Get to Fitness 3 quickly to apply for three of the best-paying entry careers.',
      'Fitness also drives Football and Fitness Coach work.',
      'Faster skill growth means fewer sessions to reach level 10.',
    ],
    limitations: ['No direct bonus to shift pay or needs.'],
    tips: [
      'Train at i-Fitness in Ikoyi (open 5 AM – 10 PM) to build Fitness with venue actions.',
      'Apply for Aviation, Medicine or Oil & Gas as soon as you hit Fitness 3.',
    ],
    relatedGuides: ['personality-traits', 'school-and-skills', 'how-to-improve-your-career'],
    related: ['night-crawler', 'lazy-bone'],
  },
  {
    slug: 'smooth-talker',
    name: 'Smooth Talker',
    kind: 'Trait',
    glyph: 'ST',
    summary: 'Charisma grows 1.5× faster and socials go better.',
    description:
      'Smooth Talker speeds up Charisma and improves social outcomes. Charisma is the hiring requirement for Real Estate and the Abuja Civil Service (or Coding 2).',
    effects: ['Charisma ×1.5', 'Better socials'],
    advantages: [
      'Reach Charisma 3 for the Real Estate career at Ikoyi Golf Club.',
      'Charisma 2 opens the Abuja Civil Service route.',
      'Improved socials help with friendships, dating and the Everybody’s Padi dream.',
    ],
    limitations: ['No effect on needs or payslips by itself.'],
    tips: [
      'Use social venues and interactions to grow Charisma between shifts.',
      'Pair with Hustler for a strong Real Estate career build.',
    ],
    relatedGuides: ['personality-traits', 'relationships', 'jobs-and-careers-explained'],
    related: ['hustler', 'musical'],
  },
  {
    slug: 'lazy-bone',
    name: 'Lazy Bone',
    kind: 'Trait',
    glyph: 'LB',
    summary: 'Energy drains 0.7× — but work performance is 15% lower.',
    description:
      'Lazy Bone is the comfort trade-off. Energy lasts much longer, which means fewer trips to bed, but work performance drops by 15%.',
    effects: ['Energy drains ×0.7', 'Work performance −15%'],
    advantages: [
      'Longer days before Energy hits 0 and you pass out.',
      'Great for exploring, studying and social play instead of working shifts.',
    ],
    limitations: [
      'Lower performance slows grade progress and Employee of the shift bonuses.',
      'You will need the degree bonus or short courses to offset the pay loss.',
    ],
    tips: [
      'If you take a job, push performance back up with an Early bird clock-in (+3) and clean tasks.',
      'Pair with a skill trait and treat study as your main income multiplier.',
    ],
    relatedGuides: ['personality-traits', 'daily-needs', 'school-and-skills'],
    related: ['hustler', 'gym-rat'],
  },
  {
    slug: 'clean-pikin',
    name: 'Clean Pikin',
    kind: 'Trait',
    glyph: 'CP',
    summary: 'Hygiene drains 0.65× — the slowest-draining need in the game.',
    description:
      'Clean Pikin slows Hygiene decay dramatically, so you spend less time and money on showers and more time on everything else.',
    effects: ['Hygiene drains ×0.65'],
    advantages: [
      'Hygiene lasts far longer than the usual 29 hours from full to empty.',
      'Fewer Smelly moodlets, so your mood average stays higher.',
      'Cheap to run: showers and hygiene actions can be saved for later.',
    ],
    limitations: ['No bonus to skills, pay or other needs.'],
    tips: [
      'A good Hygiene bar protects your mood, and a mood over 40 makes skills grow 15% faster.',
      'Still keep an eye on Hygiene after long commutes or night trips.',
    ],
    relatedGuides: ['personality-traits', 'daily-needs', 'gameplay-features'],
    related: ['foodie', 'night-crawler'],
  },
  {
    slug: 'night-crawler',
    name: 'Night Crawler',
    kind: 'Trait',
    glyph: 'NC',
    summary: 'Energy drains 0.85×, drains less at night, and you love nightlife.',
    description:
      'Night Crawler suits players who prefer Lagos after dark. Energy drains more slowly overall, even less at night, and nightlife venues hit harder.',
    effects: ['Energy drains ×0.85', 'Less energy drain at night', 'Loves nightlife'],
    advantages: [
      'Nightclubs, lounges and the Shrine fit naturally with your schedule.',
      'Late DJ shifts at Quilox (10 PM – 5 AM) suit this trait.',
      'Energy lasts longer overall, like a milder Lazy Bone without the work penalty.',
    ],
    limitations: ['You will still run out of Energy if you skip sleep entirely.'],
    tips: [
      'Pair with Musical or Gym Rat and chase the DJ or Music careers.',
      'Remember the game catches up for at most 12 hours while you are away.',
    ],
    relatedGuides: ['personality-traits', 'daily-needs', 'getting-around-lagos'],
    related: ['owambe-spirit', 'musical'],
  },
  {
    slug: 'tech-bro-or-sis',
    name: 'Tech Bro or Sis',
    kind: 'Trait',
    glyph: 'TB',
    summary: 'Coding grows 1.6× faster.',
    description:
      'Tech Bro or Sis accelerates Coding, the skill behind the Tech career at CcHub, the Product Management career (Coding 3) and the Port Harcourt Oil & Gas route.',
    effects: ['Coding ×1.6'],
    advantages: [
      'Reach Coding 3 quickly for Product Management, one of the best-paid entry roles at ₦28,500–₦92,000 a shift.',
      'Coding 2 also unlocks the Abuja Civil Service route.',
      'Tech is a weekday career, so weekends stay free.',
    ],
    limitations: ['No bonus to needs or social play.'],
    tips: [
      'Pair with Hustler or Smooth Talker and target CcHub in Yaba.',
      'Start applying for Product Management the moment Coding reaches 3.',
    ],
    relatedGuides: ['personality-traits', 'school-and-skills', 'jobs-and-careers-explained'],
    related: ['hustler', 'musical'],
  },
  {
    slug: 'musical',
    name: 'Musical',
    kind: 'Trait',
    glyph: 'MU',
    summary: 'Music grows 1.6× faster.',
    description:
      'Musical accelerates Music, the skill tied to the Music career at New Afrika Shrine — the highest top-grade pay in the game — and the Afrobeats Star lifetime dream.',
    effects: ['Music ×1.6'],
    advantages: [
      'Reach Music level 10 faster to complete the Afrobeats Star dream.',
      'Music is one of the most rewarding skill tracks for career pay.',
      'Pair with Night Crawler for the Shrine and club scene.',
    ],
    limitations: ['Music work is mostly evening and night shift work.'],
    tips: [
      'Practice Music at home between shifts to level up without paying for venues.',
      'Music pay runs from ₦13,300 to ₦99,000 a shift — the climb is worth it.',
    ],
    relatedGuides: ['personality-traits', 'lifetime-dreams', 'jobs-and-careers-explained'],
    related: ['night-crawler', 'smooth-talker'],
  },

  // ───────────── Lifetime dreams ─────────────
  {
    slug: 'oga-at-the-top',
    name: 'Oga at the Top',
    kind: 'Dream',
    glyph: 'OT',
    summary: 'Reach the top of any career.',
    description:
      'Climb any one career ladder to its highest post. That usually means passing the board interview at the top rank, which can be retried every 3 days if you fail.',
    effects: ['Reward: a trophy and +20 blessings'],
    advantages: [
      'Naturally fits any career-focused playthrough.',
      'A finished ladder also earns a Certificate of excellence on your CV.',
    ],
    limitations: [
      'Higher ranks need skill levels, Rep levels and 14 or 21 days in grade, so expect roughly 7–8 weeks from Intern to the top.',
    ],
    tips: [
      'Pick a career that matches one of your two traits to reach the top sooner.',
      'A degree starts you one rank higher if it is a First or 2:1, which shortens the climb.',
      'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus that also speeds grade progress.',
    ],
    relatedGuides: ['lifetime-dreams', 'jobs-and-careers-explained', 'job-promotions-and-ranks'],
    related: ['lekki-landlord', 'afrobeats-star'],
  },
  {
    slug: 'lekki-landlord',
    name: 'Lekki Landlord',
    kind: 'Dream',
    glyph: 'LL',
    summary: 'Reach a net worth of ₦1,000,000.',
    description:
      'Build your net worth to one million Naira. Net worth adds up your wallet, savings and bonds, land, businesses, trailers, buses, cars, furniture and the Property Fund.',
    effects: ['Reward: a trophy and +20 blessings'],
    advantages: [
      'It rewards saving, investing and owning assets rather than just spending.',
      'Savings count towards net worth and cannot be robbed.',
    ],
    limitations: [
      'A property-heavy net worth can be illiquid: land and businesses still need to be sold to spend the money.',
    ],
    tips: [
      'Keep savings in the Naija Reserve Bank (0.5% a week) and buy bonds (2% after 7 days) once you have spare cash.',
      'Bare land compounds weekly, and Ibeju-Lekki has the fastest listed growth at 5% a week.',
      'Do not forget furniture, cars and the Property Fund — they all count.',
    ],
    relatedGuides: ['lifetime-dreams', 'build-net-worth', 'property-investment'],
    related: ['yaba-unicorn', 'oga-at-the-top'],
  },
  {
    slug: 'afrobeats-star',
    name: 'Afrobeats Star',
    kind: 'Dream',
    glyph: 'AS',
    summary: 'Reach Music level 10.',
    description:
      'Take the Music skill all the way to level 10. Music also powers the Music career at New Afrika Shrine.',
    effects: ['Reward: a trophy and +20 blessings'],
    advantages: [
      'Music 10 is the maximum skill level, so it is the only skill route that completes a dream.',
      'A Musical trait speeds this up by 1.6×.',
    ],
    limitations: [
      'Skills fade if you do not use them for 7 days — about one level every 20 days.',
    ],
    tips: [
      'Use Music at home and at the Shrine to keep the skill fresh and climbing.',
      'Keep your mood over 40: skills grow 15% faster when you are happy.',
      'Promote your tracks in clubs once you release music.',
    ],
    relatedGuides: ['lifetime-dreams', 'school-and-skills', 'how-to-make-money'],
    related: ['musical', 'everybodys-padi'],
  },
  {
    slug: 'everybodys-padi',
    name: 'Everybody’s Padi',
    kind: 'Dream',
    glyph: 'EP',
    summary: 'Become best friends with 4 people.',
    description:
      'Turn four relationships into best friendships. You can date up to 4 real players or one townsperson, and friendships grow through messages, visits and time together.',
    effects: ['Reward: a trophy and +20 blessings'],
    advantages: [
      'Fits social play: groups, Lagos Gist, venues and visits all help.',
      'Friendships also fill your Social need, which normally drains over about 33 hours.',
    ],
    limitations: [
      'Requires other players or townspeople; it cannot be rushed by working shifts alone.',
    ],
    tips: [
      'Send messages and visit friends at their homes — a green dot means they are home.',
      'Use Lagos Gist and groups to meet players who are online at the same time as you.',
      'Smooth Talker improves socials and helps friendships develop faster.',
    ],
    relatedGuides: ['lifetime-dreams', 'relationships', 'gameplay-features'],
    related: ['smooth-talker', 'afrobeats-star'],
  },
  {
    slug: 'yaba-unicorn',
    name: 'Yaba Unicorn',
    kind: 'Dream',
    glyph: 'YU',
    summary: 'Get funded at CcHub.',
    description:
      'Build a startup and win funding at CcHub in Yaba. The dream is built around the tech scene and the Coding skill.',
    effects: ['Reward: a trophy and +20 blessings'],
    advantages: [
      'Pairs well with Tech and Product Management careers at CcHub.',
      'A Tech Bro or Sis trait makes the Coding side faster.',
    ],
    limitations: [
      'The detailed funding requirements are not published in the official wiki — check the CcHub place card in-game for the current steps.',
    ],
    tips: [
      'Work at CcHub and grow Coding before you chase funding.',
      'Reach Coding 3 to open the Product Management career at the same hub.',
    ],
    relatedGuides: ['lifetime-dreams', 'character-creation', 'school-and-skills'],
    related: ['tech-bro-or-sis', 'lekki-landlord'],
  },

  // ───────────── Starting backgrounds ─────────────
  {
    slug: 'nepo-baby',
    name: 'Nepo Baby',
    kind: 'Background',
    glyph: 'NB',
    summary: '1 in 5 odds. Start with ₦500,000, Daddy’s car, a paid-for Lekki flat and a Branch Manager job.',
    description:
      'The birth lottery is rolled once per account. One time in five you are a Nepo Baby: you begin with ₦500,000, a Prado (Daddy’s car), a furnished Lekki flat with the rent paid by Daddy, and a connected job as Branch Manager in Lagos.',
    odds: '1 in 5',
    effects: [
      '₦500,000 starting cash',
      'Daddy’s car: a Prado you only pay fuel for',
      'Furnished Lekki mini-flat with rent paid',
      'A connected job as Branch Manager in Lagos',
    ],
    advantages: [
      'The biggest head start in the game: cash, a home, a vehicle and a job on day one.',
      'No weekly rent to worry about at the start.',
      'Bypasses the usual entry-grade job hunt.',
    ],
    limitations: [
      'The lottery is rolled once per account — you cannot reroll it.',
      'Lekki mini-flat is listed as available to Nepo Sims only.',
    ],
    tips: [
      'Own car travel costs ₦0 + ₦6 a km: only fuel, which is the cheapest paid ride in the game.',
      'Use the cash cushion to buy assets early — land and savings both count towards net worth.',
      'Keep working: the Branch Manager role is a career, not a permanent income.',
    ],
    relatedGuides: ['character-creation', 'getting-started', 'how-to-make-money'],
    related: ['lapo-baby', 'unilag-student-start'],
  },
  {
    slug: 'lapo-baby',
    name: 'LAPO Baby',
    kind: 'Background',
    glyph: 'LA',
    summary: 'Start with a ₦60,000 loan you repay as ₦12,000 a week, but every skill grows 25% faster.',
    description:
      'The more common birth lottery result: your home’s starting cash plus a ₦60,000 LAPO loan. You repay ₦12,000 a week for six weeks — ₦72,000 in total — and Hustle starts at level 2 while every skill grows 25% faster.',
    odds: 'The standard starter path (4 in 5)',
    effects: [
      '₦60,000 LAPO loan on top of your home’s starting cash',
      'Repay ₦12,000 every 7 days from 10 AM (₦72,000 total)',
      'Hustle starts at level 2',
      'Every skill grows 25% faster',
    ],
    advantages: [
      'The 25% skill-growth boost pays off for the whole life of the account.',
      'Hustle level 2 is a head start towards the Hustle 3 Civil Service requirement.',
      'The loan gives you working capital on day one.',
    ],
    limitations: [
      'A missed payment adds a 10% penalty to that week’s payment.',
      'LAPO is the only loan in the game — there is no other way to borrow.',
    ],
    tips: [
      'Pay LAPO early from the Sim panel: “Pay ₦12,000 now” covers a week, and “Pay it all off” appears twice to confirm.',
      'Prioritise a job before spending the loan on anything else.',
      'The growth boost applies to all nine skills, so train broadly early.',
    ],
    relatedGuides: ['character-creation', 'savings-bonds-and-lapo', 'getting-started'],
    related: ['nepo-baby', 'unilag-student-start'],
  },
  {
    slug: 'unilag-student-start',
    name: 'UNILAG Student Start',
    kind: 'Background',
    glyph: 'UN',
    summary: '₦14,000, a hall bunk at ₦1,200 a week, a ₦3,000 allowance every Monday, and your first fees paid.',
    description:
      'Choose the UNILAG student starting home to begin at the University of Lagos with a hall bunk, a small weekly allowance and your first fees already covered.',
    odds: 'Chosen as a starting home, not a lottery roll',
    effects: [
      '₦14,000 starting cash',
      'Hall bunk costing ₦1,200 a week',
      '₦3,000 allowance every Monday',
      'First fees paid',
    ],
    advantages: [
      'The lowest rent in the game: ₦1,200 a week.',
      'A guaranteed weekly allowance you can budget around.',
      'You start on the campus where degrees and postgraduate study live.',
    ],
    limitations: [
      'The smallest starting cash of any home.',
      'A bunk in a hall is a modest home: hosting and decoration options are limited compared with a flat.',
    ],
    tips: [
      'Study early: a First Class adds 20% to your pay and starts you one rank higher in a new job.',
      'A weekday job fits the student schedule; weekends are free for study or a side hustle.',
      'The ₦3,000 allowance arrives every Monday, so plan the week’s food around it.',
    ],
    relatedGuides: ['character-creation', 'school-and-skills', 'getting-started'],
    related: ['nepo-baby', 'lapo-baby'],
  },
]

export const charactersBySlug = Object.fromEntries(characters.map((c) => [c.slug, c])) as Record<string, Character>

export const characterKinds: Character['kind'][] = ['Trait', 'Dream', 'Background']

export const characterKindMeta: Record<Character['kind'], { label: string; plural: string; blurb: string }> = {
  Trait: {
    label: 'Trait',
    plural: 'Personality traits',
    blurb: 'Every Sim chooses exactly 2 traits. Each one changes a skill, a need or work.',
  },
  Dream: {
    label: 'Dream',
    plural: 'Lifetime dreams',
    blurb: 'Pick one lifetime aspiration. Completing it awards a trophy and +20 blessings. You can change your Dream once a week for free.',
  },
  Background: {
    label: 'Background',
    plural: 'Starting backgrounds',
    blurb: 'The birth lottery gives you Nepo Baby or LAPO Baby; your starting home sets your cash, rent and, at UNILAG, your student allowance.',
  },
}
