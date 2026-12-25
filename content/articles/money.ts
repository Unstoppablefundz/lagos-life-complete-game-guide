import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const moneyArticles: Article[] = [
  {
    slug: 'how-to-make-money',
    title: 'How to Make Money in Lagos Life',
    seoTitle: 'How to Make Money in Lagos Life: 10 Verified Methods',
    description:
      'Every verified way to earn Game Naira in Lagos Life: career shifts, Today’s Hustle, the gem hunt, businesses, rentals, land and savings — with real numbers.',
    category: 'money',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    publishedAt: '2026-11-16',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['how to make money in Lagos Life', 'Lagos Life money', 'Lagos Life Game Naira', 'Lagos Life earn money'],
    featured: true,
    lede:
      'There are ten reliable ways to earn Game Naira in Lagos Life, and they stack. This guide ranks them from your first day to your first million, with the verified numbers for each method.',
    blocks: [
      { type: 'h2', text: '1. Work a career shift — your main income' },
      {
        type: 'p',
        text: 'A career pays per shift, with one shift on each work day. A shift lasts 60 real minutes. Your pay grows with your grade and rank: each rank has grades I–IV with 5% between grades, and a degree can add up to 25%.',
      },
      {
        type: 'table',
        headers: ['Career', 'Pay per shift', 'Requirement'],
        rows: [
          ['Music (New Afrika Shrine)', '₦13,300 – ₦99,000', 'None'],
          ['Aviation (MMIA)', '₦27,600 – ₦95,000', 'Fitness 3'],
          ['Oil & Gas (Port Harcourt)', '₦28,500 – ₦96,000', 'Fitness 3 or Coding 3'],
          ['Product Management (CcHub)', '₦28,500 – ₦92,000', 'Coding 3'],
          ['Medicine (General Hospital)', '₦28,500 – ₦90,000', 'Fitness 3'],
          ['Real Estate (Ikoyi Golf Club)', '₦25,700 – ₦88,000', 'Charisma 3'],
          ['Tech (CcHub)', '₦17,800 – ₦76,500', 'None'],
          ['Trading (Balogun Market)', '₦14,900 – ₦63,000', 'None'],
        ],
        caption: 'All 35 careers are listed in our career explorer with workplaces and work days.',
      },
      {
        type: 'tip',
        title: 'Four pay boosters you can stack',
        text: 'Employee of the shift (win 4 tasks) adds 15%. A degree adds up to 20% (plus 5% if the degree is related to the career). A UNILAG short-course certificate adds 15% performance in its career. A Master’s and a PhD each add 5%.',
      },
      { type: 'h2', text: '2. Today’s Hustle and the 7-day check-in' },
      {
        type: 'p',
        text: 'Tap the gift button to claim your daily check-in, then complete three missions: Easy, Out & about and Hustle. Each mission pays on its own, and completing all three pays a ₦15,000 + 2 blessings + 80 Rep bonus on top. You get one free Swap a day, and day 7 of the check-in is the Big Sunday chest. Everything resets at midnight Lagos time.',
      },
      { type: 'h2', text: '3. The hidden gem hunt' },
      {
        type: 'p',
        text: 'One gem hides somewhere in the city each day. Read Today’s clue, work out the place and travel there. When “Something is sparkling here!” appears, pick it up. The first finder wins ₦50,000, second and third get ₦25,000, fourth to tenth get ₦10,000, and everyone else gets ₦3,000. A new gem hides at midnight.',
      },
      { type: 'h2', text: '4. Wishes and blessings' },
      {
        type: 'p',
        text: 'Wishes ask for small things like “Take a bath” or “Make ₦15,000 today”. They complete by themselves and pay 1–4 blessings. You can hold 3 wishes and swap one free as often as you like. Perks cost 6–25 blessings and are permanent — for example Steel Bladder (6), Connected (10, 10% off Buy) and Good Vibes (25).',
      },
      { type: 'h2', text: '5. Businesses that pay every day at 6 PM' },
      {
        type: 'p',
        text: 'Phone → Invest sells eight ready-made businesses. They earn without you running them, though about 1 day in 10 is a bad day costing roughly one day’s profit.',
      },
      {
        type: 'table',
        headers: ['Business', 'Price', 'Daily takings', 'Daily costs'],
        rows: [
          ['Recharge & Data Kiosk, Ojuelegba', '₦150k', '₦2.5k – ₦5k', '₦1.8k'],
          ['Zobo & Chapman Stand, Yaba', '₦300k', '₦5k – ₦9k', '₦3.2k'],
          ['POS Stand, Yaba', '₦500k', '₦5k – ₦11.5k', '₦2k'],
          ['Buka (Mama Put), Surulere', '₦2.5m', '₦30k – ₦61k', '₦18k'],
          ['Barbing Salon, Ikeja', '₦6m', '₦66k – ₦133k', '₦40k'],
          ['Car Wash, Lekki', '₦15m', '₦167k – ₦309k', '₦105k'],
          ['Event Centre, Ikoyi', '₦60m', '₦585k – ₦1.17m', '₦430k'],
          ['Quilox Share (5%), VI', '₦250m', '₦1.8m – ₦3.6m', '₦1.15m'],
        ],
      },
      { type: 'h2', text: '6. Trailers, rentals and buses' },
      {
        type: 'list',
        items: [
          'Haulage trailer: ₦18m each, up to 3, earning ₦117k–₦209k an evening after a ₦30k driver cost. There is an 8% chance of a ₦95k breakdown.',
          'Rentals: up to 5 properties. Each costs 12 weeks of market rent × an area factor, and rent lands in your till at 6 PM.',
          'Bus company: up to 12 buses, with nightly takings capped at ₦5m per company. Registration is ₦2m.',
          'Companies: up to 3, each with up to 4 branches, earning up to ₦20m an evening in total.',
        ],
      },
      { type: 'h2', text: '7. Land: buy, wait, sell' },
      {
        type: 'p',
        text: 'Bare land grows in value every week and compounds. Plot list prices run from ₦250,000 for a quarter plot in Imota, Ikorodu (2.5% a week) to ₦150m for a Banana Island waterfront plot (1.9% a week). Ibeju-Lekki has the fastest listed growth at 5% a week. Selling carries a 5% agent’s fee and the omo-onile may ask for 10% of the price as foundation money when you buy.',
      },
      { type: 'h2', text: '8. Savings and bonds' },
      {
        type: 'list',
        items: [
          'Naija Reserve Bank savings earn 0.5% a week, up to ₦1bn. Deposits and withdrawals must be at least ₦1,000.',
          'Bonds return 2% after seven days, need at least ₦10,000, and you can hold up to 10 at once.',
          'Income that arrives is yours — but remember the tax rule: the first ₦1m a week is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed.',
        ],
      },
      { type: 'h2', text: '9. What not to rely on' },
      {
        type: 'list',
        items: [
          'Crime: the official wiki says plainly that on average crime doesn’t pay. Fines grow with each earlier arrest and a jail cell costs you real minutes.',
          'Casino, LagosBet and lotto: the house always has an edge, and game money can never be cashed out.',
          'Selling assets in a hurry: Invest businesses sell for 60% of the price, rentals for 80%, companies for 60% of what you put in.',
        ],
      },
      {
        type: 'warning',
        title: 'There is no real-money earning here',
        text: 'Game Naira is fictional in-game currency. It cannot be withdrawn, cashed out or exchanged for real money. Anyone promising to convert Game Naira to real cash is not part of the official game.',
      },
    ],
    faqs: [
      {
        question: 'What is the fastest way to make money as a new player?',
        answer:
          'Get hired in Phone → Jobs, turn on automatic work, claim Today’s Hustle every day and enter the daily gem hunt. A single career shift out-earns every other early method.',
      },
      {
        question: 'How much is the Today’s Hustle bonus?',
        answer: 'Completing all three daily missions pays a ₦15,000 + 2 blessings + 80 Rep bonus on top of each mission’s own pay.',
      },
      {
        question: 'How much does the hidden gem pay?',
        answer:
          'First finder ₦50,000, 2nd–3rd ₦25,000, 4th–10th ₦10,000 and everyone else ₦3,000. One gem hides each day and a new one appears at midnight.',
      },
      {
        question: 'Do I pay tax on game winnings?',
        answer:
          'Income tax comes off each payday: the first ₦1m a week is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed.',
      },
    ],
    related: ['money-system', 'game-economy', 'avoid-running-out-of-money', 'jobs-and-careers-explained', 'savings-bonds-and-lapo'],
    sources: ['wiki-jobs', 'wiki-careers', 'wiki-wallet', 'wiki-bank', 'wiki-business', 'wiki-land', 'wiki-homes'],
  },
  {
    slug: 'money-system',
    title: 'Understanding the Lagos Life Money System',
    seoTitle: 'Lagos Life Money System: Wallet, Bank, Tax & Transfers',
    description:
      'How money works in Lagos Life: the wallet, net worth, top-ups, the Naija Reserve Bank, bonds, LAPO, transfers, tax, the Forbes list and Big Man prices.',
    category: 'money',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    publishedAt: '2026-12-05',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life money system', 'Lagos Life wallet', 'Lagos Life bank', 'Lagos Life net worth', 'Lagos Life top up'],
    lede:
      'Lagos Life has a surprisingly complete financial system for a life sim: a wallet, a bank, bonds, one loan, transfers with a PIN, income tax, a rich list and prices that scale with your wealth. Here is how each part works.',
    blocks: [
      { type: 'h2', text: 'The wallet' },
      {
        type: 'p',
        text: 'Your wallet is the cash you carry. It shows at the top of the screen and in Phone → Bank next to your net worth. You can tap the money in the top bar, or Phone → Bank → Top up wallet, to open the top-up sheet and add game money.',
      },
      {
        type: 'note',
        title: 'How amounts are displayed',
        text: 'Full amounts use commas, such as ₦12,500. On cards and in the top bar, amounts of ₦10,000 and above are shortened to ₦12k, millions to ₦1.2m, billions to ₦3.5bn and trillions to ₦2.5tn. Money lines in chat and Money history always show the full figure. You can type amounts like 250k, ₦1.2m, 1.2 million, 2 bn or 250,000 in forms.',
      },
      { type: 'h2', text: 'Net worth' },
      {
        type: 'p',
        text: 'Net worth adds up your wallet, savings and bonds, land, businesses, trailers, buses, cars, furniture and the Property Fund. It is the number that puts you on the Forbes rich list and the number that counts for the Lekki Landlord dream (₦1,000,000).',
      },
      { type: 'h2', text: 'Top-ups: buying game money with real money' },
      {
        type: 'list',
        items: [
          'Open Phone → Bank → Top up wallet, or tap the money in the top bar.',
          'Choose to pay in Naira or US dollars, then tap a pack and pay on the secure payment page.',
          'Packs run from ₦1,000 for ₦50,000 of game money up to ₦20,000 for ₦1,600,000 of game money.',
          'Game money can never be cashed out. Top-ups are optional: the whole game is playable without spending real money.',
        ],
      },
      { type: 'h2', text: 'Naija Reserve Bank' },
      {
        type: 'p',
        text: 'Phone → Bank holds your statement, bills and bank. The Naija Reserve Bank offers savings that earn interest each week and bonds that lock your money away for seven days.',
      },
      {
        type: 'table',
        headers: ['Product', 'Rate', 'Rules'],
        rows: [
          ['Savings', '0.5% a week, up to ₦1bn', 'Deposits and withdrawals of at least ₦1,000; up to 20 of each per day; interest builds by the minute and whole Naira are added at most once a day'],
          ['Bonds', '2% after 7 days', 'Minimum ₦10,000; hold up to 10 bonds at once and up to ₦500m; buy up to 10 a day; tap Cash in when they mature'],
          ['LAPO loan', '₦60,000 borrowed, ₦72,000 repaid', '₦12,000 every 7 days from 10 AM; a missed payment adds a 10% penalty'],
        ],
      },
      {
        type: 'tip',
        title: 'Savings cannot be robbed',
        text: 'Savings count towards net worth and cannot be robbed or raided. Bonds pay more than savings, but your money is locked until they mature.',
      },
      { type: 'h2', text: 'Sending money to other players' },
      {
        type: 'list',
        items: [
          'Open a chat with the player in Phone → Messages, tap the send-money button, choose an amount and add a note if you like.',
          'Each send is ₦100 to ₦10bn, with a ₦10–₦50 fee. You need to verify your email before you can send.',
          'Set a transaction PIN in Settings → Security → Transaction PIN: 4–6 digits, not all the same and not a run like 1234, confirmed with your password.',
          'Five wrong PINs lock sending for 15 minutes.',
          'After changing your account details there is a 24-hour safety hold: you can send up to ₦2,000,000 in total during the hold.',
        ],
      },
      { type: 'h2', text: 'Taxes' },
      {
        type: 'p',
        text: 'Income tax comes off each payday, so there is nothing to file. The first ₦1m a week is tax-free, then a flat 7%. Bets, sales, gifts and transfers are never taxed. Check your rate in Phone → Bank → Income tax this week. Companies pay a separate 5% tax on the week’s takings, billed on Saturday.',
      },
      { type: 'h2', text: 'The Forbes rich list and Big Man prices' },
      {
        type: 'list',
        items: [
          'Phone → Forbes shows the top 50 players by net worth and where you stand. Your place updates a minute or two after your money changes.',
          'From ₦1bn net worth you sit at richer tables with bigger casino limits. Big Man prices are based on your net worth and are not a subscription.',
          'VIP from ₦1bn and Big Man from ₦100bn pay list prices. From ₦1tn, Oba’s table pays up to ×3.',
          'Bills, rent, bail, furniture, homes and money to players are never multiplied.',
        ],
      },
      { type: 'h2', text: 'Money history and statements' },
      {
        type: 'p',
        text: 'Phone → Bank → Money history lists changes to your money with the amount, balance where available and a reason. Filter All, In or Out; small repeats fold together as “12 × Bus takings”, and “Show more” reveals older lines.',
      },
      {
        type: 'warning',
        title: 'Know the difference between game money and real money',
        text: 'Game Naira is fictional. You can buy game money with real money through top-ups, but you can never withdraw, cash out or sell it. Never send real money to another player outside the official top-up flow.',
      },
    ],
    faqs: [
      {
        question: 'How much is a top-up pack?',
        answer:
          'Packs run from ₦1,000 for ₦50,000 of game money to ₦20,000 for ₦1,600,000 of game money. Game money can never be cashed out.',
      },
      {
        question: 'How much interest do savings pay?',
        answer:
          'Naija Reserve Bank savings earn 0.5% a week up to ₦1bn. Bonds return 2% after seven days with a minimum of ₦10,000.',
      },
      {
        question: 'How much tax do I pay on shift pay?',
        answer: 'The first ₦1m a week is tax-free, then a flat 7%. Tax comes off each payday and bets, sales, gifts and transfers are never taxed.',
      },
      {
        question: 'What is the 24-hour safety hold?',
        answer:
          'After you change your account details, sending is limited to ₦2,000,000 in total for 24 hours. It protects your money if someone else gets into your account.',
      },
    ],
    related: ['how-to-make-money', 'savings-bonds-and-lapo', 'game-economy', 'build-net-worth'],
    sources: ['wiki-wallet', 'wiki-bank', 'wiki-jobs', 'wiki-business'],
  },
  {
    slug: 'game-economy',
    title: 'Understanding the Game Economy',
    seoTitle: 'Lagos Life Economy Explained: Money In, Money Out & Policies',
    description:
      'How the Lagos Life economy works: where Game Naira comes from, where it goes, how taxes, business costs, land events and governor policies change your outcomes.',
    category: 'money',
    image: '/images/thumb-locations.webp',
    imageAlt: 'Illustration of a stylized map of Lagos with pins and glowing route lines.',
    publishedAt: '2026-12-08',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life economy', 'Lagos Life game economy', 'Lagos Life inflation', 'Lagos Life prices'],
    lede:
      'The Lagos Life economy is a set of taps filling a bucket and drains pulling from it. Once you can see both sides — what pays you, what charges you, and which rules the governor can change — every other money guide becomes easier to apply.',
    blocks: [
      { type: 'h2', text: 'Where money comes from' },
      {
        type: 'table',
        headers: ['Source', 'Typical scale', 'How reliable'],
        rows: [
          ['Career shifts', '₦11,900 to ₦99,000 a shift', 'Very reliable; one shift per work day'],
          ['Today’s Hustle', 'Daily missions + a ₦15,000 all-three bonus', 'Reliable if you log in daily'],
          ['Gem hunt', '₦3,000 to ₦50,000 a day', 'Depends on finding it first'],
          ['Invest businesses', '₦2.5k to ₦3.6m a day', 'Pays at 6 PM; 1 day in 10 is bad'],
          ['Rentals', 'Rent set at 0.7×–1.5× market', 'Steady weekly income once let'],
          ['Trailers and buses', 'Up to ₦209k a trailer an evening; buses capped at ₦5m a night per company', 'Steady with breakdown and mechanic costs'],
          ['Savings and bonds', '0.5% a week; 2% per 7 days', 'Guaranteed rates as listed'],
        ],
      },
      { type: 'h2', text: 'Where money goes' },
      {
        type: 'list',
        items: [
          'Rent: due every Saturday at 9 AM. From ₦2,400 a week in Mushin to ₦1.5m on Banana Island.',
          'Food, transport and venue actions: small, constant charges that quietly add up.',
          'Income tax: 7% of pay above ₦1m a week; company tax is 5% of weekly takings.',
          'Business costs: daily costs on Invest businesses; wages, rent and tax on companies; driver costs and breakdowns on trailers.',
          'Fees: 5% agent fee when selling land; transfers cost ₦10–₦50; resale of Invest businesses returns only 60%.',
          'Leisure and status spending: spraying cash, music promotion at ₦50,000 a slot, casino limits that grow with net worth.',
        ],
      },
      { type: 'h2', text: 'The governor’s policy levers' },
      {
        type: 'p',
        text: 'A new Governor is elected weekly — terms run Sunday 8 PM to Sunday 8 PM. The Governor can set one city-wide policy each day, from a fixed list of five:',
      },
      {
        type: 'table',
        headers: ['Policy', 'Effect'],
        rows: [
          ['Transport subsidy', 'Danfo and keke rides cost half price'],
          ['Minimum wage', 'You earn 15% more per shift'],
          ['Owambe season', 'Fun is 30% stronger'],
          ['Food subsidy', 'Food costs 30% less'],
          ['Steady light', 'There are fewer power cuts'],
        ],
      },
      {
        type: 'p',
        text: 'Policies change the maths of your day: a Minimum wage week is the best time to take every shift, while a Transport subsidy week is the best time to explore. Commissioner roles pay ₦10,000 a day, Senators and Presidents earn ₦15,000 and ₦25,000 a day as titles only.',
      },
      { type: 'h2', text: 'Shocks and events' },
      {
        type: 'p',
        text: 'The economy moves. Land values change during events such as Market Rally (Banana Island +6%), CBN Rate Hike (Banana Island −6%) and Lagos Flooding, which only comes in the rainy months. Businesses, trailers and buses can be hit by bad economic weeks, and Assurance insurance can soften the effect.',
      },
      { type: 'h2', text: 'Programmes that help players' },
      {
        type: 'list',
        items: [
          'Free Food programme: when it is running, buy food as usual and the till shows “Free Food (CBN): −₦X”. Each player can receive up to ₦25,000 across 40 purchases per programme.',
          'Free Food is paid for by the government, so it is a real subsidy in a Food subsidy week.',
          'President and Senator titles do not control tax, the treasury or programmes — only the Governor can set policy.',
        ],
      },
      { type: 'h2', text: 'Wealth-dependent pricing' },
      {
        type: 'p',
        text: 'Big Man prices are based on your net worth. From ₦1bn you sit at richer tables; from ₦100bn you are a Big Man; from ₦1tn Oba’s table pays up to ×3. Bills, rent, bail, furniture, homes and money to players are never multiplied, so your fixed costs do not grow with your wealth.',
      },
      { type: 'h2', text: 'Reading the economy like a player' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Early game: income is almost all shift pay and Today’s Hustle. Protect it by cooking at home and keeping rent covered.',
          'Mid game: your first Invest business turns savings into a second daily income stream. Keep a cash buffer for bad days.',
          'Later: land compounds weekly, and rentals, trailers and buses add income that arrives while you are offline.',
          'End game: companies, buses and event centres scale daily income — but tax, wages and bad weeks scale with them.',
        ],
      },
      {
        type: 'tip',
        title: 'Never sell in a shock',
        text: 'During a CBN Rate Hike, Banana Island land is worth 6% less. Wait for a Market Rally or a Naira Slides event before you sell property.',
      },
    ],
    faqs: [
      {
        question: 'What does the Governor actually control?',
        answer:
          'One city-wide policy each day from five options, plus announcements and four commissioner appointments. The Governor does not set tax rates.',
      },
      {
        question: 'Why did prices go up for me?',
        answer:
          'Big Man prices scale with your net worth at higher wealth tiers. Bills, rent, bail, furniture, homes and money to players are never multiplied.',
      },
      {
        question: 'What is the Free Food programme?',
        answer:
          'A government food subsidy that runs in limited periods. When the banner is active, food purchases are partly paid by the programme, up to ₦25,000 across 40 purchases per programme.',
      },
    ],
    related: ['money-system', 'how-to-make-money', 'businesses-and-properties', 'property-investment'],
    sources: ['wiki-government', 'wiki-business', 'wiki-land', 'wiki-homes', 'wiki-bank', 'wiki-wallet'],
  },
  {
    slug: 'avoid-running-out-of-money',
    title: 'How to Avoid Running Out of Money',
    seoTitle: 'Lagos Life Broke: How to Avoid Sapa & Recover Fast',
    description:
      'A practical cash-flow plan for Lagos Life: cover rent every Saturday, stop the small leaks, build a buffer and recover fast when your wallet drops under ₦500.',
    category: 'money',
    image: '/images/thumb-tips.webp',
    imageAlt: 'Illustration of a strategy notebook, pen and controller on a dark desk.',
    publishedAt: '2026-12-10',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life sapa', 'Lagos Life money tips', 'Lagos Life broke', 'Lagos Life budget'],
    lede:
      'Running out of money in Lagos Life is rarely one big mistake. It is rent on Saturday, a taxi habit and a venue dinner. This is the cash-flow plan that keeps your wallet above zero — and the fastest way back if it is not.',
    blocks: [
      { type: 'h2', text: 'The warning signs the game gives you' },
      {
        type: 'list',
        items: [
          'Under ₦500 in your wallet gives you the Sapa Don Hold Me feeling (−10 mood).',
          'Owing rent gives you Landlord Palava (−20 mood) and, after more than two weeks, the risk of eviction — except from the cheapest room in your city.',
          'You can walk even if your wallet is below zero, but long walks tire you out.',
        ],
      },
      { type: 'h2', text: 'Rule 1: Pay rent on Friday, not Saturday' },
      {
        type: 'p',
        text: 'Rent is due every Saturday at 9 AM. Treat Friday as rent day: move that week’s rent into a separate mental envelope and leave it alone. If you are in Mushin it is ₦2,400; in Yaba ₦6,000; in a Lekki mini-flat ₦17,000.',
      },
      { type: 'h2', text: 'Rule 2: Cook, don’t order' },
      {
        type: 'p',
        text: 'Home cooking is the cheapest way to fix Hunger, and a stocked fridge means the low-Hunger warning is free to answer. Venue food, Chowdeck orders and buka meals are for Fun and Social, not routine. Foodie makes home meals even better by adding Fun.',
      },
      { type: 'h2', text: 'Rule 3: Watch the transport maths' },
      {
        type: 'table',
        headers: ['Ride', 'Fare', 'When to use it'],
        rows: [
          ['Trek', 'Free', 'Short trips or when the wallet is empty'],
          ['Keke / Danfo', '₦100 + ₦5 a km', 'Everyday work trips; half price during a Transport subsidy'],
          ['Okada', '₦150 + ₦8 a km', 'When you are late for a shift'],
          ['Cab', '₦300 + ₦15 a km', 'Rarely — it is the most expensive city ride'],
          ['Your car', '₦0 + ₦6 a km', 'Only fuel; cheapest paid ride if you own one'],
        ],
      },
      {
        type: 'tip',
        title: 'One turn-back a day is free',
        text: 'You can turn back once a day while still on the road and before any task; your fare is refunded, and automatic work keeps your Sim at home for the rest of that day.',
      },
      { type: 'h2', text: 'Rule 4: Never borrow from tomorrow' },
      {
        type: 'list',
        items: [
          'LAPO is the only loan in the game. If you miss a ₦12,000 weekly payment, 10% of that week’s payment is added.',
          'Pay LAPO early from the Sim panel: “Pay ₦12,000 now” covers a week, or “Pay it all off” twice clears it.',
          'If you rolled Nepo Baby with ₦500,000, do not mistake a head start for income. Put most of it in savings or land before lifestyle spending finds it.',
        ],
      },
      { type: 'h2', text: 'Rule 5: Build a one-week buffer' },
      {
        type: 'p',
        text: 'Your first savings goal should be one week of rent plus one week of food. Deposit it in Naija Reserve Bank — savings cannot be robbed or raided and earn 0.5% a week. Once the buffer exists, start buying bonds at ₦10,000 each (2% after seven days).',
      },
      { type: 'h2', text: 'Rule 6: Say no to the three big leaks' },
      {
        type: 'list',
        items: [
          'Spraying cash at clubs: you can choose from ₦500 up to Odogwu mode (₦1m and up), and 20% goes to the DJ.',
          'Casino, LagosBet and lotto: the house always has an edge.',
          'Buying a business before you have rent covered: a bad day can cost a day’s profit, and selling returns only 60% of the price.',
        ],
      },
      { type: 'h2', text: 'What to do when you are already broke' },
      {
        type: 'steps',
        items: [
          { title: 'Claim every free reward', body: 'Today’s Hustle check-in, the three missions and the daily gift cost nothing and pay cash, blessings and Rep.' },
          { title: 'Enter the gem hunt', body: 'Even late finders receive ₦3,000, and the first finder gets ₦50,000.' },
          { title: 'Work a shift or turn on automatic work', body: 'Travel can be free on foot and turning back refunds your fare. Career shifts pay even at 25% partial pay.' },
          { title: 'Check your bank', body: 'Withdraw savings or cash in matured bonds. Check Money history to see where the money actually went.' },
          { title: 'Sell something you do not need', body: 'Cars, furniture and assets can be sold. Remember resale rates before you buy anything as a “quick flip”.' },
        ],
      },
      {
        type: 'warning',
        title: 'Beware “get rich quick” routes',
        text: 'Crime, gambling and borrowing from other players are the three fastest ways to lose money in Lagos Life. The official wiki says plainly that on average crime doesn’t pay.',
      },
    ],
    faqs: [
      {
        question: 'What happens if I cannot pay rent?',
        answer:
          'While you owe rent you get the Landlord Palava feeling (−20 mood). If you owe more than two weeks’ rent you can be evicted, except from the cheapest room in your city.',
      },
      {
        question: 'What is the Sapa Don Hold Me feeling?',
        answer: 'It is a −10 mood penalty that appears when you have under ₦500 in your wallet.',
      },
      {
        question: 'How do I recover from zero money?',
        answer:
          'Claim Today’s Hustle and the check-in, search for the daily gem, work a shift (travel on foot if needed), withdraw savings, and sell something you do not need.',
      },
    ],
    related: ['how-to-make-money', 'money-system', 'savings-bonds-and-lapo', 'beginner-mistakes'],
    sources: ['wiki-needs', 'wiki-homes', 'wiki-transport', 'wiki-whatsnew', 'wiki-bank'],
  },
  {
    slug: 'build-net-worth',
    title: 'How to Build Your Net Worth in Lagos Life',
    seoTitle: 'Lagos Life Net Worth Guide: Every Asset That Counts',
    description:
      'What counts towards Lagos Life net worth, which assets are best at each stage, and a step-by-step plan from your first ₦10,000 to the Lekki Landlord dream.',
    category: 'money',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    publishedAt: '2026-12-12',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life net worth', 'Lagos Life Lekki Landlord', 'Lagos Life assets', 'Lagos Life Forbes list'],
    lede:
      'Net worth is the real scoreboard in Lagos Life: it drives the Forbes rich list, the Big Man tiers and the Lekki Landlord dream. Here is exactly what counts, and the order we would buy it in.',
    blocks: [
      { type: 'h2', text: 'What counts towards net worth' },
      {
        type: 'p',
        text: 'Net worth adds up your wallet, savings and bonds, land, businesses, trailers, buses, cars, furniture and the Property Fund. Notice what is not on the list: clothes, food and a night out. Spending on consumables never raises your score.',
      },
      {
        type: 'table',
        headers: ['Asset', 'How it grows', 'Risk'],
        rows: [
          ['Savings', '0.5% a week, up to ₦1bn', 'Very low — cannot be robbed'],
          ['Bonds', '2% after 7 days', 'Low — locked for 7 days'],
          ['Bare land', 'Weekly compounding; Ibeju-Lekki 5%, Epe 3.75%, Banana Island 1.9%', 'Medium — events move values; 5% fee to sell'],
          ['Invest businesses', 'Daily takings at 6 PM', 'Medium — 1 bad day in 10; sells at 60%'],
          ['Rentals', 'Weekly rent at 0.7×–1.5× market', 'Low–medium; sells at 80%'],
          ['Companies', 'Up to ₦20m an evening across units', 'Higher — wages, rent and 5% tax'],
          ['Cars, furniture, Property Fund', 'Static or fund income', 'Count as assets; cars can be resold'],
        ],
      },
      { type: 'h2', text: 'Stage 1: Your first ₦50,000' },
      {
        type: 'list',
        items: [
          'Work shifts. Even a Retail career pays ₦13,300 at entry and rises to ₦60,000.',
          'Claim Today’s Hustle every day: ₦15,000 bonus when all three missions are done, plus the 7-day check-in.',
          'Enter the gem hunt daily: ₦3,000 at minimum, up to ₦50,000 for first.',
          'Keep ₦1,000+ in Naija Reserve Bank to start earning interest and learn the bank flow.',
        ],
      },
      { type: 'h2', text: 'Stage 2: ₦50,000 to ₦500,000' },
      {
        type: 'steps',
        items: [
          { title: 'Buy bonds', body: 'Every ₦10,000 bond returns 2% after seven days. Hold up to 10 at once and cash in when they mature.' },
          { title: 'Upgrade your career', body: 'Train the skill that unlocks a ₦28,500 starting career (Fitness 3, Coding 3 or Charisma 3). The pay jump is the fastest net-worth multiplier in the game.' },
          { title: 'Study if you can afford it', body: 'UNILAG charges ₦15,000 to accept you and ₦20,000 per session. A First Class adds 20% to pay and starts new jobs one rank higher.' },
          { title: 'Consider the cheapest plot', body: 'A quarter plot in Imota, Ikorodu costs ₦250,000 and grows 2.5% a week — but 40% of the time the omo-onile asks for 10% of the price as foundation money.' },
        ],
      },
      { type: 'h2', text: 'Stage 3: ₦500,000 to ₦5 million' },
      {
        type: 'list',
        items: [
          'Buy your first Invest business: the POS Stand at ₦500,000 has the lowest daily costs in its tier.',
          'Keep buying land — Ibeju-Lekki full plots cost ₦4m and have the fastest listed growth at 5% a week, with only a 20% omo-onile chance.',
          'Keep adding to bonds and savings; interest is small but guaranteed and counts.',
          'Furnish your home: furniture counts towards net worth and a nicely decorated home gives up to +18 Fine House mood.',
        ],
      },
      { type: 'h2', text: 'Stage 4: ₦5 million to ₦1,000,000,000' },
      {
        type: 'p',
        text: 'Beyond the Lekki Landlord dream the same logic scales up: the Barbing Salon (₦6m), Car Wash (₦15m), Event Centre (₦60m) and Quilox Share (₦250m), plus rentals (up to 5), trailers (up to 3), buses (up to 12) and companies (up to 3 with 4 branches each). At ₦1bn you reach the VIP tier on the Forbes rich list.',
      },
      {
        type: 'tip',
        title: 'Sell in a rally, not in a shock',
        text: 'Land values move with events: Market Rally adds 6% to Banana Island and 4% to Lekki Phase 2, while CBN Rate Hike takes 6% off Banana Island. Time your land sales.',
      },
      {
        type: 'warning',
        title: 'Net worth is not cash',
        text: 'A ₦500,000 POS Stand will not pay Saturday’s rent. Keep one week of rent and food in your wallet before you buy any asset, and remember Invest businesses sell for only 60% of their price.',
      },
    ],
    faqs: [
      {
        question: 'Does furniture count towards net worth?',
        answer: 'Yes. Net worth includes furniture, along with your wallet, savings, bonds, land, businesses, trailers, buses, cars and the Property Fund.',
      },
      {
        question: 'What is the fastest-growing land?',
        answer: 'Ibeju-Lekki full plots are listed at 5% weekly growth, the fastest on the official table. Epe grows 3.75% and Lekki Phase 2 grows 3.1%.',
      },
      {
        question: 'How do I see my net worth ranking?',
        answer: 'Open Phone → Forbes to see the top 50 players by net worth and where you stand. Your place updates a minute or two after your money changes.',
      },
    ],
    related: ['game-economy', 'property-investment', 'savings-bonds-and-lapo', 'lifetime-dreams'],
    sources: ['wiki-wallet', 'wiki-land', 'wiki-business', 'wiki-bank', 'wiki-homes', 'wiki-whatsnew'],
  },
  {
    slug: 'savings-bonds-and-lapo',
    title: 'Savings, Bonds and Paying Off LAPO',
    seoTitle: 'Lagos Life Savings, Bonds & LAPO: Full Math Guide',
    description:
      'Naija Reserve Bank savings at 0.5% a week, bonds at 2% per seven days and LAPO loan repayment: the full rules, limits and best order of operations.',
    category: 'money',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    publishedAt: '2026-12-14',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life savings', 'Lagos Life bonds', 'Lagos Life LAPO', 'Naija Reserve Bank', 'Lagos Life bank'],
    lede:
      'The Naija Reserve Bank is the safest place for your money in Lagos Life, and LAPO is the only place to borrow. This guide covers every number: rates, minimums, limits, penalties and when to pay off your loan early.',
    blocks: [
      { type: 'h2', text: 'Where the bank lives' },
      {
        type: 'p',
        text: 'Phone → Bank has your statement, bills and the bank itself. Open it and scroll to the Naija Reserve Bank card to find Save and Bonds. Your savings and bonds both count towards net worth.',
      },
      { type: 'h2', text: 'Naija Reserve Bank savings' },
      {
        type: 'table',
        headers: ['Rule', 'Value'],
        rows: [
          ['Interest', '0.5% a week, up to ₦1bn'],
          ['Interest timing', 'Builds by the minute; whole Naira are added to savings at most once a day'],
          ['Deposits and withdrawals', 'At least ₦1,000 each'],
          ['Daily limits', 'Up to 20 deposits and 20 withdrawals a day'],
          ['Safety', 'Savings count towards net worth and cannot be robbed or raided'],
        ],
      },
      {
        type: 'p',
        text: 'To save or withdraw, open Save on the Naija Reserve Bank card, enter an amount or tap a quick amount, then tap Deposit or Withdraw. The amount appears on the button.',
      },
      { type: 'h2', text: 'Government bonds' },
      {
        type: 'table',
        headers: ['Rule', 'Value'],
        rows: [
          ['Term', '7 days'],
          ['Return', '2%, fixed when you buy'],
          ['Minimum', '₦10,000 per bond'],
          ['Hold limits', 'Up to 10 bonds at once and up to ₦500m in bonds'],
          ['Buying limit', 'Up to 10 bonds a day'],
          ['Payout', 'Not automatic — tap Cash in when it matures'],
        ],
      },
      {
        type: 'tip',
        title: 'Bonds beat savings if you can wait',
        text: '2% per seven days is four times the 0.5% weekly savings rate, but your money is locked until the bond matures. Keep your rent money in savings and put spare cash in bonds.',
      },
      { type: 'h2', text: 'LAPO: the only loan in the game' },
      {
        type: 'list',
        items: [
          'LAPO gives you ₦60,000 and you owe ₦72,000 in total.',
          'LAPO collects ₦12,000 every seven days from 10 AM.',
          'If you cannot pay, a 10% penalty is added to that week’s payment.',
          'LAPO is the only loan in the game — there is no other way to borrow.',
        ],
      },
      {
        type: 'steps',
        items: [
          { title: 'Open the Sim panel', body: 'Tap your Sim’s portrait.' },
          { title: 'Pay one week', body: 'On the LAPO card, tap “Pay ₦12,000 now” to pay one week.' },
          { title: 'Or clear it', body: 'Tap “Pay it all off” twice to clear the loan completely.' },
        ],
      },
      { type: 'h2', text: 'Should you pay off LAPO early?' },
      {
        type: 'p',
        text: 'Yes, if you have spare cash. The LAPO start adds a ₦12,000 weekly obligation and a 10% penalty risk, but it also gives you Hustle level 2 and 25% faster skill growth for the whole account. Paying the loan down quickly lets you keep the best part of the deal without the risk.',
      },
      { type: 'h2', text: 'Question: should I save or pay LAPO first?' },
      {
        type: 'p',
        text: 'Keep a small buffer — enough for one week of rent — in savings so a bad week does not trigger a LAPO penalty. After that, paying LAPO off is the stronger move: the 10% penalty is far more expensive than the 0.5% savings rate.',
      },
      { type: 'h2', text: 'A simple weekly routine' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Friday: set aside next week’s rent (due Saturday 9 AM).',
          'Friday: pay ₦12,000 to LAPO if you owe it.',
          'Saturday: after rent, move any spare cash above your ₦10,000 buffer into a bond.',
          'Sunday: cash in any bond that has matured and review Money history.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does LAPO cost in total?',
        answer: 'You borrow ₦60,000 and repay ₦72,000 in total: six payments of ₦12,000, each seven days apart from 10 AM.',
      },
      {
        question: 'Can I have more than one bond at a time?',
        answer: 'Yes. You can hold up to 10 bonds at once and up to ₦500m in bonds, and you can buy up to 10 bonds a day.',
      },
      {
        question: 'Can savings be robbed?',
        answer: 'No. Savings count towards net worth and cannot be robbed or raided. That is a big reason to keep your buffer in the bank rather than the wallet.',
      },
      {
        question: 'What is the minimum bank deposit?',
        answer: '₦1,000 per deposit or withdrawal, with up to 20 of each per day.',
      },
    ],
    related: ['money-system', 'build-net-worth', 'how-to-make-money', 'character-creation'],
    sources: ['wiki-bank', 'wiki-wallet', 'wiki-sim', 'wiki-whatsnew'],
  },
]
