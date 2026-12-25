import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const jobArticles: Article[] = [
  {
    slug: 'jobs-and-careers-explained',
    title: 'Lagos Life Jobs and Careers Explained',
    seoTitle: 'Lagos Life Jobs and Careers Explained: All 35 Careers',
    description:
      'How jobs work in Lagos Life: applying, shifts, work styles, travel, pay, skill requirements and every one of the 35 careers across Lagos, Abuja and Port Harcourt.',
    category: 'jobs',
    image: '/images/thumb-jobs.webp',
    imageAlt: 'Illustration of a Lagos office district at blue hour with glass towers and danfo buses.',
    publishedAt: '2026-11-19',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life jobs', 'Lagos Life careers', 'Lagos Life salary', 'Lagos Life shift', 'Lagos Life work'],
    featured: true,
    lede:
      'Careers are the backbone of your income in Lagos Life. There are 35 of them across three cities, each with its own workplace, work days, pay range and hiring requirement. This guide explains the system, then lists every career.',
    blocks: [
      { type: 'h2', text: 'How a career works' },
      {
        type: 'p',
        text: 'A career pays you per shift, with one shift on each work day. A shift lasts 60 real minutes. Work well and you move up through grades and ranks, earning more each step.',
      },
      {
        type: 'steps',
        items: [
          { title: 'Find a job', body: 'Open Phone → Jobs. Each career shows its pay per shift, work days and any skill requirement.' },
          { title: 'Apply', body: 'Tap Apply. The button tells you whether you can start today, tomorrow or Monday.' },
          { title: 'Go to work', body: 'On a work day between 6 AM and 10 PM, tap “Go to work”. Pick your ride — walk for free, or take a keke, danfo, okada, cab or your own car.' },
          { title: 'Choose a work style', body: 'Do Your Work, Work Like Jaguda, Gist with Colleagues, Suck Up to Oga or Take Am Easy.' },
          { title: 'Finish the tasks', body: 'Complete each pop-up task within 2 minutes. Your shift ends after 60 minutes and you go home.' },
        ],
      },
      { type: 'h2', text: 'Work styles and what they do' },
      {
        type: 'list',
        items: [
          'Do Your Work — the steady default; no extra drain described.',
          'Work Like Jaguda — drains Energy and Fun.',
          'Gist with Colleagues, Suck Up to Oga and Take Am Easy — alternative styles that change how the shift plays out.',
          'Win 4 tasks in a shift for Employee of the shift and a 15% pay bonus.',
        ],
      },
      { type: 'h2', text: 'Leaving early, lateness and automatic work' },
      {
        type: 'list',
        items: [
          'Leaving before 10% of a shift earns no pay. After that you are paid for the share you worked, with a minimum of 25%.',
          'There is no penalty for being late or missing shifts, and you cannot be fired.',
          'Clocking in within 90 minutes of your start time gives Early bird (+3 performance).',
          'Tick “Go automatically” in Jobs, and at shift time your Sim goes to work if nothing else is queued.',
          'Travel costs ₦150 by ride and is free on foot. You can turn back once a day while still on the road and before any task; your fare is refunded, and automatic work keeps your Sim at home for the rest of that day.',
        ],
      },
      { type: 'h2', text: 'Pay, tax and bonuses' },
      {
        type: 'list',
        items: [
          'Each rank has grades I–IV, with 5% between grades.',
          'You move up a grade after a shift ends at 100% performance and you have worked enough shifts at your grade.',
          'Win 4 tasks: Employee of the shift, +15% pay.',
          'A degree can add up to 25% (up to 20% from your degree class, plus 5% if the degree is related to the career). A Master’s and a PhD each add 5%.',
          'A UNILAG short-course certificate adds 15% performance in its career.',
          'Income tax is taken off after the weekly allowance: the first ₦1m a week is tax-free, then a flat 7%.',
        ],
      },
      { type: 'h2', text: 'All 35 careers' },
      {
        type: 'p',
        text: 'These are the careers listed in the official wiki’s Every career page for build 1798199166. Pay ranges run from the entry grade to the top grade.',
      },
      {
        type: 'table',
        headers: ['Career', 'City', 'Workplace', 'Work days', 'Pay per shift', 'Requirement'],
        rows: [
          ['Airport Staff', 'Lagos', 'Murtala Muhammed International Airport', 'Sun, Mon, Tue, Thu, Fri', '₦15,600 – ₦54,000', 'None'],
          ['Aviation', 'Lagos', 'Murtala Muhammed International Airport', 'Sun, Mon, Wed, Thu, Sat', '₦27,600 – ₦95,000', 'Fitness 3'],
          ['Banking', 'Lagos', 'Marina Towers', 'Mon–Fri', '₦19,300 – ₦72,000', 'None'],
          ['Broadcasting', 'Lagos', 'Naija Radio House', 'Mon–Sat', '₦25,700 – ₦84,000', 'Comedy 3'],
          ['Chef', 'Lagos', 'Amala Shitta', 'Mon–Sat', '₦13,300 – ₦70,500', 'None'],
          ['Civil Service', 'Lagos', 'Marina Towers', 'Mon–Fri', '₦23,900 – ₦76,000', 'Hustle 3'],
          ['Content Creator', 'Lagos', 'Lekki Conservation Centre', 'Sun, Mon, Wed, Fri, Sat', '₦11,900 – ₦90,000', 'None'],
          ['DJ', 'Lagos', 'Quilox', 'Sun, Thu, Fri, Sat', '₦14,900 – ₦93,000', 'None'],
          ['Event Planning', 'Lagos', 'Freedom Park', 'Wed–Sat', '₦13,300 – ₦75,000', 'None'],
          ['Fitness Coach', 'Lagos', 'i-Fitness', 'Mon–Sat', '₦13,300 – ₦69,000', 'None'],
          ['Football', 'Lagos', 'Oga Sunday Viewing Centre', 'Sun, Tue, Wed, Sat', '₦11,900 – ₦72,000', 'None'],
          ['Hairstyling', 'Lagos', "Mama Bisi's Salon", 'Mon–Sat', '₦13,300 – ₦67,500', 'None'],
          ['Law', 'Lagos', 'Lagos High Court', 'Mon–Fri', '₦16,400 – ₦75,000', 'None'],
          ['Medicine', 'Lagos', 'General Hospital', 'Mon, Tue, Wed, Fri, Sat', '₦28,500 – ₦90,000', 'Fitness 3'],
          ['Music', 'Lagos', 'New Afrika Shrine', 'Sun, Wed, Thu, Fri, Sat', '₦13,300 – ₦99,000', 'None'],
          ['Nursing', 'Lagos', 'General Hospital', 'Mon, Tue, Thu, Fri, Sat', '₦16,400 – ₦75,000', 'None'],
          ['Police', 'Lagos', 'Eko Police Division', 'Mon–Sat', '₦16,100 – ₦70,000', 'None'],
          ['Product Management', 'Lagos', 'CcHub', 'Mon–Fri', '₦28,500 – ₦92,000', 'Coding 3'],
          ['Real Estate', 'Lagos', 'Ikoyi Golf Club', 'Mon–Sat', '₦25,700 – ₦88,000', 'Charisma 3'],
          ['Retail', 'Lagos', 'The Palms', 'Mon–Sat', '₦13,300 – ₦60,000', 'None'],
          ['Ride-hailing', 'Lagos', 'Jibowu Motor Park', 'Mon–Sat', '₦18,900 – ₦63,000', 'None'],
          ['Teaching', 'Lagos', 'The Library', 'Mon–Fri', '₦14,500 – ₦63,000', 'None'],
          ['Tech', 'Lagos', 'CcHub', 'Mon–Fri', '₦17,800 – ₦76,500', 'None'],
          ['Trading', 'Lagos', 'Balogun Market', 'Mon–Sat', '₦14,900 – ₦63,000', 'None'],
          ['Civil Service', 'Abuja', 'Federal Secretariat', 'Mon–Fri', '₦23,900 – ₦82,000', 'Charisma 2 or Coding 2'],
          ['Keke Riding', 'Abuja', 'Gwagwalada Market & Motor Park', 'Mon–Sat', '₦13,300 – ₦69,000', 'None'],
          ['Law', 'Abuja', 'Supreme Court of Nigeria', 'Mon–Fri', '₦16,400 – ₦75,000', 'None'],
          ['Lounge Waiting', 'Abuja', 'Kryxtal Lounge', 'Sun, Tue, Wed, Sat', '₦11,900 – ₦72,000', 'None'],
          ['Mai Shayi', 'Abuja', 'Federal Secretariat', 'Mon–Sat', '₦13,300 – ₦70,500', 'None'],
          ['Wuse Market Trading', 'Abuja', 'Wuse Market', 'Mon–Sat', '₦14,900 – ₦63,000', 'None'],
          ['Bole & Fish', 'Port Harcourt', "Mama Ibiba's Bole Spot", 'Mon–Sat', '₦13,300 – ₦70,500', 'None'],
          ['Creek Road Trading', 'Port Harcourt', 'Creek Road Market', 'Mon–Sat', '₦14,900 – ₦63,000', 'None'],
          ['Ferry Work', 'Port Harcourt', 'Bonny Jetty', 'Mon–Sat', '₦13,300 – ₦69,000', 'None'],
          ['Oil & Gas', 'Port Harcourt', 'Trans-Amadi Oil Base', 'Mon–Fri', '₦28,500 – ₦96,000', 'Fitness 3 or Coding 3'],
          ['Security', 'Port Harcourt', 'Port Harcourt Mall', 'Mon–Sat', '₦13,300 – ₦60,000', 'None'],
        ],
        caption: 'Source: official wiki, Every career (build 1798199166, checked 25 December 2026).',
      },
      { type: 'h2', text: 'Skills you need before applying' },
      {
        type: 'p',
        text: 'There are 15 entry careers; some mid-level careers need a skill. In the current list the hiring checks are: Medicine (Fitness 3), Aviation (Fitness 3), Oil & Gas (Fitness 3 or Coding 3), Product Management (Coding 3), Broadcasting (Comedy 3), Real Estate (Charisma 3), Lagos Civil Service (Hustle 3) and Abuja Civil Service (Charisma 2 or Coding 2).',
      },
      { type: 'h2', text: 'Working in another city' },
      {
        type: 'p',
        text: 'Abuja, Port Harcourt and airport jobs can only be worked in that city. Law, Banking and airline careers can follow you if you move to Abuja or Port Harcourt, with your rank and grade unchanged. Law jobs are at the FCT High Court in Abuja and the Igbosere High Court in Lagos.',
      },
      { type: 'h2', text: 'Switching or quitting a job' },
      {
        type: 'list',
        items: [
          'To change jobs, tap “Switch to this job” → Switch. The game shows you which rank carries over before you confirm.',
          'Same skill: you keep your rank. Related skill: you drop one rank. Different skill: you start at the bottom.',
          'There is no cooldown, but you cannot work a second shift on the same day.',
          'To quit, tap Quit job → Yes, quit.',
        ],
      },
      {
        type: 'note',
        title: 'About starting pay figures',
        text: 'The official wiki shows two sets of figures: the careers list (used above) and lower example starting pay in its jobs guide (for example Tech ₦9,900 and Music ₦7,400). The careers list matches what Phone → Jobs shows, so we use it throughout. Treat the lower figures as Intern-grade pay.',
      },
      {
        type: 'tip',
        title: 'Our pick for a first career',
        text: 'If you have no skill: Ride-hailing (₦18,900 entry, Mon–Sat) or Tech (₦17,800 entry, weekdays only). If you have Fitness 3: Oil & Gas in Port Harcourt (₦28,500 entry) or Medicine in Lagos.',
      },
    ],
    faqs: [
      {
        question: 'How many careers are in Lagos Life?',
        answer: '35: 24 in Lagos, 6 in Abuja and 5 in Port Harcourt, as listed in the official wiki for build 1798199166.',
      },
      {
        question: 'Can I be fired in Lagos Life?',
        answer: 'No. There is no penalty for being late or missing shifts, and you cannot be fired.',
      },
      {
        question: 'How long is a shift and when can I work?',
        answer:
          'A shift lasts 60 real minutes, with one shift per work day. On a work day you can go to work between 6 AM and 10 PM.',
      },
      {
        question: 'Do airport jobs follow me to another city?',
        answer:
          'No. Abuja, Port Harcourt and airport jobs can only be worked in that city. Law, Banking and airline careers can follow you.',
      },
    ],
    related: ['job-promotions-and-ranks', 'how-to-improve-your-career', 'school-and-skills', 'how-to-make-money'],
    sources: ['wiki-jobs', 'wiki-careers', 'wiki-school', 'wiki-map', 'wiki-transport'],
  },
  {
    slug: 'job-promotions-and-ranks',
    title: 'How Promotions, Grades and Ranks Work',
    seoTitle: 'Lagos Life Promotions Guide: Grades, Ranks & Board Interviews',
    description:
      'How to get promoted in Lagos Life: the grade system, 100% performance shifts, skill and Rep requirements, board interviews and how to keep your rank when switching jobs.',
    category: 'jobs',
    image: '/images/thumb-jobs.webp',
    imageAlt: 'Illustration of a Lagos office district at blue hour with glass towers and danfo buses.',
    publishedAt: '2026-12-06',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life promotion', 'Lagos Life ranks', 'Lagos Life grades', 'Lagos Life board interview', 'Lagos Life career'],
    lede:
      'Promotions in Lagos Life are a checklist, not a lottery. Every grade and rank has a known requirement, and every shift you finish at 100% performance moves you closer. Here is the full promotion system.',
    blocks: [
      { type: 'h2', text: 'Grades and ranks, explained' },
      {
        type: 'p',
        text: 'Each career is a ladder of ranks, and every rank has four grades: I, II, III and IV. Each grade step is worth 5% more pay. When you reach the top of a rank you move up — and the next rank usually wants a skill, a Rep level and time in grade.',
      },
      {
        type: 'table',
        headers: ['Requirement', 'Typical value'],
        rows: [
          ['Grade increase', '5% pay per grade, I to IV'],
          ['Grade promotion trigger', 'A shift that ends at 100% performance plus enough shifts worked at that grade'],
          ['New rank — skill', 'Usually level 1, 3, 5 or 7'],
          ['New rank — Rep', 'Rep levels are checked (earned from Today’s Hustle and more)'],
          ['New rank — time', '14 or 21 days for higher ranks'],
          ['Top post', 'A board interview; if you fail you can try again in 3 days'],
        ],
      },
      { type: 'h2', text: 'How to hit 100% performance every shift' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Clock in within 90 minutes of your start time for Early bird (+3 performance).',
          'Choose a work style that suits your needs. Work Like Jaguda drains Energy and Fun, so avoid it when either is low.',
          'Complete every pop-up task within 2 minutes — win 4 tasks for Employee of the shift and a 15% pay bonus.',
          'Keep your mood above 40% before the shift so small setbacks do not snowball.',
          'Hustler adds 20% work performance; a degree adds up to 25% pay; a short course adds 15% performance in its career.',
        ],
      },
      { type: 'h2', text: 'The top of a career ladder' },
      {
        type: 'p',
        text: 'Reaching the top of a job ladder earns a Certificate of excellence on your CV. The official wiki estimates about 7–8 weeks to go from Intern to the top. The final step is a board interview; failing does not end your career — you can try again in 3 days.',
      },
      {
        type: 'tip',
        title: 'A degree shortens the climb',
        text: 'A First Class (CGPA 4.5+) or 2:1 (3.5+) graduate starts a new job one rank higher. That skips the whole first rank and its waiting time.',
      },
      { type: 'h2', text: 'Switching jobs without losing progress' },
      {
        type: 'table',
        headers: ['New job uses…', 'What happens to your rank'],
        rows: [
          ['The same skill', 'You keep your rank'],
          ['A related skill', 'You drop one rank'],
          ['A different skill', 'You start at the bottom'],
        ],
      },
      {
        type: 'p',
        text: 'There is no cooldown on switching, but you cannot work a second shift on the same day. Before you confirm, the game shows you which rank carries over — read it.',
      },
      { type: 'h2', text: 'Lagos versus Abuja: city careers' },
      {
        type: 'list',
        items: [
          'Law can be worked at the Lagos High Court or the FCT High Court in Abuja, keeping your rank and grade.',
          'Banking can follow you to Abuja or Port Harcourt.',
          'Abuja and Port Harcourt have their own careers — Keke Riding, Mai Shayi and Wuse Market Trading in Abuja; Bole & Fish, Ferry Work, Oil & Gas, Creek Road Trading and Security in Port Harcourt — and they pay on their own scales.',
          'Civil Service exists in both cities but the hiring check differs: Hustle 3 in Lagos; Charisma 2 or Coding 2 in Abuja.',
        ],
      },
      { type: 'h2', text: 'Reputation and Rep' },
      {
        type: 'p',
        text: 'Higher ranks require Rep levels. Rep comes from playing the city: completing Today’s Hustle missions (the all-three bonus alone pays 80 Rep) and the 7-day check-in are the most consistent sources we verified in the handbook.',
      },
      {
        type: 'warning',
        title: 'Don’t quit a career by accident',
        text: 'Quitting in Phone → Jobs asks for confirmation (“Quit job → Yes, quit”). There is no second confirmation after that, and a different-skill switch sends you back to the bottom of the new ladder.',
      },
    ],
    faqs: [
      {
        question: 'How long does it take to reach the top of a career?',
        answer:
          'The official wiki estimates about 7–8 weeks from Intern to the top, including the board interview at the final post.',
      },
      {
        question: 'What happens if I fail the board interview?',
        answer: 'You can try again in 3 days.',
      },
      {
        question: 'Do I lose my rank if I change jobs?',
        answer:
          'It depends on the skill. The same skill keeps your rank, a related skill drops one rank, and a different skill starts you at the bottom.',
      },
      {
        question: 'How much is a grade worth?',
        answer: 'Each grade step from I to IV adds 5% to your pay.',
      },
    ],
    related: ['jobs-and-careers-explained', 'how-to-improve-your-career', 'school-and-skills', 'tips-and-tricks'],
    sources: ['wiki-jobs', 'wiki-careers', 'wiki-school', 'wiki-whatsnew'],
  },
  {
    slug: 'school-and-skills',
    title: 'School, Universities and Skills: The Pay Multiplier',
    seoTitle: 'Lagos Life School & Skills Guide: Degrees, Masters, PhD & Courses',
    description:
      'How university degrees, Master’s and PhD study, UNILAG short courses and the nine skills work in Lagos Life — with fees, pay bonuses and the fastest study routine.',
    category: 'jobs',
    image: '/images/thumb-jobs.webp',
    imageAlt: 'Illustration of a Lagos office district at blue hour with glass towers and danfo buses.',
    publishedAt: '2026-12-11',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life school', 'Lagos Life university', 'Lagos Life degree', 'Lagos Life skills', 'Lagos Life UNILAG'],
    lede:
      'Education is the quiet multiplier in Lagos Life. A degree can add 25% to your shift pay and start you a rank higher, a short course adds 15% performance, and every skill runs to level 10. Here is how to study efficiently.',
    blocks: [
      { type: 'h2', text: 'The nine skills' },
      {
        type: 'p',
        text: 'Skills run from level 0 to level 10: Cooking, Charisma, Fitness, Coding, Music, Hustle, Dance, Comedy and Photography. They grow when you use them — at home, at venues, at work — and four of them are hiring requirements: Fitness 3 (Aviation, Medicine, Oil & Gas), Coding 3 (Product Management, Oil & Gas), Comedy 3 (Broadcasting), Charisma 3 (Real Estate) and Hustle 3 (Lagos Civil Service).',
      },
      {
        type: 'list',
        items: [
          'When your mood is above 40, skills grow 15% faster.',
          'After 7 days without using a skill it fades by about one level every 20 days.',
          'A skill never drops more than 2 levels below your best, or below half your best.',
          'Traits speed up their skill: Tech Bro or Sis (Coding ×1.6), Gym Rat (Fitness ×1.6), Musical (Music ×1.6), Foodie (Cooking ×1.6).',
          'LAPO Babies grow every skill 25% faster.',
        ],
      },
      { type: 'h2', text: 'University degrees' },
      {
        type: 'steps',
        items: [
          { title: 'Go to a university', body: 'UNILAG in Lagos, Nile University or Baze University in Abuja. At the university’s Senate Building, tap Apply & Matriculate.' },
          { title: 'Choose a department', body: 'Your department decides which careers your degree is related to.' },
          { title: 'Attend classes', body: 'Lectures, tutorials, library sessions, night reading and past questions all build your semester.' },
          { title: 'Sit your exams', body: 'An F in an exam means you repeat the semester.' },
        ],
      },
      {
        type: 'table',
        headers: ['University', 'Acceptance fee', 'Per session'],
        rows: [
          ['University of Lagos (UNILAG)', '₦15,000', '₦20,000'],
          ['Nile University of Nigeria', '₦100,000', '₦600,000'],
          ['Baze University', '₦150,000', '₦750,000'],
        ],
        caption: 'Verified against the official wiki: School, universities and short courses.',
      },
      { type: 'h2', text: 'What a degree does for your pay' },
      {
        type: 'table',
        headers: ['Degree class', 'CGPA', 'Pay bonus'],
        rows: [
          ['First Class', '4.5+', '+20%'],
          ['2:1 (Upper Second)', '3.5+', '+12%'],
          ['2:2 (Lower Second)', '2.4+', '+6%'],
          ['Third', 'Below 2.4', '+3%'],
        ],
      },
      {
        type: 'list',
        items: [
          'A degree in a field related to your career adds another 5%.',
          'First and 2:1 graduates start new jobs one rank higher.',
          'A Master’s adds 5% to every shift and can make more careers count as related.',
          'A PhD adds another 5% to every shift and adds “Dr.” before your @name if you have no role title.',
        ],
      },
      { type: 'h2', text: 'Master’s and PhD' },
      {
        type: 'list',
        items: [
          'A Master’s costs ₦150,000. Attend 6 research sessions, then defend it after 6 days.',
          'A PhD costs ₦400,000. Attend 12 research sessions, then defend it after 12 days.',
          'You can start postgraduate study at any university taking students. If you start at a different university, your studies move there — do your research and defence at that university.',
          'ASUU strikes can pause classes for 12–24 hours, once per level. A strike ends within a day.',
        ],
      },
      { type: 'h2', text: 'Short courses: the fastest pay boost' },
      {
        type: 'list',
        items: [
          'There are 13 short courses. Open Phone → Courses.',
          'Each course has 5 lessons and costs ₦1,000–₦4,000 per class.',
          'You can take up to 2 lessons a day. Attend a 45-minute lesson, then take its quiz.',
          'Each quiz needs 5 correct answers out of 7.',
          'You earn +1 blessings for each lesson and +3 blessings for the certificate.',
          'The certificate adds 15% performance in its career.',
        ],
      },
      {
        type: 'tip',
        title: 'Short courses first',
        text: 'A short course is cheaper and faster than a degree, and 15% performance is a big jump early on. Start a course while you save for UNILAG.',
      },
      { type: 'h2', text: 'A study routine that fits the game' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Pick one career you would be happy with and check its skill requirement.',
          'Train that skill daily until it hits the required level — mood above 40 for 15% faster growth.',
          'Take a short course for that career to grab the 15% performance boost.',
          'Enrol at UNILAG when you can afford the ₦15,000 acceptance fee, and treat classes like a weekday appointment.',
          'After your first degree, add a Master’s (₦150,000, +5% every shift).',
        ],
      },
      {
        type: 'note',
        title: 'Short on cash?',
        text: 'You can start postgraduate study at any university taking students. If money is tight, the cheapest first step is a short course (₦1,000–₦4,000 a class) rather than a UNILAG degree.',
      },
    ],
    faqs: [
      {
        question: 'How much does UNILAG cost?',
        answer: 'UNILAG charges ₦15,000 to accept you, then ₦20,000 per session. Nile charges ₦100k then ₦600k per session, and Baze ₦150k then ₦750k per session.',
      },
      {
        question: 'What is a First Class worth?',
        answer: 'A First Class (CGPA 4.5+) adds 20% to your pay, plus 5% if the degree is related to your career, and starts you one rank higher in a new job.',
      },
      {
        question: 'How many short courses are there?',
        answer:
          '13. Each has 5 lessons costing ₦1,000–₦4,000 per class, up to 2 lessons a day, and the certificate adds 15% performance in its career.',
      },
      {
        question: 'Can I do a Master’s or PhD in Lagos Life?',
        answer:
          'Yes. A Master’s costs ₦150,000 (6 research sessions, defend after 6 days) and a PhD costs ₦400,000 (12 research sessions, defend after 12 days). Each adds 5% to every shift.',
      },
    ],
    related: ['jobs-and-careers-explained', 'personality-traits', 'how-to-improve-your-career', 'daily-needs'],
    sources: ['wiki-school', 'wiki-needs', 'wiki-careers', 'wiki-sim'],
  },
]
