import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const tipArticles: Article[] = [
  {
    slug: 'tips-and-tricks',
    title: 'Lagos Life Tips and Tricks',
    seoTitle: 'Lagos Life Tips and Tricks: 30 Verified Strategies',
    description:
      'Thirty practical Lagos Life tips grouped by beginner, money, career, business, character and advanced play — all based on verified game mechanics.',
    category: 'tips',
    image: '/images/thumb-tips.webp',
    imageAlt: 'Illustration of a strategy notebook, pen and controller on a dark desk.',
    publishedAt: '2026-11-24',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life tips', 'Lagos Life tricks', 'Lagos Life strategy', 'Lagos Life guide tips'],
    featured: true,
    lede:
      'Every tip here comes from a mechanic we verified in the official wiki. None of them are rumours. Skim the section that matches where you are in the game.',
    blocks: [
      { type: 'h2', text: 'Beginner tips' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Replay the 7-step tour from Phone → Help & guide if you skipped it after moving in.',
          'Tick “Go automatically” in Phone → Jobs so your Sim never misses a shift.',
          'Clock in within 90 minutes of your start time for Early bird (+3 performance).',
          'Sleep, eat and use the toilet before logging off. The game catches up for at most 12 hours, so you wait in good shape.',
          'Tap a need chip beside your face to see all six bars — do not wait for the warning at 20%.',
          'Claim Today’s Hustle and the daily check-in every day. The all-three bonus is ₦15,000, 2 blessings and 80 Rep.',
        ],
      },
      { type: 'h2', text: 'Money tips' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Cook at home. A fridge meal covers Hunger cheaply; venue meals are for Fun and Social.',
          'Enter the daily gem hunt: even late finders get ₦3,000, first gets ₦50,000.',
          'Keep under ₦500 in your wallet and you get Sapa Don Hold Me (−10 mood). Keep a small float.',
          'Deposit spare cash in Naija Reserve Bank: 0.5% a week, and it cannot be robbed.',
          'Buy ₦10,000 bonds with money you can lock for 7 days — 2% beats savings.',
          'The first ₦1m of weekly income is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed.',
          'Pay LAPO on time: a missed ₦12,000 payment adds a 10% penalty.',
        ],
      },
      { type: 'h2', text: 'Career tips' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus.',
          'End shifts at 100% performance to move up a grade — each grade is 5% more pay.',
          'A UNILAG short course costs ₦1,000–₦4,000 a class and adds 15% performance in its career.',
          'A First Class degree adds 20% pay and starts new jobs one rank higher.',
          'Switch careers with the same skill to keep your rank; a different skill starts you at the bottom.',
          'Aviation, Medicine, Oil & Gas, Product Management, Broadcasting and Real Estate all need a level-3 skill. Check before you apply.',
        ],
      },
      { type: 'h2', text: 'Business tips' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Cash out your company till regularly — till money is not in your wallet until you do.',
          'Invest businesses pay at 6 PM and sell for 60% of the price. Never buy one with rent money.',
          'The POS Stand has the lowest daily costs in the early tier (₦2k), making it a forgiving first buy.',
          'Company rent arrears close a branch after 3 evenings.',
          'Land grows weekly and compounds. Ibeju-Lekki has the fastest listed growth at 5% a week.',
          'Sell land during a Market Rally, not a CBN Rate Hike.',
        ],
      },
      { type: 'h2', text: 'Character tips' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Mood above 40 makes skills grow 15% faster. Fix needs before you study.',
          'Foodie makes food more fun, Clean Pikin slows Hygiene drain, Lazy Bone slows Energy drain.',
          'Gym Rat, Tech Bro or Sis and Musical speed up the skills behind the best-paying careers.',
          'Use a skill at least once a week; after 7 days unused it starts to fade.',
          'Decorating your home can give up to +18 Fine House mood.',
        ],
      },
      { type: 'h2', text: 'Advanced strategies' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Check traffic under City ▾ before a danfo trip — a go-slow changes the real cost.',
          'Half-price danfo and keke rides apply during a Transport subsidy policy week.',
          'From ₦1bn net worth you enter VIP with bigger casino limits; bills, rent, bail, furniture and homes are never multiplied.',
          'Trailers earn in the evening; each has an 8% breakdown chance costing ₦95k, so plan the buffer.',
          'Buses lose 0.5% resale value a week while you own them. Sell ones you no longer run to stop mechanic bills.',
          'Move in on a Saturday rent cycle with a full buffer? Pay your week ahead on Friday and keep it in savings until Saturday 9 AM.',
        ],
      },
      {
        type: 'warning',
        title: 'Avoid gambling with your rent',
        text: 'The casino, LagosBet and lotto use game money only and the house always has an edge. Spraying cash at clubs is also a real expense: 20% goes to the DJ. Set a limit before either.',
      },
    ],
    faqs: [
      {
        question: 'What is the single best tip for new players?',
        answer: 'Get hired and turn on automatic work on day one. A career shift is the most reliable income in the game.',
      },
      {
        question: 'Do I need to spend real money in Lagos Life?',
        answer: 'No. Every tip in this guide works with free play. Top-ups are optional.',
      },
      {
        question: 'Are these tips based on real mechanics?',
        answer: 'Yes. Every tip is drawn from the official Lagos Life Wiki handbook version 77, checked on 25 December 2026.',
      },
    ],
    related: ['getting-started', 'how-to-make-money', 'how-to-improve-your-career', 'advanced-strategies'],
    sources: ['wiki-needs', 'wiki-jobs', 'wiki-school', 'wiki-bank', 'wiki-business', 'wiki-land', 'wiki-transport', 'wiki-whatsnew'],
  },
  {
    slug: '15-things-new-players-should-know',
    title: '15 Things Every New Lagos Life Player Should Know',
    seoTitle: '15 Lagos Life Tips Every New Player Should Know',
    description:
      'Fifteen concrete, verified things to know before you play Lagos Life: the daily loop, the six needs, work styles, rent day, LAPO, bonds, skills and more.',
    category: 'tips',
    image: '/images/thumb-beginner.webp',
    imageAlt: 'Illustration of a young Lagosian on a bed at night in a small Yaba room, lit by a phone.',
    publishedAt: '2026-12-02',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life tips for beginners', 'Lagos Life new player', 'things to know Lagos Life'],
    lede:
      'If you only read one page before playing Lagos Life, read this. Fifteen short, verified facts that will save you money, time and a lot of confusion in your first week.',
    blocks: [
      {
        type: 'list',
        ordered: true,
        items: [
          'You must be 13 or over, and your email address cannot be changed later — one email per account.',
          'Your Sim has six needs that drop in real time. Bladder is the fastest (about 14 hours from full to empty); Social is the slowest (about 33 hours).',
          'A need below 20% gives a warning, and 0 Energy makes you pass out with a −15 mood penalty.',
          'Mood comes from your average need plus feelings. Above 40, skills grow 15% faster.',
          'A shift lasts 60 real minutes, with one shift per work day, and you can go to work between 6 AM and 10 PM.',
          'You choose a work style each shift. Work Like Jaguda drains Energy and Fun; the other styles trade off differently.',
          'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus. Clock in early for +3 performance.',
          'Rent is due every Saturday at 9 AM, and you get no home rent for the first 24 hours of a new life.',
          'The birth lottery is rolled once per account: Nepo Baby (1 in 5) starts with ₦500,000, a car, a paid flat and a job; LAPO Baby gets a ₦60,000 loan and 25% faster skill growth.',
          'Game Naira is fictional. You can buy it with real money, but it can never be cashed out.',
          'Naija Reserve Bank savings earn 0.5% a week and cannot be robbed. Bonds pay 2% after 7 days and need ₦10,000.',
          'Income up to ₦1m a week is tax-free; above that it is a flat 7%. Bets, sales, gifts and transfers are never taxed.',
          'Invest businesses pay at 6 PM and sell for 60% of the price. About 1 day in 10 is a bad day.',
          'University costs ₦15,000 to be accepted at UNILAG and ₦20,000 per session. A First Class adds 20% pay and a rank.',
          'Two Seats is a free stranger-chat mode where you talk as 3D avatars — it needs no download and no real name.',
        ],
      },
      {
        type: 'tip',
        title: 'The one habit to build',
        text: 'Every time you log in: claim Today’s Hustle, check your needs, and make sure automatic work is on. Those three checks take a minute and keep your income and mood steady.',
      },
    ],
    faqs: [
      {
        question: 'How long should I play each day to make progress?',
        answer:
          'A 10-minute check-in for Today’s Hustle and needs plus one 60-minute shift is enough to progress steadily. Automatic work covers the shift when you queue it in advance.',
      },
      {
        question: 'What should I do first when I log in?',
        answer: 'Claim the Today’s Hustle check-in, tap the gift button for wishes, check your need bars, then start or queue your shift.',
      },
    ],
    related: ['getting-started', 'beginner-mistakes', 'how-to-start-playing', 'tips-and-tricks'],
    sources: ['wiki-sim', 'wiki-needs', 'wiki-jobs', 'wiki-homes', 'wiki-wallet', 'wiki-bank', 'wiki-school', 'wiki-whatsnew'],
  },
  {
    slug: 'progress-faster',
    title: 'Best Ways to Progress Faster in Lagos Life',
    seoTitle: 'Lagos Life: Best Ways to Progress Faster (30-Day Plan)',
    description:
      'A practical, verified plan to progress faster in Lagos Life: the multipliers that stack, the daily routine that works, and a 30-day path from day one to your first big upgrade.',
    category: 'tips',
    image: '/images/thumb-tips.webp',
    imageAlt: 'Illustration of a strategy notebook, pen and controller on a dark desk.',
    publishedAt: '2026-12-15',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life progress faster', 'Lagos Life fast progress', 'Lagos Life level up', 'Lagos Life tips'],
    lede:
      'Progress in Lagos Life is not about playing longer, it is about stacking the right multipliers: a good mood, the right trait, a cheap routine and one skill that unlocks a well-paid career. Here is the plan.',
    blocks: [
      { type: 'h2', text: 'The multipliers that stack' },
      {
        type: 'table',
        headers: ['Multiplier', 'What it gives you', 'How to get it'],
        rows: [
          ['Mood above 40', 'Skills grow 15% faster', 'Fix all six needs before you train'],
          ['Hustler trait', 'Work performance +20%', 'Choose it at character creation'],
          ['Skill traits', 'One skill grows 1.6×', 'Gym Rat, Tech Bro or Sis, Musical, Foodie'],
          ['LAPO start', 'All skills grow 25% faster', 'Birth lottery (4 in 5 odds)'],
          ['Short course', '+15% performance in its career', 'Phone → Courses, ₦1,000–₦4,000 a class'],
          ['Degree', 'Up to +20% pay (+5% if related)', 'UNILAG, Nile or Baze'],
          ['Master’s / PhD', '+5% each to every shift', 'Postgraduate study after a first degree'],
        ],
      },
      { type: 'h2', text: 'The daily routine (20 minutes minimum)' },
      {
        type: 'steps',
        items: [
          { title: 'Claim everything', body: 'Today’s Hustle check-in, the three missions and the daily gift. The all-three bonus is ₦15,000, 2 blessings and 80 Rep.' },
          { title: 'Check needs', body: 'Eat, shower, use the toilet and sleep if needed. Do not start a shift with a red bar.' },
          { title: 'Work your shift', body: 'Turn on automatic work, or go between 6 AM and 10 PM, pick a work style and finish the tasks.' },
          { title: 'One improvement', body: 'Train your target skill, attend a class, or run the gem hunt. One focused action beats five random taps.' },
          { title: 'Bank it', body: 'Move rent money to savings, buy a bond when you can, and check Money history.' },
        ],
      },
      { type: 'h2', text: 'Day-by-day: your first 30 days' },
      {
        type: 'table',
        headers: ['Days', 'Goal', 'What to do'],
        rows: [
          ['1–3', 'First income', 'Apply for a no-skill career, complete shifts, claim Today’s Hustle, open a savings account'],
          ['4–7', 'Learn the loop', 'Pay rent on time, cook at home, enter the gem hunt daily, open Phone → Life'],
          ['8–14', 'Unlock a skilled career', 'Train Fitness 3, Coding 3 or Charisma 3; take a short course; switch careers'],
          ['15–21', 'Start investing', 'Buy ₦10,000 bonds, keep a one-week buffer, consider the POS Stand at ₦500,000'],
          ['22–30', 'Compounding', 'Enrol at UNILAG if cash allows, or buy a cheap plot in Imota; buy a second business'],
        ],
      },
      { type: 'h2', text: 'Pick the right career early' },
      {
        type: 'p',
        text: 'The highest-paying opportunities for a new player are the careers that ask for a level-3 skill: Oil & Gas in Port Harcourt (₦28,500–₦96,000), Product Management (₦28,500–₦92,000), Medicine (₦28,500–₦90,000) and Aviation (₦27,600–₦95,000). Each needs Fitness 3 or Coding 3 — the fastest route is a matching trait plus a few sessions at the gym or at home.',
      },
      { type: 'h2', text: 'Habits that quietly slow players down' },
      {
        type: 'list',
        items: [
          'Letting social media or nightlife drain Energy before a shift.',
          'Buying a business before a one-week cash buffer exists.',
          'Training skills while your mood is low (losing 15% skill growth).',
          'Staying in a low-ceiling career out of habit — Trading tops out at ₦63,000 while Music reaches ₦99,000.',
          'Ignoring the daily gem hunt and Today’s Hustle. Together they are the easiest extra income in the game.',
        ],
      },
      {
        type: 'tip',
        title: 'Use Finance, then school',
        text: 'If you can afford only one: a short course (₦1,000–₦4,000 a class) gives 15% performance in a career immediately, while UNILAG costs ₦15,000 to be accepted and ₦20,000 a session before the degree pays off.',
      },
    ],
    faqs: [
      {
        question: 'What is the fastest way to level up skills?',
        answer:
          'Keep your mood above 40 for 15% faster skill growth, pick a trait that matches the skill, choose the LAPO start for 25% faster growth, and use the skill every day so it does not fade.',
      },
      {
        question: 'When should I switch to a better career?',
        answer:
          'As soon as the new career requires a skill you already have. Same skill keeps your rank, so check what carries over before confirming the switch.',
      },
      {
        question: 'Should I buy a business or go to university first?',
        answer:
          'University first if you plan a long career: up to 25% pay and a rank head start compounds for the life of the account. A business first if you need the daily income now.',
      },
    ],
    related: ['how-to-improve-your-career', 'tips-and-tricks', 'school-and-skills', 'how-to-make-money', 'advanced-strategies'],
    sources: ['wiki-needs', 'wiki-sim', 'wiki-jobs', 'wiki-careers', 'wiki-school', 'wiki-bank', 'wiki-business'],
  },
  {
    slug: 'advanced-strategies',
    title: 'Advanced Strategies for Experienced Players',
    seoTitle: 'Lagos Life Advanced Strategies: Events, Timing & Scaling',
    description:
      'Advanced Lagos Life strategy: timing land sales to events, business scaling, trailer and bus economics, tax thresholds, Big Man tiers, and how to spend blessings wisely.',
    category: 'tips',
    image: '/images/thumb-locations.webp',
    imageAlt: 'Illustration of a stylized map of Lagos with pins and glowing route lines.',
    publishedAt: '2026-12-16',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life advanced tips', 'Lagos Life strategy', 'Lagos Life late game', 'Lagos Life investing'],
    lede:
      'Once you have a career, savings and a first business, the game becomes about timing and allocation. These are the strategies experienced players use with the verified mechanics — no exploits, no rumours.',
    blocks: [
      { type: 'h2', text: '1. Time land purchases to events' },
      {
        type: 'p',
        text: 'Land values move during events and keep moving until the event ends. Events like a Market Rally lift Banana Island +6%, while a CBN Rate Hike cuts it −6%. Buying during a dip and selling during a rally changes your return far more than the weekly growth rate.',
      },
      {
        type: 'table',
        headers: ['Situation', 'Best move'],
        rows: [
          ['CBN Rate Hike active', 'Hold; buy Banana Island or Lekki Phase 2 only if you plan to wait out the dip'],
          ['Market Rally active', 'Good time to sell land you no longer need'],
          ['Fintech Boom active', 'Favour Ibeju-Lekki, Lekki Phase 2 and Epe'],
          ['Naira Slides active', 'Banana Island (+3%) and Lekki Phase 2 (+2%) benefit'],
          ['Lagos Flooding (rainy months)', 'Waterfront and Lekki plots fall — wait'],
        ],
      },
      { type: 'h2', text: '2. Think in payback periods, not prices' },
      {
        type: 'p',
        text: 'The Quilox Share at ₦250m looks like the best business because it earns up to ₦3.6m a day. But at midpoint takings minus daily costs, it takes roughly five months to pay for itself, and a single bad day costs roughly a day’s profit at a much larger scale. The POS Stand at ₦500,000 pays back in about two and a half months and a bad day costs a few thousand Naira.',
      },
      {
        type: 'list',
        items: [
          'Keep a reserve of at least 10 bad days of costs for the businesses you own.',
          'Assurance insurance can soften the effect of bad economic weeks on businesses, trailers and buses.',
          'Invest businesses sell for 60% of the price, so only buy what you plan to keep.',
        ],
      },
      { type: 'h2', text: '3. Know when to cash out the till' },
      {
        type: 'p',
        text: 'Company takings sit in the till until you tap Cash out. Till money is not in your wallet. Cash out every session, and move rent money into Naija Reserve Bank savings where it cannot be robbed.',
      },
      { type: 'h2', text: '4. Use the tax threshold' },
      {
        type: 'p',
        text: 'The first ₦1m of weekly income is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed. This means shift income is the taxed part of your earnings and asset sales are not — another reason to move money into assets and savings.',
      },
      { type: 'h2', text: '5. Own a car for fuel-only travel' },
      {
        type: 'p',
        text: 'Your own car costs ₦0 + ₦6 a km against a cab at ₦300 + ₦15 a km. If you travel a lot inside a city, a car pays for itself in fares. Nepo Babies start with a Prado, and everyone else can buy one at a showroom such as Polanco Motors.',
      },
      { type: 'h2', text: '6. Climb the Forbes ladder deliberately' },
      {
        type: 'p',
        text: 'Phone → Forbes shows the top 50 by net worth and your rank. From ₦1bn you reach the VIP tier with bigger casino limits, from ₦100bn you are a Big Man, and from ₦1tn Oba’s table pays up to ×3. Bills, rent, bail, furniture, homes and money to players are never multiplied, so fixed costs stay the same.',
      },
      { type: 'h2', text: '7. Spend blessings on permanent perks' },
      {
        type: 'p',
        text: 'Wishes pay 1–4 blessings each, and perks cost 6–25 blessings and last forever. The official examples include Steel Bladder (6), Connected (10, 10% off Buy), Juice (12, +25% work performance), Fast Learner (14, skills +20%), Power Napper (18, sleep 30% faster), Good Vibes (25, good moods last 50% longer) and some at 25 for other effects.',
      },
      { type: 'h2', text: '8. Plan the week around the governor' },
      {
        type: 'list',
        items: [
          'Minimum wage week: work every shift you can, pay rises 15%.',
          'Transport subsidy week: explore, switch cities, visit far venues.',
          'Food subsidy week: eat out more cheaply, or cook with subsidised food.',
          'Owambe season: attend parties — Fun is 30% stronger.',
          'Steady light: fewer power cuts around the home.',
        ],
      },
      {
        type: 'warning',
        title: 'What not to do at any level',
        text: 'Never risk rent money on LagosBet, the casino or spraying cash, and never leave a company’s rent unpaid for three evenings. High-level players lose more money to those two mistakes than to any event.',
      },
    ],
    faqs: [
      {
        question: 'What is the best business for the late game?',
        answer:
          'It depends on your buffer. Companies and bus companies have the highest ceilings (₦20m an evening across units and ₦5m a night per bus company), while Quilox Share is the best single Invest business at ₦1.8m–₦3.6m a day.',
      },
      {
        question: 'How do Big Man prices work?',
        answer:
          'They scale with net worth at higher tiers. VIP from ₦1bn and Big Man from ₦100bn pay list prices; from ₦1tn Oba’s table pays up to ×3. Bills, rent, bail, furniture, homes and money to players are never multiplied.',
      },
      {
        question: 'Are there any legitimate ways to avoid tax?',
        answer:
          'Tax applies only to weekly income above ₦1m. Bets, sales, gifts and transfers are never taxed, so money held in assets rather than weekly income avoids the 7% rate.',
      },
    ],
    related: ['progress-faster', 'build-net-worth', 'property-investment', 'businesses-and-properties', 'game-economy'],
    sources: ['wiki-land', 'wiki-business', 'wiki-bank', 'wiki-whatsnew', 'wiki-government', 'wiki-transport', 'wiki-jobs'],
  },
  {
    slug: 'beginner-mistakes',
    title: 'Beginner Mistakes to Avoid in Lagos Life',
    seoTitle: 'Lagos Life Beginner Mistakes: 10 Costly Errors to Avoid',
    description:
      'The ten most common Lagos Life beginner mistakes — from letting Energy hit zero to buying a business before rent — each with the verified fix.',
    category: 'tips',
    image: '/images/thumb-beginner.webp',
    imageAlt: 'Illustration of a young Lagosian on a bed at night in a small Yaba room, lit by a phone.',
    publishedAt: '2026-12-17',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life mistakes', 'Lagos Life beginner tips', 'Lagos Life guide for beginners'],
    lede:
      'Most new players lose their first week to the same handful of mistakes. Here are the ten we see most often, what each one costs, and the one-line fix.',
    blocks: [
      { type: 'h2', text: '1. Letting a need hit zero' },
      {
        type: 'p',
        text: 'At 0 Energy you pass out and get Slept on the Floor (−15 mood). At 0 Bladder you have an accident: Hygiene drops by 60 and you get Embarrassed (−25 for 4 hours). A need below 20% warns you — act on the warning.',
      },
      { type: 'h2', text: '2. Spending the whole wallet at venues' },
      {
        type: 'p',
        text: 'Venue meals and actions are convenient but cost game money every time, and actions take game time. Cook at home for routine Hunger; keep venues for Fun and Social. If you have under ₦500 you get the Sapa Don Hold Me feeling (−10).',
      },
      { type: 'h2', text: '3. Missing rent day' },
      {
        type: 'p',
        text: 'Rent is due every Saturday at 9 AM. Owing more than two weeks’ rent can get you evicted, except from the cheapest room in your city, and owing anything gives Landlord Palava (−20 mood). Move rent money to savings on Friday.',
      },
      { type: 'h2', text: '4. Missing LAPO payments' },
      {
        type: 'p',
        text: 'LAPO collects ₦12,000 every seven days from 10 AM, and a missed payment adds a 10% penalty. Pay from the Sim panel: “Pay ₦12,000 now” covers a week, “Pay it all off” (tap twice) clears it.',
      },
      { type: 'h2', text: '5. Applying for careers you cannot get' },
      {
        type: 'p',
        text: 'Medicine needs Fitness 3, Product Management needs Coding 3, Broadcasting needs Comedy 3, Real Estate needs Charisma 3, and Lagos Civil Service needs Hustle 3. Train the skill first, then apply.',
      },
      { type: 'h2', text: '6. Switching careers without checking the rank' },
      {
        type: 'p',
        text: 'The same skill keeps your rank, a related skill drops one rank, and a different skill starts you at the bottom. Read the switch prompt before confirming.',
      },
      { type: 'h2', text: '7. Buying a business before the buffer' },
      {
        type: 'p',
        text: 'Invest businesses pay at 6 PM, but about 1 day in 10 is a bad day costing roughly a day’s profit, and selling returns only 60% of the price. Keep one week of rent and food in your wallet before you buy.',
      },
      { type: 'h2', text: '8. Letting skills fade' },
      {
        type: 'p',
        text: 'After 7 days without using a skill it fades by about one level every 20 days, though it never drops more than 2 below your best or below half your best. Use each skill you care about at least once a week.',
      },
      { type: 'h2', text: '9. Relying on crime or gambling' },
      {
        type: 'p',
        text: 'The official wiki says on average crime doesn’t pay. Each earlier arrest raises the fine, and bail is 40% of the fine. The casino, LagosBet and lotto are game-money only and the house always has an edge.',
      },
      { type: 'h2', text: '10. Treating the birth lottery as the end of the story' },
      {
        type: 'p',
        text: 'A Nepo Baby has a head start, but a LAPO Baby grows every skill 25% faster for the life of the account. Neither start decides the game — the daily loop does.',
      },
      {
        type: 'tip',
        title: 'The 60-second pre-logout check',
        text: 'Before logging off: eat, sleep, use the toilet, and check your wallet has more than ₦500. The game catches up for at most 12 hours, so you will come back to a Sim in good shape.',
      },
    ],
    faqs: [
      {
        question: 'What is the worst beginner mistake?',
        answer: 'Letting a need hit zero before a shift. Passing out or having an accident ruins your mood, and a low mood slows every skill.',
      },
      {
        question: 'Should I ever sell a business?',
        answer: 'Only when you need to reallocate — Invest businesses sell for 60% of the purchase price, so you lose 40% of what you paid.',
      },
    ],
    related: ['getting-started', 'daily-needs', 'avoid-running-out-of-money', '15-things-new-players-should-know'],
    sources: ['wiki-needs', 'wiki-homes', 'wiki-bank', 'wiki-jobs', 'wiki-business', 'wiki-land'],
  },
  {
    slug: 'how-to-improve-your-career',
    title: 'How to Improve Your Career in Lagos Life',
    seoTitle: 'How to Improve Your Career in Lagos Life: 8 Proven Ways',
    description:
      'Eight verified ways to earn more and rise faster in your Lagos Life career: performance, degrees, short courses, timing, traits, switching jobs and choosing the best ladder.',
    category: 'tips',
    image: '/images/thumb-jobs.webp',
    imageAlt: 'Illustration of a Lagos office district at blue hour with glass towers and danfo buses.',
    publishedAt: '2026-12-18',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life career tips', 'Lagos Life promotion tips', 'Lagos Life earn more', 'Lagos Life job tips'],
    lede:
      'Your career is the engine that pays for land, businesses and degrees. These eight levers are the ones that actually move your pay and rank in Lagos Life — and each one is verified in the official wiki.',
    blocks: [
      { type: 'h2', text: '1. Hit 100% performance every shift' },
      {
        type: 'p',
        text: 'You move up a grade after a shift ends at 100% performance and you have worked enough shifts at your grade. Clock in within 90 minutes of your start time for Early bird (+3 performance) and complete every pop-up task within 2 minutes.',
      },
      { type: 'h2', text: '2. Win four tasks for the 15% bonus' },
      {
        type: 'p',
        text: 'Win 4 tasks in a shift and you get Employee of the shift plus a 15% pay bonus. That is the biggest single-shift pay lever in the game — and it compounds with degrees and certificates.',
      },
      { type: 'h2', text: '3. Pick a career with a high ceiling' },
      {
        type: 'table',
        headers: ['Career', 'Entry', 'Top grade', 'Requirement'],
        rows: [
          ['Music', '₦13,300', '₦99,000', 'None'],
          ['Oil & Gas (PH)', '₦28,500', '₦96,000', 'Fitness 3 or Coding 3'],
          ['Aviation', '₦27,600', '₦95,000', 'Fitness 3'],
          ['DJ', '₦14,900', '₦93,000', 'None'],
          ['Product Management', '₦28,500', '₦92,000', 'Coding 3'],
          ['Content Creator', '₦11,900', '₦90,000', 'None'],
          ['Medicine', '₦28,500', '₦90,000', 'Fitness 3'],
          ['Real Estate', '₦25,700', '₦88,000', 'Charisma 3'],
        ],
      },
      {
        type: 'p',
        text: 'No-skill careers are fine for a start, but if you never switch, you are leaving money on the table: Music tops out at ₦99,000 against Retail’s ₦60,000.',
      },
      { type: 'h2', text: '4. Add a degree or short course' },
      {
        type: 'list',
        items: [
          'A First Class degree adds 20% to your pay plus 5% if the degree is related to your career, and starts you one rank higher.',
          'A short course costs ₦1,000–₦4,000 a class and adds 15% performance in its career. You can take up to 2 lessons a day.',
          'A Master’s costs ₦150,000 and adds 5% to every shift; a PhD costs ₦400,000 and adds another 5%.',
        ],
      },
      { type: 'h2', text: '5. Match your trait to your craft' },
      {
        type: 'p',
        text: 'Hustler adds 20% work performance. Gym Rat, Tech Bro or Sis and Musical speed up the skills behind the highest-paying careers by 1.6×. Smooth Talker speeds up Charisma for Real Estate. Pick a career that uses your traits.',
      },
      { type: 'h2', text: '6. Work when the governor pays more' },
      {
        type: 'p',
        text: 'When the Governor sets the Minimum wage policy, every shift pays 15% more city-wide. Plan your work week around it if it comes up.',
      },
      { type: 'h2', text: '7. Switch smartly' },
      {
        type: 'list',
        items: [
          'Same skill keeps your rank; related skill drops one rank; different skill starts at the bottom.',
          'There is no cooldown, but you cannot work a second shift on the same day.',
          'Banking, Law and airline careers can follow you to Abuja or Port Harcourt with your rank and grade intact.',
        ],
      },
      { type: 'h2', text: '8. Use working styles wisely' },
      {
        type: 'p',
        text: 'Work Like Jaguda drains Energy and Fun, so it is a poor choice before a long session. Pair a demanding style with a meal and a full Energy bar, and let your mood stay above 40 so skills keep growing.',
      },
      {
        type: 'tip',
        title: 'Plan a career switch checklist',
        text: '1) Find the target career in our explorer. 2) Check its skill requirement. 3) Train that skill to level 3. 4) Take its short course. 5) Switch when it shows “rank carries over”.',
      },
    ],
    faqs: [
      {
        question: 'What gives the biggest career pay boost?',
        answer:
          'Employee of the shift (+15%) plus a First Class degree in a related field (+25%) plus a short course (15% performance) plus a Master’s and PhD (+5% each). They stack.',
      },
      {
        question: 'Should I quit my job to study?',
        answer:
          'You do not need to quit. Weekday careers leave weekends free, and there is no penalty for missing shifts. Keep the income and study around it.',
      },
      {
        question: 'Which career pays the most in Lagos Life?',
        answer: 'Music at New Afrika Shrine has the highest top-grade pay at ₦99,000 a shift. Oil & Gas in Port Harcourt is next at ₦96,000.',
      },
    ],
    related: ['jobs-and-careers-explained', 'job-promotions-and-ranks', 'school-and-skills', 'progress-faster'],
    sources: ['wiki-jobs', 'wiki-careers', 'wiki-school', 'wiki-government', 'wiki-needs'],
  },
]
