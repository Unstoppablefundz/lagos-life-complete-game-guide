import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const beginnerArticles: Article[] = [
  {
    slug: 'what-is-lagos-life',
    title: 'What Is Lagos Life? Complete Game Overview',
    seoTitle: 'What Is Lagos Life? Complete Game Overview (2026)',
    description:
      'Lagos Life is a free multiplayer life-simulation game set in Lagos, Abuja and Port Harcourt. Here is what the game is, how it plays and what makes it different.',
    category: 'beginner',
    image: '/images/hero-lagos.webp',
    imageAlt: 'Illustration of Lagos at dusk with the Third Mainland Bridge and the city skyline.',
    publishedAt: '2026-11-18',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life game', 'what is Lagos Life', 'Lagos Life overview', 'Vatar', 'Lagos Life gameplay'],
    featured: true,
    lede:
      'Lagos Life is a free online life-simulation game set in real African cities. You create a character, rent a home, work a career, ride danfos across town, run businesses and build a social life alongside thousands of other players. Here is the full picture before you create your first Sim.',
    blocks: [
      { type: 'h2', text: 'What kind of game is Lagos Life?' },
      {
        type: 'p',
        text: 'Lagos Life is a browser-based life simulation with a shared, persistent city. It borrows the rhythm of classic life-sim games — needs, jobs, relationships, homes — and sets it in Lagos, with the slang, transport, food, music and money culture of the city built into the systems rather than painted on top.',
      },
      {
        type: 'p',
        text: 'The game first launched as Lagos Life and is now part of Vatar. The official About page describes Vatar, first known as Lagos Life, as a free online life game set in real African cities. The game started in Lagos and now covers Port Harcourt, Abuja, Accra, Kumasi and Tema. The Nigerian cities — Lagos, Abuja and Port Harcourt — are the ones documented in the official wiki’s places, careers and maps.',
      },
      {
        type: 'table',
        headers: ['Fact', 'Detail'],
        rows: [
          ['Game category', 'Free multiplayer life simulation and social game'],
          ['Developer', 'Vatar World Nigeria Limited, a games company based in Lagos, Nigeria'],
          ['Platforms', 'Web browser at lagoslife.app (redirects to vatarverse.com), plus the Vatar app on Android and iPhone'],
          ['Price', 'Free to play, funded by optional in-game purchases and advertising'],
          ['Cities', 'Lagos, Abuja and Port Harcourt in the official wiki; Vatar also lists Accra, Kumasi and Tema'],
          ['Players', 'Online multiplayer — real players share the city with you'],
          ['Age', '13+ for an account; 18+ to run for office or vote'],
          ['Currency', 'Game Naira (₦) — fictional, never cashable'],
        ],
        caption: 'Verified against the official About page and Lagos Life Wiki on 25 December 2026.',
      },
      { type: 'h2', text: 'What do you actually do in Lagos Life?' },
      {
        type: 'p',
        text: 'A normal session is a loop of five things: keep your Sim healthy, earn money, improve your skills, grow your assets, and spend time with other people in the city. The game never forces one path — you can be a nurse who studies for a law degree at night, a DJ studying at UNILAG, or a trader who quietly builds a property portfolio.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Keep six needs above 20%: Hunger, Energy, Fun, Social, Hygiene and Bladder.',
          'Work a career shift, usually 60 real minutes, for pay that grows with your grade and rank.',
          'Study at a university or take short courses to raise your pay and unlock careers.',
          'Spend and invest: rent a home, buy land, open a business, save in the bank or buy bonds.',
          'Live in the city: meet players at venues, join events, vote in elections, visit homes.',
        ],
      },
      { type: 'h2', text: 'The five systems that shape every session' },
      { type: 'h3', text: '1. Needs, mood and skills' },
      {
        type: 'p',
        text: 'Six needs run from 0–100% and drop in real time. Your mood is calculated from the average need plus your feelings, and a mood above 40 makes every skill grow 15% faster. Skills — Cooking, Charisma, Fitness, Coding, Music, Hustle, Dance, Comedy and Photography — run from level 0 to 10 and gate the best careers.',
      },
      { type: 'h3', text: '2. Careers and shifts' },
      {
        type: 'p',
        text: 'There are 35 careers across the three Nigerian cities, from Airport Staff and Banking to DJ, Music, Oil & Gas and Law. Each career pays per shift, with one shift on each work day. Some need a skill before they will hire you, such as Medicine (Fitness 3) or Product Management (Coding 3).',
      },
      { type: 'h3', text: '3. Money and assets' },
      {
        type: 'p',
        text: 'Your wallet is the cash you carry. Net worth also counts savings, bonds, land, businesses, trailers, buses, cars, furniture and the Lagos Property Fund. The Naija Reserve Bank pays 0.5% a week on savings, bonds return 2% after seven days, and the Invest app sells businesses that pay at 6 PM every day.',
      },
      { type: 'h3', text: '4. Property and businesses' },
      {
        type: 'p',
        text: 'Rent a home for as little as ₦2,400 a week in Mushin, or work towards buying one. Buy bare land in Imota, Ikorodu, Epe, Ibeju-Lekki, Lekki Phase 2 or Banana Island — each plot grows in value every week — then build a house on it stage by stage.',
      },
      { type: 'h3', text: '5. A shared city' },
      {
        type: 'p',
        text: 'Real players hold city jobs such as judge, police, detective, doctor and DJ. Players run for Governor, Senator and President; the Governor sets one city-wide policy a day, from transport subsidies to Owambe season. You can date, marry, have children, host weddings, take someone to Live Court, or just trade spares from the City Album.',
      },
      { type: 'h2', text: 'What makes Lagos Life different from other life sims?' },
      {
        type: 'list',
        items: [
          'The city is the culture: danfo, keke and okada rides; amala at a Surulere buka; Quilox at 10 PM; the New Afrika Shrine for music.',
          'Nigeria-specific money systems: LAPO starter loans, the Naija Reserve Bank, the Lagos Property Fund, Big Man prices and even an EFCC file.',
          'A real election: players vote in person at Polling Unit 001 for a Governor who can change the rules for everyone that day.',
          'A public feed, voice notes, stickers, video apps like Vbook and Vgram, and Two Seats stranger chat as 3D avatars.',
          'A live handbook: the official wiki is republished with every build. At the time of writing it lists 85 guides, 188 places and 35 careers.',
        ],
      },
      {
        type: 'warning',
        title: 'Game Naira is not real money',
        text: 'Everything you win, earn or buy in Lagos Life is game money. You can top up the game wallet with real money, but game money can never be withdrawn or cashed out. Never buy or sell accounts, and never send real money to players outside the official top-up flow.',
      },
      {
        type: 'note',
        title: 'About this guide',
        text: 'This is an independent fan-made guide. We are not affiliated with Vatar World Nigeria Limited. Every number in this article was checked against the official Lagos Life Wiki handbook version 77, which applies to the game as of 25 December 2026 (build 1798199166).',
      },
    ],
    faqs: [
      {
        question: 'Is Lagos Life the same game as Vatar?',
        answer:
          'The official About page says “Vatar, first known as Lagos Life”. Lagos Life is the name the game launched with in the Lagos city, and it remains the name of the official Lagos Life Wiki handbook. The game now sits inside the wider Vatar service.',
      },
      {
        question: 'Is Lagos Life free to play?',
        answer:
          'Yes. It is free to play and paid for by optional in-game purchases and advertising.',
      },
      {
        question: 'Can I play Lagos Life on a phone?',
        answer:
          'Yes. Play in a mobile browser, or install the Vatar app on Android or iPhone. On iPhone, add Lagos Life to your Home Screen for notifications.',
      },
      {
        question: 'Is Lagos Life a single-player game?',
        answer:
          'No, it is multiplayer. You share the city with real players, play table games and LagosBet against them, vote in elections and can visit their homes.',
      },
    ],
    related: ['how-to-start-playing', 'getting-started', 'gameplay-features', 'jobs-and-careers-explained'],
    sources: ['about', 'wiki-home', 'wiki-sim', 'wiki-jobs', 'wiki-places', 'wiki-needs'],
  },
  {
    slug: 'how-to-start-playing',
    title: 'How to Start Playing Lagos Life',
    seoTitle: 'How to Start Playing Lagos Life: Account, Sim & First Day',
    description:
      'A step-by-step walkthrough of your first Lagos Life day: create an account, build your Sim, choose a starter home, learn the screen and get your first job.',
    category: 'beginner',
    image: '/images/thumb-beginner.webp',
    imageAlt: 'Illustration of a young Lagosian on a bed at night in a small Yaba room, lit by a phone.',
    publishedAt: '2026-11-20',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['how to play Lagos Life', 'Lagos Life sign up', 'Lagos Life account', 'Lagos Life tutorial'],
    featured: true,
    lede:
      'Starting Lagos Life takes about ten minutes: an account, a Sim, a starter home and your first job. This walkthrough follows the exact steps in the official wiki so your first day goes smoothly.',
    blocks: [
      { type: 'h2', text: 'Before you start: what you need' },
      {
        type: 'list',
        items: [
          'An email address that has not been used for another Lagos Life account — you cannot change your email later.',
          'A username of 3 to 20 characters. This is also your Sim’s name, and you can change it later once every 30 days.',
          'A password of at least 8 characters.',
          'Your date of birth. You must be 13 or over to have an account.',
        ],
      },
      { type: 'h2', text: 'Step 1: Create your account' },
      {
        type: 'steps',
        items: [
          {
            title: 'Open the title screen',
            body: 'Go to lagoslife.app in your browser (it redirects to vatarverse.com) or open the Vatar app. On the title screen, tap Start a new life → Create account.',
          },
          {
            title: 'Fill in your details',
            body: 'Enter your name (up to 24 characters), your username, a password of at least 8 characters and your email address.',
          },
          {
            title: 'Confirm your date of birth',
            body: 'Choose the day, month and year, then confirm it. If you are under 13 you cannot create an account.',
          },
          {
            title: 'Accept the terms and sign up',
            body: 'Tick “I agree to the Terms…”, then tap “Sign up · it’s free”.',
          },
        ],
      },
      { type: 'h2', text: 'Step 2: Create your Sim in five steps' },
      {
        type: 'p',
        text: 'Creating your character is a five-step flow: Look → Personality → Dream → Birth lottery → Home. You can take your time — you only do this once per life.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Look',
            body: 'Choose Woman or Man, then a hairstyle, outfit, fabric, skin tone and colours. For a Man you can also choose a beard style under Hair → Facial hair. Drag to spin your Sim around, or tap the shuffle button to randomise.',
          },
          {
            title: 'Personality',
            body: 'Choose exactly 2 traits from ten options. Traits change real numbers: Hustler adds 20% work performance, Gym Rat grows Fitness 1.6× faster, Lazy Bone cuts work performance by 15% but slows Energy drain.',
          },
          {
            title: 'Dream',
            body: 'Pick one lifetime aspiration from five: Oga at the Top, Lekki Landlord, Afrobeats Star, Everybody’s Padi or Yaba Unicorn. Completing it gives a trophy and +20 blessings.',
          },
          {
            title: 'Birth lottery',
            body: 'Roll once for Nepo Baby (1 in 5) or LAPO Baby. This roll happens once per account and cannot be rerolled.',
          },
          {
            title: 'Home',
            body: 'Choose a starting home. Each card shows your starting cash and weekly rent. Tap Move in when you are ready.',
          },
        ],
      },
      { type: 'h2', text: 'Step 3: Pick the right starter home' },
      {
        type: 'table',
        headers: ['Starting home', 'Starting cash', 'Rent per week'],
        rows: [
          ['Mushin face-me-I-face-you', '₦16,000', '₦2,400'],
          ['Yaba self-contain', '₦36,000', '₦6,000'],
          ['Lekki mini-flat (Nepo only)', '₦104,000', '₦17,000'],
          ['UNILAG student start', '₦14,000 + ₦3,000 every Monday', '₦1,200 hall bunk'],
        ],
        caption: 'Rent is due on Saturdays. You pay no home rent during the first 24 hours of a new life.',
      },
      {
        type: 'p',
        text: 'The UNILAG student start is for future graduates: your first fees are paid, you get a ₦3,000 allowance every Monday, and the university is where you study for the degree bonus that adds up to 20% to shift pay. Mushin is the cheapest way to keep costs low while you find your feet.',
      },
      { type: 'h2', text: 'Step 4: Learn the screen' },
      {
        type: 'list',
        items: [
          'Top bar: your money, your needs and how many players have been active today.',
          'Your face and need chips: tap a need chip beside your face, or your face → Needs, to see all six bars and your feelings.',
          'The dock: quick actions and your queued actions. You can queue up to 6 actions; tap one to cancel it.',
          'The phone: the menu for everything that is not a place. Tap the round phone button to open it.',
          'The map: a 3D view of the city. Tap a place to see what you can do there and how to get there.',
        ],
      },
      {
        type: 'tip',
        title: 'Replay the tour any time',
        text: 'A 7-step tour runs automatically after you move in. If you skip it or forget something, replay it from Phone → Help & guide.',
      },
      { type: 'h2', text: 'Step 5: Get your first job' },
      {
        type: 'steps',
        items: [
          { title: 'Open the Jobs app', body: 'Open Phone → Jobs. Each career shows pay per shift, work days and any skill requirement.' },
          { title: 'Apply', body: 'Tap Apply. The button tells you whether you can start today, tomorrow or Monday.' },
          { title: 'Go to work', body: 'On a work day between 6 AM and 10 PM, tap “Go to work”, choose your ride, then pick a work style and complete each pop-up task within 2 minutes.' },
          { title: 'Get paid', body: 'The shift lasts 60 real minutes and ends with pay. Win 4 tasks for Employee of the shift and a 15% bonus.' },
        ],
      },
      {
        type: 'tip',
        title: 'No skill? Start here',
        text: 'Six careers with no skill requirement and strong pay ranges: Airport Staff (₦15,600–₦54,000), Ride-hailing (₦18,900–₦63,000), Trading (₦14,900–₦63,000), Retail (₦13,300–₦60,000), Hairstyling (₦13,300–₦67,500) and Chef (₦13,300–₦70,500).',
      },
      { type: 'h2', text: 'Step 6: Explore the city' },
      {
        type: 'p',
        text: 'Open the map, tap a place and read its card. Pick a ride — trek is free, keke and danfo are ₦100 + ₦5 a km, okada ₦150 + ₦8 a km, cab ₦300 + ₦15 a km — then tap Go. You can walk even if your wallet is below zero, but long walks tire you out.',
      },
      { type: 'h2', text: 'First-day checklist' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Claim Today’s Hustle: three daily missions under the top bar, plus a 7-day check-in for Lagos Rep.',
          'Apply for a career in Phone → Jobs and tick “Go automatically” so you never miss a shift.',
          'Eat from the fridge and sleep in your bed so Energy and Hunger stay high.',
          'Withdraw ₦1,000 into Naija Reserve Bank savings to learn where your bank lives.',
          'Say hello in Lagos Gist or Messages so your Social need does not bottom out.',
        ],
      },
      {
        type: 'warning',
        title: '“Start a new life” is permanent',
        text: 'Starting a new life from the title screen replaces your current life permanently. You will be asked to confirm first, but there is no way back.',
      },
    ],
    faqs: [
      {
        question: 'Can I change my username later?',
        answer:
          'Yes. You can change it in Sim panel → Profile → Change. It is free and allowed once every 30 days. Your old username still works for login for 60 days.',
      },
      {
        question: 'How long does a Lagos Life login last?',
        answer: 'A login lasts 60 days on that device. Log in with your @username or your email and password.',
      },
      {
        question: 'Which starter home should a new player choose?',
        answer:
          'Pick Mushin for the lowest rent while you settle, Yaba for a balance of cash and rent, or the UNILAG student start if you plan to study. Lekki mini-flat is only offered to Nepo Babies.',
      },
    ],
    related: ['getting-started', 'character-creation', 'daily-needs', 'jobs-and-careers-explained'],
    sources: ['about', 'wiki-account', 'wiki-sim', 'wiki-homes', 'wiki-map', 'wiki-transport', 'wiki-needs'],
  },
  {
    slug: 'getting-started',
    title: "The Complete Lagos Life Beginner's Guide",
    seoTitle: 'Lagos Life Beginner Guide: How to Play & Progress Fast',
    description:
      'The complete Lagos Life beginner guide: create your Sim, keep your six needs up, get hired, work your first shift, start saving and avoid the classic first-week mistakes.',
    category: 'beginner',
    image: '/images/thumb-beginner.webp',
    imageAlt: 'Illustration of a young Lagosian on a bed at night in a small Yaba room, lit by a phone.',
    publishedAt: '2026-11-22',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life beginner guide', 'how to play Lagos Life', 'Lagos Life guide', 'Lagos Life tutorial', 'Lagos Life complete guide'],
    featured: true,
    lede:
      'This is the guide we wish every new player read before their first shift. In five sections you will learn the daily loop, the six needs, how to get and keep a job, how to bank your first real money, and what to do in your first week.',
    blocks: [
      { type: 'h2', text: 'The daily loop in one paragraph' },
      {
        type: 'p',
        text: 'Wake up, check your needs, go to work if it is a work day, then spend the afternoon on one improvement — studying, training a skill, running a hustle or visiting a venue — and finish the day by checking your bank and today’s Hustle missions. If you can do only one thing each day, do your shift. Everything else builds on reliable income.',
      },
      { type: 'h2', text: '1. Know your six needs' },
      {
        type: 'p',
        text: 'Your Sim has six needs: Hunger, Energy, Fun, Social, Hygiene and Bladder. Each is a bar from 0–100% that drops in real time, even while you are offline. Different needs drain at different speeds, so they come due on a schedule you can plan around.',
      },
      {
        type: 'table',
        headers: ['Need', 'Drops per hour', 'Full to empty', 'Warning at 20% offers'],
        rows: [
          ['Hunger', '5.5', 'About 18 hours', 'Cook or Order food'],
          ['Energy', '4', 'About 25 hours', 'Rest and sleep'],
          ['Fun', '4.5', 'About 22 hours', 'Something fun'],
          ['Social', '3', 'About 33 hours', 'Chat with someone'],
          ['Hygiene', '3.5', 'About 29 hours', 'Get clean'],
          ['Bladder', '7', 'About 14 hours', 'Use a toilet'],
        ],
        caption: 'Verified against the official wiki: Needs, moods and skills.',
      },
      {
        type: 'list',
        items: [
          'Tap the need chip beside your face, or tap your face → Needs, to open the bars and your current feelings.',
          'At home, use a fridge, bed, shower or toilet. In the city, use a venue’s smart action, such as Eat · ₦1,500 · 6s.',
          'At 0 Energy you pass out and get Slept on the Floor (−15). At 0 Bladder you have an accident and Hygiene drops by 60.',
          'A need below 20% triggers a feeling. Starving is −30; Smelly is −15. Those feelings drag your mood down and slow your progress.',
        ],
      },
      {
        type: 'tip',
        title: 'Mood is a multiplier',
        text: 'Your mood is (average need − 50) × 1.2 + feelings, capped at −100 to +100. When it is over 40, every skill grows 15% faster. Keep the bars up and the whole game speeds up.',
      },
      { type: 'h2', text: '2. Get hired on day one' },
      {
        type: 'p',
        text: 'Open Phone → Jobs and look at three things on each card: pay per shift, work days and any skill requirement. A shift lasts 60 real minutes and there is one shift per work day. The Apply button tells you when you can start.',
      },
      {
        type: 'table',
        headers: ['Career', 'Workplace', 'Work days', 'Pay per shift', 'Needs'],
        rows: [
          ['Tech', 'CcHub, Yaba', 'Mon–Fri', '₦17,800 – ₦76,500', 'None'],
          ['Banking', 'Marina Towers, VI', 'Mon–Fri', '₦19,300 – ₦72,000', 'None'],
          ['Ride-hailing', 'Jibowu Motor Park', 'Mon–Sat', '₦18,900 – ₦63,000', 'None'],
          ['Trading', 'Balogun Market', 'Mon–Sat', '₦14,900 – ₦63,000', 'None'],
          ['Medicine', 'General Hospital, Ikeja', 'Mon, Tue, Wed, Fri, Sat', '₦28,500 – ₦90,000', 'Fitness 3'],
          ['Music', 'New Afrika Shrine', 'Sun, Wed, Thu, Fri, Sat', '₦13,300 – ₦99,000', 'None'],
        ],
        caption: 'A sample from the full 35-career table in our career explorer.',
      },
      {
        type: 'steps',
        items: [
          { title: 'Apply', body: 'Tap Apply on the career you want. If you have the skill it asks for, you are hired.' },
          { title: 'Turn on automatic work', body: 'In Jobs, tick “Go automatically”. At shift time your Sim goes to work if nothing else is queued.' },
          { title: 'Clock in early', body: 'Clocking in within 90 minutes of your start time gives Early bird (+3 performance).' },
          { title: 'Pick a work style', body: 'Do Your Work is the steady choice. Work Like Jaguda drains Energy and Fun. Suck Up to Oga and Gist with Colleagues trade time for other benefits.' },
          { title: 'Win the tasks', body: 'Complete each pop-up task within 2 minutes. Win 4 tasks for Employee of the shift and a 15% pay bonus.' },
        ],
      },
      { type: 'h2', text: '3. Work your first shift without wasting money' },
      {
        type: 'list',
        items: [
          'Travel costs ₦150 by ride and is free on foot. You can turn back once a day while still on the road and before any task; your fare is refunded.',
          'Leaving before 10% of a shift earns no pay. After that you are paid for the share you worked, with a minimum of 25%.',
          'There is no penalty for being late or missing shifts, and you cannot be fired.',
          'Income tax is taken off after the weekly allowance. Check your income tax rate in Phone → Bank → Income tax this week.',
        ],
      },
      { type: 'h2', text: '4. Build your first savings' },
      {
        type: 'steps',
        items: [
          { title: 'Open Phone → Bank', body: 'This is where your statement, bills and Naija Reserve Bank tools live.' },
          { title: 'Save', body: 'Tap Save, enter at least ₦1,000 and deposit. Savings earn 0.5% a week up to ₦1bn, and they count towards net worth.' },
          { title: 'Buy a bond when you can spare ₦10,000', body: 'Bonds return 2% after seven days. You can hold up to 10 at once. Tap Cash in when they mature.' },
          { title: 'Clear LAPO early', body: 'If you rolled LAPO Baby, repay from the Sim panel: ₦12,000 covers a week. A missed payment adds a 10% penalty.' },
        ],
      },
      {
        type: 'warning',
        title: 'Rent is real',
        text: 'Rent is due every Saturday at 9 AM. If you owe more than two weeks’ rent you can be evicted, except from the cheapest room in your city. While you owe rent you get the Landlord Palava feeling (−20).',
      },
      { type: 'h2', text: '5. Your first-week checklist' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Day 1: claim Today’s Hustle, apply for a job, turn on automatic work, eat and sleep.',
          'Day 2: complete a shift and check your pay slip and performance.',
          'Day 3: open Phone → Life → Skills and decide which skill unlocks the career you want.',
          'Day 4: start saving. ₦1,000 a day is ₦7,000 a week before interest.',
          'Day 5: explore a new district and use venue actions for Fun and Social.',
          'Day 6: compare two careers in the career explorer and plan a switch.',
          'Day 7: pay rent, check net worth, and set your next goal — a degree, a bond, or a plot of land.',
        ],
      },
      { type: 'h2', text: 'The mistakes that slow beginners down' },
      {
        type: 'list',
        items: [
          'Spending the whole wallet on venue food instead of cooking at home.',
          'Letting Energy hit 0 before sleeping — passing out costs a mood penalty.',
          'Chasing a high-paying career you do not have the skill for yet instead of building the skill first.',
          'Buying a business before keeping a cash buffer for rent.',
          'Forgetting that business money stays in the till until you tap Cash out.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long is a work shift in Lagos Life?',
        answer: 'A shift lasts 60 real minutes and there is one shift each work day.',
      },
      {
        question: 'Do I need to play every day?',
        answer:
          'No. Needs keep draining in real time, but when you are away the game catches up for at most 12 hours. Automatic work takes your Sim to shifts if nothing else is queued.',
      },
      {
        question: 'How do I get promoted the fastest?',
        answer:
          'Finish shifts at 100% performance, clock in early, win the four tasks for the 15% bonus, and meet the skill, Rep and time-in-grade requirements for the next rank.',
      },
      {
        question: 'What should I spend my first ₦50,000 on?',
        answer:
          'Keep rent covered, deposit ₦10,000 in a bond, build one skill, and save the rest. A skill that unlocks a ₦28,500 entry career is worth more than any first purchase.',
      },
    ],
    related: ['how-to-start-playing', 'daily-needs', 'how-to-make-money', 'jobs-and-careers-explained', 'personality-traits'],
    sources: ['wiki-needs', 'wiki-jobs', 'wiki-bank', 'wiki-homes', 'wiki-map', 'wiki-careers'],
  },
  {
    slug: 'daily-needs',
    title: "How to Manage Your Character's Daily Needs",
    seoTitle: 'Lagos Life Needs Guide: Hunger, Energy, Fun & Mood',
    description:
      'How the six Lagos Life needs work, how fast each one drains, what happens at zero, how mood is calculated and the cheapest ways to keep every bar up.',
    category: 'beginner',
    image: '/images/thumb-tips.webp',
    imageAlt: 'Illustration of a strategy notebook, pen and controller on a dark desk.',
    publishedAt: '2026-11-25',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life needs', 'Lagos Life mood', 'Lagos Life energy', 'Lagos Life hygiene', 'Lagos Life character needs'],
    lede:
      'Needs are the engine room of Lagos Life: they drain in real time, they decide your mood, and your mood decides how fast every skill grows. Here is how to keep all six bars healthy without wasting money.',
    blocks: [
      { type: 'h2', text: 'The six needs and how fast they drain' },
      {
        type: 'table',
        headers: ['Need', 'Drops per hour', 'Full to empty', 'Zero penalty'],
        rows: [
          ['Hunger', '5.5', 'About 18 hours', 'Starving feeling (−30)'],
          ['Energy', '4', 'About 25 hours', 'Pass out: Slept on the Floor (−15)'],
          ['Fun', '4.5', 'About 22 hours', 'Bored feeling (−12)'],
          ['Social', '3', 'About 33 hours', 'Lonely feeling (−12)'],
          ['Hygiene', '3.5', 'About 29 hours', 'Smelly feeling (−15)'],
          ['Bladder', '7', 'About 14 hours', 'Accident: Hygiene −60, Embarrassed (−25 for 4 hours)'],
        ],
        caption: 'Verified against the official wiki: Needs, moods and skills (handbook v77).',
      },
      {
        type: 'p',
        text: 'Bladder is the fastest need and the one new players forget, so make a toilet routine part of every trip home. Hunger comes due roughly twice a day. Social is the slowest, which is why it is easy to ignore until you are Lonely.',
      },
      { type: 'h2', text: 'How to check your needs' },
      {
        type: 'steps',
        items: [
          { title: 'Open the needs panel', body: 'Tap the need chip beside your face, or tap your face → Needs. You will see all six bars and any active feelings.' },
          { title: 'Use something that meets the need', body: 'At home, tap the fridge, bed, shower or toilet. In the city, open a venue card and tap its smart action — for example Eat · ₦1,500 · 6s.' },
          { title: 'Watch the queue', body: 'Queued actions appear at the top of the screen. You can queue up to 6 actions and tap any action to cancel it.' },
        ],
      },
      {
        type: 'tip',
        title: 'Use the warnings',
        text: 'Below 20% a need warns you. Hunger’s warning offers Cook or Order food. Tap Cook to see your cooker’s dishes at home, or Order food to open Chowdeck. Other needs offer “See needs”.',
      },
      { type: 'h2', text: 'How mood is calculated' },
      {
        type: 'p',
        text: 'Your mood is worked out from your average need and your feelings: (average need − 50) × 1.2 + feelings, capped between −100 and +100. A score of 60 or more is Very Happy, 25 or more is Happy, −5 or more is Fine, −35 or more is Uneasy, and below −35 is Miserable.',
      },
      {
        type: 'table',
        headers: ['Feeling', 'Effect', 'Cause'],
        rows: [
          ['Starving', '−30', 'Hunger at zero'],
          ['Hungry', '−12', 'Low Hunger'],
          ['Exhausted', '−20', 'Low Energy'],
          ['Tired', '−8', 'Low Energy'],
          ['Smelly', '−15', 'Low Hygiene'],
          ['Pressed', '−18', 'Low Bladder'],
          ['Bored', '−12', 'Low Fun'],
          ['Lonely', '−12', 'Low Social'],
          ['Sapa Don Hold Me', '−10', 'Under ₦500 in your wallet'],
          ['Soft Life', '+10', '₦200,000 or more'],
          ['Landlord Palava', '−20', 'Owing rent'],
          ['Fine House', 'Up to +18', 'A nicely decorated home'],
        ],
      },
      {
        type: 'note',
        title: 'Why mood matters',
        text: 'When your mood is over 40, skills grow 15% faster. Feelings can last real-world hours — Engaged! gives +30 for 48 hours. Good moods are also boosted by perks such as Good Vibes (25 blessings), which makes them last 50% longer.',
      },
      { type: 'h2', text: 'The cheapest way to fix each need' },
      {
        type: 'list',
        items: [
          'Hunger: cook at home from the fridge. Venue meals are convenient but cost game money every time.',
          'Energy: sleep in your own bed. Tap Wake up to end sleep early. Power Napper (18 blessings) makes sleep 30% faster.',
          'Fun: use something fun at home, or go to a venue. Venue actions take game time and may cost money.',
          'Social: message a friend, post on Lagos Gist or visit someone. Meeting players at a venue does double duty for Fun and Social.',
          'Hygiene: shower at home. Clean Pikin slows Hygiene drain by ×0.65.',
          'Bladder: use the toilet before a shift, a long ride or a night out. An accident costs 60 Hygiene plus a 4-hour mood penalty.',
        ],
      },
      { type: 'h2', text: 'Skills, feelings and perks' },
      {
        type: 'p',
        text: 'Skills run from level 0 to 10: Cooking, Charisma, Fitness, Coding, Music, Hustle, Dance, Comedy and Photography. After 7 days without using a skill it fades by about one level every 20 days, but it never drops more than 2 levels below your best, or below half your best.',
      },
      {
        type: 'tip',
        title: 'Plan around the catch-up limit',
        text: 'When you are away, the game catches up for at most 12 hours. Before logging off, sleep, eat and use the bathroom — then your Sim waits in good shape instead of waking up in a bad mood.',
      },
      {
        type: 'warning',
        title: 'Low needs make you sick',
        text: 'Neglecting your needs can make you catch malaria, typhoid, food poisoning or catarrh. Sickness drains you, and serious sickness stops you from working. If your Sim feels sick, tap Treat to open Health or visit the General Hospital.',
      },
    ],
    faqs: [
      {
        question: 'How fast do needs drop in Lagos Life?',
        answer:
          'Hunger 5.5 points per hour, Energy 4, Fun 4.5, Social 3, Hygiene 3.5 and Bladder 7. A full bar lasts between about 14 and 33 hours depending on the need.',
      },
      {
        question: 'What happens if I run out of energy?',
        answer:
          'At 0 Energy you pass out and get the Slept on the Floor feeling, which is −15 mood.',
      },
      {
        question: 'How do I raise my mood quickly?',
        answer:
          'Fix your lowest needs first, eat or sleep if you are hungry or tired, then use Fun and Social actions. Keeping ₦500+ in your wallet avoids Sapa Don Hold Me, and a decorated home adds up to +18 from Fine House.',
      },
      {
        question: 'How many actions can I queue?',
        answer: 'Up to 6. Queued actions show at the top of the screen and you can tap one to cancel it.',
      },
    ],
    related: ['getting-started', 'gameplay-features', 'tips-and-tricks', 'personality-traits'],
    sources: ['wiki-needs', 'wiki-sim', 'wiki-phone', 'wiki-social'],
  },
  {
    slug: 'gameplay-features',
    title: 'Lagos Life Gameplay Features Explained',
    seoTitle: 'Lagos Life Gameplay Features Explained: Every System',
    description:
      'Every major Lagos Life system in one place: needs, moods, skills, home, family, social apps, government, Live Court, city jobs, events, adventures and more.',
    category: 'beginner',
    image: '/images/thumb-locations.webp',
    imageAlt: 'Illustration of a stylized map of Lagos with pins and glowing route lines.',
    publishedAt: '2026-11-28',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life gameplay', 'Lagos Life features', 'Lagos Life mechanics', 'Lagos Life systems'],
    lede:
      'Lagos Life has far more systems than a job and a house. This reference walks through every major feature in the official wiki, from the home you decorate to the governor you elect — and says what each one is for.',
    blocks: [
      { type: 'h2', text: 'Character needs, mood and skills' },
      {
        type: 'p',
        text: 'Six needs (Hunger, Energy, Fun, Social, Hygiene, Bladder) drop in real time. Your mood is calculated from them, and above 40 it speeds up skill growth by 15%. Nine skills level from 0 to 10 and gate careers, dreams and pay bonuses. Read the full breakdown in our daily needs guide.',
      },
      { type: 'h2', text: 'Home, furniture and decoration' },
      {
        type: 'list',
        items: [
          'Three camera views at home: Above (a doll’s-house view), Inside (over your Sim’s shoulder) and Eyes (first person).',
          'Buy mode furnishes ten categories of items, fits paint and floors, and stores pieces you own.',
          'You can repaint walls, change flooring, recolour items, install partitions and even extend a home you own — each extension adds 2 tiles along the right wall and the front.',
          'Six homes are duplexes with two floors and a lift button: Ikate, Magodo, Ikoyi and Banana Island in Lagos, Old GRA in Port Harcourt and Asokoro in Abuja.',
          'Guests can visit, use the house chat and walk around. You can also hire another player as a decorator through Hustle.',
        ],
      },
      { type: 'h2', text: 'Gardens and pets' },
      {
        type: 'p',
        text: 'Plant a garden and keep it watered, or adopt a dog, cat or parrot from the strip at home and feed it. Going away? Holiday mode pauses gardens and pets for 7 days from your profile.',
      },
      { type: 'h2', text: 'Health, dating and family' },
      {
        type: 'list',
        items: [
          'Neglected needs lead to malaria, typhoid, food poisoning or catarrh. Visit the hospital to get better.',
          'You can date up to 4 real players or one townsperson, get engaged, marry and move in together.',
          'Engaged and married couples can have children. Babies grow through milestones over real days and can grow into adults; Sims do not age.',
          'Family also covers relatives, engagement rings, naming heirs in your will and divorce.',
        ],
      },
      { type: 'h2', text: 'The phone: messages, groups and social apps' },
      {
        type: 'list',
        items: [
          'Messages: private one-to-one chats with text, stickers and voice notes. You can reply, react, edit, delete and forward.',
          'Groups: chat and plan meet-ups with several players.',
          'Lagos Gist: a public feed of short posts, hearts and comments with Latest, Trending 24 hours and Following views.',
          'Vbook and Vgram: social photo, reel and story feeds, plus a Live tab for Spaces and Hangouts.',
          'The Gist Times app publishes a new paper every morning at 6.',
        ],
      },
      { type: 'h2', text: 'Venues, nightlife and table games' },
      {
        type: 'p',
        text: 'Venues are places on the map with their own actions. Actions take game time, may cost game money and change your needs. Nightclubs let you request songs and spray cash. Table games include 8-Ball Pool, Ayo Olopon, Whot!, Ludo and Chess — play for game money or a friendly game with no stake. The stadium has a Big Screen for free highlights and live scores.',
      },
      { type: 'h2', text: 'Government and elections' },
      {
        type: 'p',
        text: 'Players can run for Governor, Senator or President and vote in person at Polling Unit 001. The Governor sets one city-wide policy each day, posts announcements and appoints four commissioners. Policies range from a transport subsidy (half-price danfo and keke) to Minimum wage (+15% per shift) and Owambe season (Fun 30% stronger). Terms run Sunday 8 PM to Sunday 8 PM.',
      },
      { type: 'h2', text: 'Live Court' },
      {
        type: 'p',
        text: 'Live Court lets you take another player to court at the Lagos High Court, Igbosere. You can hire a player lawyer, speak by text or voice, and an AI judge decides the case.',
      },
      { type: 'h2', text: 'City jobs and player roles' },
      {
        type: 'p',
        text: 'Beyond the 35 careers, real players can hold city jobs such as judge, police, detective, doctor, DJ and radio host. Pick a role in Phone → Who’s Who, pass its trials, then go on duty at the workplace. Seats are skill-only and cannot be bought.',
      },
      { type: 'h2', text: 'Daily Hustles, wishes, perks and the gem hunt' },
      {
        type: 'list',
        items: [
          'Today’s Hustle gives three daily missions — Easy, Out & about and Hustle — plus a 7-day check-in that earns Lagos Rep.',
          'Wishes give blessings when you complete them; you can hold 3 wishes at a time, and blessings buy permanent perks such as Juice (+25% work performance) or Fast Learner (skills +20%).',
          'A gem hides somewhere in the city each day. Read the riddle, find it and win a prize.',
          'The City Album collects a card for places you visit and things you do; finish a set for its prize and trade spares with friends.',
          'Adventures are cases to solve with the city’s people, and they earn papers: NIN, driving licence, passport, C of O and a marriage certificate.',
        ],
      },
      { type: 'h2', text: 'City Raids, the City Cup and the Season' },
      {
        type: 'p',
        text: 'City Raids run at 1 PM, 7 PM and 9 PM with everyone nearby. A raid appears on the chip 30 minutes before it starts; winning earns landmark seats and crowns, and helps Lagos in the City Cup. A Season runs a seven-step story each week, paying cash, album cards and Season XP.',
      },
      { type: 'h2', text: 'Transport and travel' },
      {
        type: 'p',
        text: 'Inside a city you can trek for free or take a keke, danfo, okada, cab or your own car. Between Lagos, Abuja and Port Harcourt you can fly from the airport desk, take a night bus from a motor park or drive. Vatar also adds Ghana cities such as Accra, Kumasi and Tema with airports, passport checks and currency exchange.',
      },
      { type: 'h2', text: 'Games and creator content' },
      {
        type: 'p',
        text: 'Play creator games from your phone under Featured, New from creators, Most played and All games. There is also Two Seats, a stranger-chat mode where you talk as 3D avatars, and The Round Table, a live-audio studio for FATU’s show.',
      },
      {
        type: 'note',
        title: 'What we could not verify',
        text: 'Some systems are described only briefly in the official wiki, such as the exact funding requirements for the Yaba Unicorn dream. We mark those as unverified rather than filling the gaps ourselves.',
      },
    ],
    faqs: [
      {
        question: 'What is the newest big feature in Lagos Life?',
        answer:
          'Two Seats, announced 12 December 2026: a free stranger-chat mode where you talk to people as 3D avatars, with 16 reactions to use.',
      },
      {
        question: 'Can I be a judge or a doctor as a real player?',
        answer:
          'Yes. City jobs such as judge, police, detective, doctor, DJ and radio host are held by real players. Pass the role’s trials in Phone → Who’s Who and go on duty at its workplace.',
      },
      {
        question: 'How do I get a pet?',
        answer: 'Adopt a dog, cat or parrot from the strip at home, then feed it. Holiday mode pauses pets for 7 days while you are away.',
      },
      {
        question: 'Does Lagos Life have elections?',
        answer:
          'Yes. Players aged 18+ can run for Governor, Senator or President and vote in person at Polling Unit 001. The Governor sets one city-wide policy each day.',
      },
    ],
    related: ['daily-needs', 'relationships', 'getting-around-lagos', 'lagos-life-locations', 'school-and-skills'],
    sources: ['wiki-home', 'wiki-needs', 'wiki-social', 'wiki-government', 'wiki-whatsnew', 'wiki-map', 'blog-two-seats'],
  },
]
