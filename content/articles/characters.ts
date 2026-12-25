import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const characterArticles: Article[] = [
  {
    slug: 'character-creation',
    title: 'Character Creation and Starting Backgrounds',
    seoTitle: 'Lagos Life Character Creation Guide: Traits, Dreams & Starts',
    description:
      'How Lagos Life character creation works: the five-step Sim builder, all ten traits, the five lifetime dreams, the birth lottery odds and every starter home.',
    category: 'characters',
    image: '/images/thumb-characters.webp',
    imageAlt: 'Illustration of three stylish Nigerian characters standing side by side under warm studio light.',
    publishedAt: '2026-11-15',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life character creation', 'Lagos Life starting backgrounds', 'Lagos Life birth lottery', 'Lagos Life starter homes'],
    featured: true,
    lede:
      'Your Sim is built in five steps: Look → Personality → Dream → Birth lottery → Home. Each choice changes real numbers — pay, skill growth, starting cash and weekly rent — so this guide walks through every option with the official values.',
    blocks: [
      { type: 'h2', text: 'The five-step creation flow' },
      {
        type: 'steps',
        items: [
          {
            title: 'Look',
            body: 'Choose Woman or Man, then hairstyle, outfit, fabric, skin tone and colours. For a Man, choose a beard style in Hair → Facial hair; facial hair is removed if you switch to Woman. Drag to spin your Sim, or tap the shuffle button to randomise.',
          },
          { title: 'Personality', body: 'Choose exactly 2 traits from ten. This is the most mechanically important decision on the screen.' },
          { title: 'Dream', body: 'Pick one lifetime aspiration. You can change it once a week for free.' },
          { title: 'Birth lottery', body: 'Roll once for Nepo Baby or LAPO Baby. It is rolled once per account.' },
          { title: 'Home', body: 'Choose a starting home. Each card shows your starting cash and weekly rent. Tap Move in to begin.' },
        ],
      },
      { type: 'h2', text: 'All ten personality traits' },
      {
        type: 'table',
        headers: ['Trait', 'Effect', 'Best for'],
        rows: [
          ['Hustler', 'Hustle ×1.5; work +20%', 'Careers, promotions, Civil Service'],
          ['Foodie', 'Cooking ×1.6; food is more fun', 'Home routines, Chef career'],
          ['Owambe Spirit', 'Fun drains ×1.3; parties give lots of Fun', 'Social play, nightlife'],
          ['Gym Rat', 'Fitness ×1.6', 'Aviation, Medicine, Oil & Gas'],
          ['Smooth Talker', 'Charisma ×1.5; better socials', 'Real Estate, dating, friendships'],
          ['Lazy Bone', 'Energy drains ×0.7; work −15%', 'Studying, exploring'],
          ['Clean Pikin', 'Hygiene drains ×0.65', 'Long days out, low maintenance'],
          ['Night Crawler', 'Energy drains ×0.85, less at night; loves nightlife', 'DJ, Music, clubs'],
          ['Tech Bro or Sis', 'Coding ×1.6', 'Tech, Product Management'],
          ['Musical', 'Music ×1.6', 'Music career, Afrobeats Star dream'],
        ],
        caption: 'Trait effects verified against the official wiki: Creating your Sim.',
      },
      {
        type: 'tip',
        title: 'A safe pair for new players',
        text: 'Hustler + one skill trait is the most forgiving combination. Hustler pays off from your very first shift, and the skill trait speeds up one of the careers that needs a level 3 skill.',
      },
      { type: 'h2', text: 'The five lifetime dreams' },
      {
        type: 'list',
        items: [
          'Oga at the Top — reach the top of any career.',
          'Lekki Landlord — reach a net worth of ₦1,000,000.',
          'Afrobeats Star — reach Music level 10.',
          'Everybody’s Padi — become best friends with 4 people.',
          'Yaba Unicorn — get funded at CcHub.',
        ],
      },
      {
        type: 'p',
        text: 'Completing your Dream awards a trophy and +20 blessings. Because you can change the Dream once a week for free, pick the one that matches your first month and switch later if your plans change.',
      },
      { type: 'h2', text: 'The birth lottery' },
      {
        type: 'p',
        text: 'The birth lottery is rolled once per account. The odds of being a Nepo Baby are 1 in 5; the rest of the time you get the LAPO start. This is the single largest difference between two new accounts.',
      },
      {
        type: 'table',
        headers: ['Result', 'Odds', 'What you start with'],
        rows: [
          [
            'Nepo Baby',
            '1 in 5',
            '₦500,000, Daddy’s Prado (you only pay fuel), a furnished Lekki flat with rent paid by Daddy, and a connected job as Branch Manager in Lagos',
          ],
          [
            'LAPO Baby',
            '4 in 5',
            'Your home’s starting cash plus a ₦60,000 LAPO loan. Repay ₦12,000 a week for ₦72,000 total. Hustle starts at 2 and every skill grows 25% faster',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Do not sleep on the LAPO start: the 25% skill-growth boost lasts for the life of the account, and Hustle 2 is halfway to the Hustle 3 that Lagos Civil Service asks for.',
      },
      { type: 'h2', text: 'Starter homes, cash and rent' },
      {
        type: 'table',
        headers: ['Home', 'Starting cash', 'Rent per week'],
        rows: [
          ['Mushin face-me-I-face-you', '₦16,000', '₦2,400'],
          ['Yaba self-contain', '₦36,000', '₦6,000'],
          ['Lekki mini-flat (Nepo only)', '₦104,000', '₦17,000'],
        ],
      },
      {
        type: 'p',
        text: 'There is also the UNILAG student start: ₦14,000 cash, a hall bunk costing ₦1,200 a week, an allowance of ₦3,000 every Monday and your first fees paid. Rent is due on Saturdays, and you pay no home rent in the first 24 hours of a new life.',
      },
      {
        type: 'note',
        title: 'How your cash is affected',
        text: 'A Nepo Baby who picks the Lekki flat starts with ₦500,000 and ₦17,000 rent. A LAPO Baby in Yaba starts with ₦36,000 from the home plus the ₦60,000 loan, and owes ₦12,000 a week. Check the weekly cost before you tap Move in.',
      },
      { type: 'h2', text: 'Appearance customisation tips' },
      {
        type: 'list',
        items: [
          'Fabric choices include Nigerian and Ghanaian prints — Ghana wear such as adinkra cloth is available to dress in later, too.',
          'Your username is also your Sim’s name, so pick something you will not want to change.',
          'You can change your username once every 30 days from Sim panel → Profile → Change.',
        ],
      },
      {
        type: 'warning',
        title: 'You cannot reroll everything',
        text: 'The birth lottery is rolled once per account. Starting a new life from the title screen replaces your current life permanently, so treat the lottery as final before you invest time in your first life.',
      },
    ],
    faqs: [
      {
        question: 'What are the odds of a Nepo Baby in Lagos Life?',
        answer: '1 in 5. Everyone else gets the LAPO start, which adds a ₦60,000 loan but makes every skill grow 25% faster.',
      },
      {
        question: 'Can I choose a different starting home later?',
        answer:
          'Yes. Phone → Houses lists homes you can rent or buy in your city. Moving to a rented home costs three weeks’ rent (two weeks in advance plus a one-week agent fee).',
      },
      {
        question: 'Does the starting home affect my cash?',
        answer:
          'Yes. Each home has its own starting cash and weekly rent: Mushin ₦16,000 and ₦2,400, Yaba ₦36,000 and ₦6,000, Lekki mini-flat ₦104,000 and ₦17,000, and the UNILAG student start ₦14,000 with a ₦1,200 bunk.',
      },
    ],
    related: ['personality-traits', 'lifetime-dreams', 'getting-started', 'savings-bonds-and-lapo'],
    sources: ['wiki-sim', 'wiki-wallet', 'wiki-homes', 'wiki-account'],
  },
  {
    slug: 'personality-traits',
    title: 'Lagos Life Personality Traits Explained',
    seoTitle: 'Lagos Life Personality Traits: All 10 Traits & Best Combos',
    description:
      'Every Lagos Life personality trait with its exact effects, plus the best two-trait combinations for careers, money, studying and social play.',
    category: 'characters',
    image: '/images/thumb-characters.webp',
    imageAlt: 'Illustration of three stylish Nigerian characters standing side by side under warm studio light.',
    publishedAt: '2026-11-27',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life traits', 'Lagos Life personality', 'Lagos Life best traits', 'Lagos Life Hustler', 'Lagos Life Gym Rat'],
    lede:
      'You choose exactly two personality traits when you create your Sim, and they are never changed. Each one changes a hard number — skill speed, work performance or need decay. Here is the full table, then the best pairs for each play style.',
    blocks: [
      { type: 'h2', text: 'All ten traits at a glance' },
      {
        type: 'table',
        headers: ['Trait', 'Exact effect', 'Category'],
        rows: [
          ['Hustler', 'Hustle ×1.5; work performance +20%', 'Work and skill'],
          ['Foodie', 'Cooking ×1.6; food is more fun', 'Skill and need'],
          ['Owambe Spirit', 'Fun drains ×1.3; parties give lots of Fun', 'Need trade-off'],
          ['Gym Rat', 'Fitness ×1.6', 'Skill'],
          ['Smooth Talker', 'Charisma ×1.5; better socials', 'Skill and social'],
          ['Lazy Bone', 'Energy drains ×0.7; work performance −15%', 'Need trade-off'],
          ['Clean Pikin', 'Hygiene drains ×0.65', 'Need'],
          ['Night Crawler', 'Energy drains ×0.85, less drain at night; loves nightlife', 'Need and lifestyle'],
          ['Tech Bro or Sis', 'Coding ×1.6', 'Skill'],
          ['Musical', 'Music ×1.6', 'Skill'],
        ],
        caption: 'Effects taken directly from the official wiki: Creating your Sim.',
      },
      { type: 'h2', text: 'What each trait actually unlocks' },
      { type: 'h3', text: 'Hustler' },
      {
        type: 'p',
        text: 'The most straightforward trait in the game. Work performance goes up 20%, which helps you hit 100% performance shifts, win Employee of the shift and climb grades faster. Hustle ×1.5 gets you to Hustle 3 for the Lagos Civil Service career.',
      },
      { type: 'h3', text: 'Foodie' },
      {
        type: 'p',
        text: 'Cooking grows 1.6× faster and food is more fun. It is a quality-of-life trait: meals cover Hunger and Fun at the same time. No listed career demands Cooking, so pair it with a skill or work trait.',
      },
      { type: 'h3', text: 'Owambe Spirit' },
      {
        type: 'p',
        text: 'Parties give lots of Fun, but Fun drains 1.3× faster. It is strong if you enjoy nightlife, events and social venues, and awkward if you mostly stay home. The Owambe season governor policy makes Fun 30% stronger.',
      },
      { type: 'h3', text: 'Gym Rat' },
      {
        type: 'p',
        text: 'Fitness ×1.6. Fitness 3 is required for Aviation (₦27,600–₦95,000), Medicine (₦28,500–₦90,000) and the Port Harcourt Oil & Gas career (₦28,500–₦96,000, Fitness 3 or Coding 3). Gym Rat is one of the highest-value traits in the game.',
      },
      { type: 'h3', text: 'Smooth Talker' },
      {
        type: 'p',
        text: 'Charisma ×1.5 and better socials. Charisma 3 opens Real Estate (₦25,700–₦88,000), and Charisma 2 is one of two routes into Abuja Civil Service.',
      },
      { type: 'h3', text: 'Lazy Bone' },
      {
        type: 'p',
        text: 'Energy drains at 0.7×, so your days last longer and passing out is far less likely. The cost is −15% work performance. It is a good trait for a student or explorer who works fewer shifts.',
      },
      { type: 'h3', text: 'Clean Pikin' },
      {
        type: 'p',
        text: 'Hygiene drains at 0.65×, the slowest decay of any need. Fewer Smelly moodlets and fewer showers mean a higher average mood, which speeds up all skill growth.',
      },
      { type: 'h3', text: 'Night Crawler' },
      {
        type: 'p',
        text: 'Energy drains at 0.85×, with even less drain at night, and nightlife is a favourite. Perfect for the DJ career at Quilox (shifts 10 PM–5 AM) or Music at the Shrine.',
      },
      { type: 'h3', text: 'Tech Bro or Sis' },
      {
        type: 'p',
        text: 'Coding ×1.6. Coding 3 unlocks Product Management at CcHub (₦28,500–₦92,000) and Coding 2 is the other route into Abuja Civil Service. Tech and Product Management are both Monday-to-Friday careers.',
      },
      { type: 'h3', text: 'Musical' },
      {
        type: 'p',
        text: 'Music ×1.6. Music is the highest-ceiling career in Lagos (up to ₦99,000 a shift) and Music level 10 completes the Afrobeats Star dream.',
      },
      { type: 'h2', text: 'The best two-trait combinations' },
      {
        type: 'table',
        headers: ['Play style', 'Traits', 'Why it works'],
        rows: [
          ['Career climber', 'Hustler + Tech Bro or Sis / Musical / Gym Rat', 'Work bonus plus a faster route to a high-paying career'],
          ['Student', 'Lazy Bone + Fast-moving skill trait', 'Longer study days, and skills grow 15% faster while your mood is above 40'],
          ['Nightlife and social', 'Night Crawler + Owambe Spirit or Smooth Talker', 'Energy lasts at night and parties or socials go further'],
          ['Hands-off saver', 'Clean Pikin + Lazy Bone', 'Two slow needs and fewer mood penalties, but avoid work-heavy plans'],
          ['Low-maintenance new player', 'Hustler + Clean Pikin', 'A pay bump plus the easiest need to forget about'],
        ],
      },
      { type: 'h2', text: 'Which trait is best in 2026?' },
      {
        type: 'p',
        text: 'There is no single best trait: the strongest choice depends on the career you want. Statistically, the three skill traits tied to the highest-paying careers are Gym Rat (Fitness), Tech Bro or Sis (Coding) and Musical (Music). Hustler is the best general-purpose work trait, and Lazy Bone is the best trait for studying and exploring.',
      },
      {
        type: 'tip',
        title: 'Think about hiring requirements first',
        text: 'Only four skills are checked when you apply for a career in Lagos: Fitness 3, Coding 3, Comedy 3 (Broadcasting) and Charisma 3 (Real Estate). Build your pair around the one you want.',
      },
    ],
    faqs: [
      {
        question: 'Can I change my traits after creating my Sim?',
        answer:
          'The official wiki does not list a way to change traits after creation. Treat them as permanent and choose carefully.',
      },
      {
        question: 'Which trait makes the most money?',
        answer:
          'Traits do not change salary directly. Hustler adds 20% work performance, which speeds promotions, and the skill traits get you to the level-3 requirement for the best-paying careers faster.',
      },
      {
        question: 'Is Lazy Bone bad?',
        answer:
          'No. It cuts work performance by 15% but slows Energy drain to 0.7×. It is a strong trait for students, explorers and players who do not plan to work shifts every day.',
      },
    ],
    related: ['character-creation', 'lifetime-dreams', 'school-and-skills', 'jobs-and-careers-explained'],
    sources: ['wiki-sim', 'wiki-careers', 'wiki-needs', 'wiki-jobs'],
  },
  {
    slug: 'lifetime-dreams',
    title: 'Lifetime Dreams and How to Achieve Them',
    seoTitle: 'Lagos Life Lifetime Dreams: All 5 Dreams & How to Finish Them',
    description:
      'All five Lagos Life lifetime dreams, their rewards, and a practical plan for finishing Oga at the Top, Lekki Landlord, Afrobeats Star, Everybody’s Padi and Yaba Unicorn.',
    category: 'characters',
    image: '/images/thumb-money.webp',
    imageAlt: 'Illustration of a wallet with golden banknotes and coins on a dark surface.',
    publishedAt: '2026-12-01',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life lifetime dream', 'Lagos Life dreams', 'Lagos Life Lekki Landlord', 'Lagos Life Afrobeats Star'],
    lede:
      'A lifetime dream is the long-term goal you pick for your Sim. Completing one awards a trophy and +20 blessings, and you can change your Dream once a week for free. Here is every dream and the shortest honest route to each.',
    blocks: [
      { type: 'h2', text: 'How dreams work' },
      {
        type: 'list',
        items: [
          'You pick one of five dreams during character creation.',
          'Completing it awards a trophy and +20 blessings.',
          'You can change your dream once a week for free.',
          'Dreams are separate from Life Goals and the City Ladder in Phone → Life; those give you smaller, closer targets along the way.',
        ],
      },
      { type: 'h2', text: '1. Oga at the Top — reach the top of any career' },
      {
        type: 'p',
        text: 'This dream is finished when you hold the top post of any one career. The official wiki estimates about 7–8 weeks from Intern to the top. The final step is a board interview; if you fail, you can try again after 3 days.',
      },
      {
        type: 'list',
        items: [
          'Climb grades I–IV at 5% pay steps by ending shifts at 100% performance.',
          'Meet the skill, Rep and time-in-grade requirements for each new rank: usually a skill of 1, 3, 5 or 7 and 14 or 21 days.',
          'Use Hustler (+20% performance), a degree (up to 20% pay, plus 5% related) and short courses (15% performance) to move faster.',
          'Choose a career that matches one of your traits — Music with Musical, Tech with Tech Bro or Sis, Real Estate with Smooth Talker.',
        ],
      },
      { type: 'h2', text: '2. Lekki Landlord — reach ₦1,000,000 net worth' },
      {
        type: 'p',
        text: 'Net worth adds up your wallet, savings and bonds, land, businesses, trailers, buses, cars, furniture and the Lagos Property Fund. You do not need ₦1 million in cash — you need ₦1 million in assets.',
      },
      {
        type: 'table',
        headers: ['Move', 'Why it builds net worth'],
        rows: [
          ['Save in Naija Reserve Bank', '0.5% a week; savings count towards net worth and cannot be robbed'],
          ['Buy bonds', '2% after 7 days; hold up to 10 at once'],
          ['Buy bare land', 'Compounds weekly — Ibeju-Lekki grows 5% a week, the fastest listed plot'],
          ['Buy Invest businesses', 'Pay at 6 PM daily and count as assets'],
          ['Furnish your home', 'Furniture counts towards net worth and can give up to +18 Fine House'],
        ],
      },
      {
        type: 'tip',
        title: 'Watch the landing events',
        text: 'Land values move during events: Market Rally lifts Banana Island +6%, while a CBN Rate Hike cuts it −6%. Selling during a rally can add to your net worth total.',
      },
      { type: 'h2', text: '3. Afrobeats Star — reach Music level 10' },
      {
        type: 'p',
        text: 'Music is one of nine skills and levels from 0 to 10. The quickest route is the Musical trait (Music ×1.6), keeping your mood above 40 (skills grow 15% faster), and practising at home and at the New Afrika Shrine.',
      },
      {
        type: 'list',
        items: [
          'Music is also the skill behind the Music career, which pays ₦13,300 to ₦99,000 a shift.',
          'Keep using Music: after 7 days without using a skill it fades by about one level every 20 days.',
          'Promoting your track in the clubs costs game money but gets your artist name on the banner.',
        ],
      },
      { type: 'h2', text: '4. Everybody’s Padi — become best friends with 4 people' },
      {
        type: 'p',
        text: 'This is the social dream. You can date up to 4 real players or one townsperson, and friendships grow through messages, visits, shared venues and time together.',
      },
      {
        type: 'list',
        items: [
          'Send messages and voice notes. Phone → Messages keeps your history tidy.',
          'Visit friends’ houses on the map: a green dot means they are home.',
          'Use groups and Lagos Gist to find players online at the same time as you.',
          'Smooth Talker makes socials better. Keeping Social above 20% avoids the Lonely feeling.',
        ],
      },
      { type: 'h2', text: '5. Yaba Unicorn — get funded at CcHub' },
      {
        type: 'p',
        text: 'The startup dream: build a business and win funding at CcHub in Yaba. The official wiki does not publish the exact funding requirements yet, so we have not invented them.',
      },
      {
        type: 'note',
        title: 'Unverified details',
        text: 'The detailed steps for getting funded at CcHub are not documented in the official wiki. Visit the CcHub place card in-game for the current requirements. Coding is the skill tied to the Yaba tech scene, so build it first.',
      },
      { type: 'h2', text: 'Which dream should you pick first?' },
      {
        type: 'table',
        headers: ['If you want…', 'Pick', 'Why'],
        rows: [
          ['A dream you can finish while working', 'Oga at the Top', 'It lines up with normal career progress'],
          ['To learn investing', 'Lekki Landlord', 'It teaches savings, bonds, land and businesses'],
          ['A skill-based chase', 'Afrobeats Star', 'Music 10 is clear and measurable'],
          ['To play with friends', 'Everybody’s Padi', 'It rewards the social side of the game'],
          ['A tech storyline', 'Yaba Unicorn', 'Best paired with a CcHub career'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What do I get for finishing a lifetime dream?',
        answer: 'A trophy and +20 blessings, which can be spent on permanent perks.',
      },
      {
        question: 'Can I change my lifetime dream?',
        answer: 'Yes, once a week for free.',
      },
      {
        question: 'How do I reach ₦1,000,000 net worth fastest?',
        answer:
          'Save weekly, buy bonds with spare cash, buy land that compounds (Ibeju-Lekki listed at 5% a week), then add an Invest business when you can afford the daily cost risk.',
      },
    ],
    related: ['character-creation', 'build-net-worth', 'personality-traits', 'relationships'],
    sources: ['wiki-sim', 'wiki-whatsnew', 'wiki-business', 'wiki-land', 'wiki-needs', 'wiki-bank'],
  },
  {
    slug: 'relationships',
    title: 'Understanding Relationships and Social Interactions',
    seoTitle: 'Lagos Life Relationships Guide: Dating, Marriage & Friends',
    description:
      'How relationships work in Lagos Life: messages, groups, Lagos Gist, dating up to four players, engagement, weddings, moving in, children and staying safe.',
    category: 'characters',
    image: '/images/thumb-characters.webp',
    imageAlt: 'Illustration of three stylish Nigerian characters standing side by side under warm studio light.',
    publishedAt: '2026-12-03',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life relationships', 'Lagos Life dating', 'Lagos Life marriage', 'Lagos Life friends', 'Lagos Life social'],
    lede:
      'Lagos Life is a social game before it is a money game. This guide covers the ways you interact with real players — chat, feeds, groups, courtship, marriage, children and visits — with the rules the official wiki confirms.',
    blocks: [
      { type: 'h2', text: 'Messages and groups' },
      {
        type: 'list',
        items: [
          'Phone → Messages is for one-to-one chats. You can send text, stickers and voice notes, and reply, react, edit, delete or forward.',
          'Chats can show cards for things like gifts, invitations and money transfers.',
          'Groups let you chat and plan meet-ups with several players at once.',
          'You can block or report a player; a mute stops some chat and posting features for 24 hours.',
        ],
      },
      { type: 'h2', text: 'Lagos Gist and the social apps' },
      {
        type: 'p',
        text: 'Lagos Gist is the public feed of short posts, hearts and comments. Latest shows recent posts, Trending shows the most-liked posts of the last 24 hours, and Following shows posts from your contacts from the last 14 days. There are also Vbook and Vgram feeds for pictures, reels and stories, and a Live tab for Spaces and Hangouts.',
      },
      { type: 'h2', text: 'Meeting people in person' },
      {
        type: 'list',
        items: [
          'Venues are the easiest place to meet players. Your phone shows how many players are there and the venue’s vibe.',
          'Table games — Pool, Ayo Olopon, Whot!, Ludo, Chess — let you play for game money or with no stake.',
          'Visit another player’s house from the map. A green dot means home, amber means online but out, and grey means away.',
          'Two Seats is a stranger-chat mode where you talk as 3D avatars. It needs no download and no real name, and has 16 reactions from wave and high five to slow dance and kiss.',
        ],
      },
      { type: 'h2', text: 'Dating and marriage' },
      {
        type: 'p',
        text: 'You can date up to 4 real players or one townsperson. With a real player you can get engaged, marry, have children and live together. Engaged and live-in partners can feed and play with your pets.',
      },
      {
        type: 'steps',
        items: [
          { title: 'Date', body: 'Date real players or a townsperson. Being engaged gives the Engaged! feeling (+30 for 48 hours).' },
          { title: 'Propose', body: 'Propose with a ring from Phone → Family. You can host a wedding at an event centre.' },
          { title: 'Move in', body: 'Move in from Phone → Family → your bae → Move in. The host pays the rent, and the partner can chip in and rearrange the home.' },
          { title: 'Start a family', body: 'Engaged or married couples can have as many children as they like. Babies grow through milestones over real days.' },
        ],
      },
      {
        type: 'tip',
        title: 'The marriage certificate',
        text: 'A marriage certificate is one of the papers you can earn, and it comes from a wedding. Keep it in your wallet alongside your NIN, licence and passport.',
      },
      { type: 'h2', text: 'Children, ageing and family care' },
      {
        type: 'list',
        items: [
          'Babies grow through milestones over real days and have game ages; children can grow into adults.',
          'Sims do not age. Your own Sim stays the same age forever.',
          'Phone → Family covers caring for children, spending time with relatives, staying at your bae’s home, naming heirs in your will and divorce.',
          'Parents can feed children for ₦2,500 or play with them for free.',
        ],
      },
      { type: 'h2', text: 'Parties, events and spraying cash' },
      {
        type: 'p',
        text: 'You can book an event centre for a wedding or party — state-run halls or a hall owned by a player. At nightclubs and venues you can spray cash, which is a real expense: decide your limit before you go in.',
      },
      { type: 'h2', text: 'Live Court and settling disputes' },
      {
        type: 'p',
        text: 'If another player wrongs you, Live Court lets you take them to the Lagos High Court, Igbosere. You can hire a player lawyer, speak by text or voice, and an AI judge decides the case.',
      },
      {
        type: 'warning',
        title: 'Staying safe on a social game',
        text: 'Never share your password, never send real money outside the official top-up flow, and never share personal details with strangers in Two Seats. Use block and report when someone crosses a line, and contact official support for anything serious.',
      },
    ],
    faqs: [
      {
        question: 'How many people can I date in Lagos Life?',
        answer: 'Up to 4 real players, or one townsperson.',
      },
      {
        question: 'Can I have children in Lagos Life?',
        answer:
          'Yes. Engaged or married couples can have as many children as they like. Babies grow through milestones over real days and can grow into adults.',
      },
      {
        question: 'Can my partner move into my house?',
        answer:
          'Yes. Use Phone → Family → your bae → Move in. The host pays the rent, and the partner can chip in and rearrange the home.',
      },
      {
        question: 'Does Lagos Life have a public feed?',
        answer:
          'Yes. Lagos Gist is a feed of short posts, hearts and comments with Latest, Trending (last 24 hours) and Following views.',
      },
    ],
    related: ['gameplay-features', 'lifetime-dreams', 'daily-needs', 'tips-and-tricks'],
    sources: ['wiki-social', 'wiki-sim', 'wiki-whatsnew', 'blog-two-seats'],
  },
]
