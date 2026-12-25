import type { Article } from '../types'

const AUTHOR = 'Lagos Life Guide editorial team'
const UPDATED = '2026-12-25'
const VERIFIED = '2026-12-25'

export const worldArticles: Article[] = [
  {
    slug: 'lagos-life-locations',
    title: 'Lagos Life Locations – Complete Directory',
    seoTitle: 'Lagos Life Locations: Complete City Directory Guide',
    description:
      'How locations work in Lagos Life and how to use the directory: 188 places across Lagos, Abuja and Port Harcourt, their categories, hours, workplaces and map tricks.',
    category: 'locations',
    image: '/images/thumb-locations.webp',
    imageAlt: 'Illustration of a stylized map of Lagos with pins and glowing route lines.',
    publishedAt: '2026-11-17',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life locations', 'Lagos Life places', 'Lagos Life map', 'Lagos Life city guide'],
    featured: true,
    lede:
      'The official wiki lists 188 places across Lagos, Abuja and Port Harcourt, each with its own area, opening hours and things to do. This guide explains how to read a place card, then shows you how to use our searchable directory.',
    blocks: [
      { type: 'h2', text: 'Places at a glance' },
      {
        type: 'p',
        text: 'Every place in the game belongs to one of nine categories: Food, Nightlife, Work, Leisure, Shopping, Learning, Faith, Health & civic, and Transport. Each place opens at its own hours and has a count of “things to do” on its card.',
      },
      {
        type: 'table',
        headers: ['City', 'Places listed', 'Notable examples'],
        rows: [
          ['Lagos', 'The largest list in Places A–Z', 'Balogun Market, Amala Shitta, Quilox, Freedom Park, UNILAG, Teslim Balogun Stadium'],
          ['Abuja', 'Dozens of places across Wuse, Maitama, Garki and beyond', 'Federal Secretariat, Wuse Market, Supreme Court of Nigeria, Nnamdi Azikiwe International Airport'],
          ['Port Harcourt', 'Dozens of places across Old GRA, Trans-Amadi, Diobu and Rumuokoro', 'Bonny Jetty, Trans-Amadi Oil Base, Port Harcourt Mall, Mama Ibiba’s Bole Spot'],
        ],
      },
      { type: 'h2', text: 'How a place card works' },
      {
        type: 'steps',
        items: [
          { title: 'Open the map', body: 'The map is a 3D view of the city from above. Tap City ▾ to switch cities — you can look at another city’s map without travelling.' },
          { title: 'Tap a place', body: 'Its card shows what you can do there, who is there and how to get there. Some cards have extras, like stadium match lists or golf club membership.' },
          { title: 'Choose a ride', body: 'Pick how to travel, then tap Go · ₦…. If you work there and can start your shift, the button says Go to work instead.' },
          { title: 'Use the smart action', body: 'Venue cards suggest a smart action for your lowest need, such as Eat · ₦1,500 · 6s.' },
        ],
      },
      { type: 'h2', text: 'Finding places on the map' },
      {
        type: 'list',
        items: [
          'Tap Names to show or hide place name tags — useful when you are trying to find a specific spot.',
          'Tap More for Billboards, Neighbours (real players’ houses, online players first), Sea Plots on the Lagos Lagoon, Government at the Lagos State House and “Walk Yaba”.',
          'Tap ZUKO! to open the Find ZUKO! treasure hunt.',
          'Other players’ house name tags appear when you zoom in on an estate; a house you tap always shows its name.',
          'Check the traffic line under City ▾ before you take a danfo: Free road, Moving, Go-slow or Serious go-slow.',
          'On a phone, pinch to zoom and drag to move. Holding your phone upright lets you zoom out twice as far as on a computer.',
        ],
      },
      { type: 'h2', text: 'Which places have careers?' },
      {
        type: 'p',
        text: 'Twenty-one workplaces in our directory are tied to one or more of the 35 careers. For example, Quilox is the DJ workplace, CcHub hosts Tech and Product Management, General Hospital hosts Medicine and Nursing, and Amala Shitta hosts Chef.',
      },
      {
        type: 'list',
        items: [
          'Workplaces for the highest-paying entry careers: Trans-Amadi Oil Base (Oil & Gas in Port Harcourt), General Hospital and CcHub.',
          'Weekday-only workplaces: Marina Towers (Banking, Civil Service), CcHub, Lagos High Court, Federal Secretariat, Supreme Court of Nigeria and Trans-Amadi Oil Base.',
          'Places open all day: General Hospital, Eko Police Division, Ikoyi Golf Club, Teslim Balogun Stadium, University of Lagos, Murtala Muhammed International Airport, Lagos High Court, Eko Casino, Polling Unit 001, Jibowu Motor Park and more.',
        ],
      },
      { type: 'h2', text: 'Use the directory' },
      {
        type: 'p',
        text: 'Our location directory filters by city, category and a search box, so you can quickly find “Nightlife in Lagos” or every place that employs a career you want. Each place has its own page with activities, services, related jobs, requirements and tips.',
      },
      {
        type: 'note',
        title: 'How we keep the directory honest',
        text: 'Place names, areas, hours, categories and things-to-do counts come from the official wiki’s Places A–Z (build 1798199166, checked 25 December 2026). The brief listed some locations as research candidates; every one of them is confirmed in the official list. Activity descriptions are general because exact venue actions change between builds — the place card in-game is always the final word.',
      },
    ],
    faqs: [
      {
        question: 'How many places are in Lagos Life?',
        answer: 'The official wiki lists 188 places across Lagos, Abuja and Port Harcourt in its Places A–Z directory.',
      },
      {
        question: 'Can I visit another city’s map without travelling?',
        answer: 'Yes. Tap City ▾, then tap a city’s name to view its map without travelling. You need to travel to work or use actions there.',
      },
      {
        question: 'How do I find a specific place?',
        answer: 'Open the map, tap Names to show place name tags, zoom in, or use our location directory and search by name, city or category.',
      },
    ],
    related: ['getting-around-lagos', 'jobs-and-careers-explained', 'gameplay-features', 'tips-and-tricks'],
    sources: ['wiki-places', 'wiki-map', 'wiki-social'],
  },
  {
    slug: 'getting-around-lagos',
    title: 'How to Get Around Lagos: Map, Rides and Travel',
    seoTitle: 'Lagos Life Transport Guide: Danfo, Keke, Okada & Flights',
    description:
      'Lagos Life transport explained: every ride and its fare, how traffic and governor policies change the cost, and how to fly, bus or drive between Lagos, Abuja and Port Harcourt.',
    category: 'locations',
    image: '/images/scene-lagos.webp',
    imageAlt: 'Illustration of a busy Lagos street at golden hour with yellow danfos and keke tricycles.',
    publishedAt: '2026-12-07',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life transport', 'Lagos Life danfo', 'Lagos Life map', 'Lagos Life travel', 'Lagos Life flights'],
    lede:
      'Getting around Lagos Life is a real cost and a real time sink if you pick the wrong ride. This guide lists every fare, explains traffic and travel fatigue, and covers flights, night buses and driving between cities.',
    blocks: [
      { type: 'h2', text: 'Rides inside a city' },
      {
        type: 'table',
        headers: ['Ride', 'Starts at', 'Per km', 'Minutes per km', 'Notes'],
        rows: [
          ['Trek', 'Free', 'Free', '12', 'Slow; long walks tire you out. You can walk even below zero'],
          ['Keke', '₦100', '₦5', '3.4', 'Three passengers on the back bench. Slowed by traffic'],
          ['Danfo', '₦100', '₦5', '3', '“Enter with your change!”. Slowed by traffic'],
          ['Okada', '₦150', '₦8', '2', 'Fastest through traffic'],
          ['Cab', '₦300', '₦15', '2.3', 'AC and comfort; capped at 1.5× normal fare'],
          ['Your car', '—', '₦6', '2.1', 'Fuel only. The cheapest paid ride if you own a car'],
        ],
        caption: 'Starting fares and speeds from the official wiki. Traffic, governor policies and Big Man prices change what a trip really costs.',
      },
      { type: 'h2', text: 'How to take a trip' },
      {
        type: 'steps',
        items: [
          { title: 'Open the map', body: 'Tap M on a computer, or the map button in-game.' },
          { title: 'Check the traffic', body: 'Tap City ▾ and read today’s traffic line: Free road, Moving, Go-slow or Serious go-slow.' },
          { title: 'Tap your destination', body: 'Read the place card, choose a ride and tap Go · ₦….' },
          { title: 'Watch your energy', body: 'Long walks and commutes cost Energy. Trekking across the city is free but tiring.' },
        ],
      },
      {
        type: 'tip',
        title: 'Half-price travel weeks',
        text: 'When the Governor sets the Transport subsidy policy, danfo and keke rides cost half price. That is the best time for long city trips.',
      },
      { type: 'h2', text: 'Travelling between cities' },
      {
        type: 'p',
        text: 'You can travel between Lagos, Abuja and Port Harcourt by airline, private jet, chopper, coach, night bus or your own car. Book from anywhere in town; a cab ride to the airport or park is added to the trip.',
      },
      {
        type: 'table',
        headers: ['Route', 'Economy fare', 'Flight time'],
        rows: [
          ['Lagos ↔ Port Harcourt', '₦120,000', 'About 1 hour'],
          ['Lagos ↔ Abuja', '₦150,000', 'About 1 hour'],
          ['Port Harcourt ↔ Abuja', '₦140,000', 'About 1 hour'],
        ],
      },
      {
        type: 'list',
        items: [
          'Cabins: Economy is the base fare, Premium Economy ×1.8, Business ×4, First Class ×9. Rush hour and busy days cost more.',
          'Night bus: ₦25,000 and about 3 hours on the road, but you arrive tired (−18 Energy, −16 Hygiene).',
          'Drive: your own car on the expressway takes about 2.5 hours; you pay fuel and arrive tired (−24 Energy, −16 Hygiene).',
          'A private jet has no queue and no ticket, just fuel; a chopper takes you straight to the door of any city.',
          'You can buy travel insurance when you book a trip between cities to protect your bags and road trips.',
        ],
      },
      { type: 'h2', text: 'Cars, showrooms and luxury' },
      {
        type: 'list',
        items: [
          'Buy cars at showrooms such as Polanco Motors on Victoria Island, or the city’s showrooms in Abuja.',
          'Jets, the superyacht and the private helicopter are luxury pieces in Buy mode → Luxury. The superyacht is the only boat for sale.',
          'Sea Plots are advertising plots on the Lagos Lagoon, not vehicles.',
        ],
      },
      { type: 'h2', text: 'Travel abroad' },
      {
        type: 'p',
        text: 'Vatar adds international travel to Ghana cities such as Accra, Kumasi and Tema: book a flight abroad, walk a 3D airport, get a Yellow Card at Port Health, go through passport checks and exchange Naira to Ghana cedis at the airport or in the bank app. Hotel, shortlet and guesthouse stays can be booked for the trip.',
      },
      {
        type: 'note',
        title: 'Where our numbers come from',
        text: 'Fares and speeds above are the official wiki’s listed starting values (Ways to travel, checked 25 December 2026). Prices change with traffic, policy and your wealth tier.',
      },
      {
        type: 'warning',
        title: 'Travel can leave you exhausted',
        text: 'A night bus or a long drive lands you at −18 to −24 Energy and −16 Hygiene. Sleep and shower on arrival before a shift, or you risk passing out.',
      },
    ],
    faqs: [
      {
        question: 'Is walking in Lagos Life free?',
        answer: 'Yes. Trek is free, but it is slow and long walks tire you out. You can walk even if your wallet is below zero.',
      },
      {
        question: 'How much is a flight between Lagos and Abuja?',
        answer: 'Economy is ₦150,000 and the flight takes about one hour. Premium Economy costs 1.8× economy, Business 4× and First Class 9×.',
      },
      {
        question: 'How do I get to Port Harcourt?',
        answer:
          'Fly from an airport desk (₦120,000 economy from Lagos, about 1 hour), take a night bus from a motor park for ₦25,000, or drive your own car.',
      },
    ],
    related: ['lagos-life-locations', 'money-system', 'avoid-running-out-of-money', 'tips-and-tricks'],
    sources: ['wiki-transport', 'wiki-map', 'wiki-homes', 'wiki-needs'],
  },
  {
    slug: 'businesses-and-properties',
    title: 'Lagos Life Businesses and Properties',
    seoTitle: 'Lagos Life Businesses & Properties: Complete Guide',
    description:
      'Every way to own and earn in Lagos Life: Invest businesses, companies, trailers, rentals, bus companies, player stores, event centres, land and the Lagos Property Fund.',
    category: 'businesses',
    image: '/images/thumb-businesses.webp',
    imageAlt: 'Illustration of a lively Lagos market street at night with a buka stall and string lights.',
    publishedAt: '2026-11-21',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life businesses', 'Lagos Life properties', 'Lagos Life invest', 'Lagos Life company', 'Lagos Life rentals'],
    featured: true,
    lede:
      'Once shift pay is steady, Lagos Life opens a second income layer: businesses and property. This guide compares every option in the official wiki — what it costs, what it pays, and what can go wrong.',
    blocks: [
      { type: 'h2', text: 'The eight Invest businesses' },
      {
        type: 'p',
        text: 'Invest businesses earn money without you running them, and payments arrive at 6 PM. Find them at Phone → Invest → Businesses. You can own one of each, and selling returns 60% of the purchase price.',
      },
      {
        type: 'table',
        headers: ['Business', 'Price', 'Daily takings', 'Daily costs', 'Payback at the midpoint'],
        rows: [
          ['Recharge & Data Kiosk, Ojuelegba', '₦150k', '₦2.5k – ₦5k', '₦1.8k', 'Roughly 3 months'],
          ['Zobo & Chapman Stand, Yaba', '₦300k', '₦5k – ₦9k', '₦3.2k', 'Roughly 3 months'],
          ['POS Stand, Yaba', '₦500k', '₦5k – ₦11.5k', '₦2k', 'Roughly 2.5 months'],
          ['Buka (Mama Put), Surulere', '₦2.5m', '₦30k – ₦61k', '₦18k', 'Roughly 3 months'],
          ['Barbing Salon, Ikeja', '₦6m', '₦66k – ₦133k', '₦40k', 'Roughly 3 months'],
          ['Car Wash, Lekki', '₦15m', '₦167k – ₦309k', '₦105k', 'Roughly 3.5 months'],
          ['Event Centre, Ikoyi', '₦60m', '₦585k – ₦1.17m', '₦430k', 'Roughly 4 months'],
          ['Quilox Share (5%), VI', '₦250m', '₦1.8m – ₦3.6m', '₦1.15m', 'Roughly 5 months'],
        ],
        caption:
          'Prices, takings and costs from the official wiki. Payback is our simple estimate: price ÷ (midpoint takings − daily costs), before bad days.',
      },
      {
        type: 'p',
        text: 'About 1 day in 10 is a bad day, costing roughly one day’s profit. That is why the kiosk feels safer than the Quilox Share: the same kind of risk is measured in thousands on one and millions on the other.',
      },
      { type: 'h2', text: 'Companies you run yourself' },
      {
        type: 'list',
        items: [
          'Up to 3 companies, each with up to 4 branches.',
          'Registration costs ₦50,000; setup runs from ₦150,000 for a Food spot to ₦10,000,000 for a Tech startup.',
          'You choose an industry, district and name (3–24 characters), set staff and pay a week’s wages up front, and choose Cheap, Fair or Premium prices (Premium needs 3 stars).',
          'Takings go into your business till — tap Cash out to move them to your wallet.',
          'Tax is 5% of the week’s takings, charged on Saturday. Your units can earn up to ₦20m an evening in total.',
          'Fall behind on rent and you have 3 evenings to pay before the unit shuts. Selling a company returns 60% of what you put in.',
        ],
      },
      { type: 'h2', text: 'Trailers, buses, rentals and stores' },
      {
        type: 'table',
        headers: ['Option', 'Cost', 'Income', 'Limits'],
        rows: [
          ['Haulage trailer', '₦18m each', '₦117k – ₦209k an evening after a ₦30k driver cost', 'Up to 3; 8% breakdown chance costing ₦95k; sells for 60%'],
          ['Bus company', 'HiAce ₦18m, Luxury coach ₦110m, Night sleeper ₦220m + ₦2m registration', 'Capped at ₦5m a night per company', 'Up to 12 buses; resale starts at 60% and drops 0.5% a week to 30%'],
          ['Rental properties', '12 weeks of market rent × area factor 0.9–1.15', 'Rent set at 0.7×–1.5× market rent, paid at 6 PM', 'Up to 5; sells for 80%'],
          ['Player store', 'Stock bought up front', 'Sales to other players', 'Up to 6 products; prices 0.8×–2.5× reference'],
        ],
      },
      { type: 'h2', text: 'Property: land, homes and funds' },
      {
        type: 'list',
        items: [
          'Bare land grows in value each week and compounds. You can own up to 20 bare plots; plots with a house do not count towards the limit.',
          'Selling land carries a 5% agent’s fee. Building on your plot costs 85% of the price of buying the same home finished, paid across five stages.',
          'Buying a finished home costs roughly a year’s rent. Selling a home pays you 80% of what you paid.',
          'The Lagos Property Fund holds cash and pays income once you reach the 20-plot limit.',
        ],
      },
      { type: 'h2', text: 'How to choose your first investment' },
      {
        type: 'steps',
        items: [
          { title: 'Cover rent and a buffer first', body: 'Keep one week of rent and food in your wallet or savings before buying any asset.' },
          { title: 'Pick an Invest business you can afford twice', body: 'If a bad day would wipe out your rent, it is too early for that business.' },
          { title: 'Consider land for the long game', body: 'Ibeju-Lekki full plots at ₦4m grow 5% a week — the fastest listed — but you need patience and a 5% fee to sell.' },
          { title: 'Add a company for control', body: 'A Food spot company starts at ₦150,000 plus ₦50,000 registration; it is the cheapest way to learn pricing and staff.' },
        ],
      },
      {
        type: 'warning',
        title: 'No guaranteed profits',
        text: 'Every business can have a bad day or a bad week. Profits depend on takings, costs, rent, wages and tax, and selling an asset usually returns less than you paid. Never treat any of these figures as a guaranteed return.',
      },
      {
        type: 'note',
        title: 'Verified sources',
        text: 'All numbers in this guide come from the official wiki’s Businesses and investments, Land and plots, and Lagos Property Fund pages, checked 25 December 2026 against handbook version 77.',
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest business in Lagos Life?',
        answer: 'The Recharge & Data Kiosk at ₦150,000 is the cheapest Invest business. The cheapest company setup is a Food spot at ₦150,000 plus the ₦50,000 registration fee.',
      },
      {
        question: 'When do business payments arrive?',
        answer: 'Payments arrive at 6 PM every day. Trailer income arrives in the evening, and company takings sit in your till until you cash out.',
      },
      {
        question: 'Can I own more than one business?',
        answer:
          'You can own one of each Invest business, up to 3 trailers, up to 3 companies (each with up to 4 branches), up to 5 rentals, up to 12 buses and 20 bare plots.',
      },
    ],
    related: ['property-investment', 'how-to-start-a-business', 'game-economy', 'build-net-worth'],
    sources: ['wiki-business', 'wiki-land', 'wiki-fund', 'wiki-homes'],
  },
  {
    slug: 'property-investment',
    title: 'Lagos Life Property and Investment Guide',
    seoTitle: 'Lagos Life Property & Investment Guide: Land, Rentals, Fund',
    description:
      'The full Lagos Life property guide: land plot prices and weekly growth, omo-onile, building costs, land events, rental income, the Property Fund and buying your own home.',
    category: 'businesses',
    image: '/images/thumb-businesses.webp',
    imageAlt: 'Illustration of a lively Lagos market street at night with a buka stall and string lights.',
    publishedAt: '2026-12-09',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life property', 'Lagos Life land', 'Lagos Life investment', 'Lagos Life rentals', 'Lagos Life Ibeju-Lekki'],
    featured: true,
    lede:
      'Property is the long game in Lagos Life: bare land grows in value every week, rentals pay rent into your till, and the Lagos Property Fund takes over once your land slots are full. Here are all the numbers.',
    blocks: [
      { type: 'h2', text: 'Buying bare land' },
      {
        type: 'p',
        text: 'Go to Phone → Invest → Buy land and tap a plot. Omo-onile may ask you for foundation money equal to 10% of the price. You can own up to 20 bare plots; plots with a house do not count towards that limit.',
      },
      {
        type: 'table',
        headers: ['Plot', 'Area', 'List price', 'Weekly growth', 'Omo-onile chance'],
        rows: [
          ['Quarter plot', 'Imota, Ikorodu', '₦250,000', '2.5%', '40%'],
          ['Half plot', 'Ikorodu', '₦1.5m', '2.5%', '35%'],
          ['Full plot', 'Epe', '₦2.5m', '3.75%', '30%'],
          ['Full plot', 'Ibeju-Lekki', '₦4m', '5%', '20%'],
          ['Full plot, C of O', 'Lekki Phase 2', '₦15m', '3.1%', '5%'],
          ['Waterfront plot', 'Banana Island', '₦150m', '1.9%', '0%'],
        ],
        caption: 'Source: official wiki, Land and plots (build 1798199166, checked 25 December 2026).',
      },
      {
        type: 'list',
        items: [
          'Land growth compounds weekly.',
          'Values in Invest are for the start of the current game hour and update hourly. You receive the land’s value at the time you sell.',
          'Selling land carries a 5% agent’s fee. You can sell at any time.',
          'The C of O is one of the papers you can earn, and the Lekki Phase 2 plot is titled.',
        ],
      },
      { type: 'h2', text: 'Land events that move prices' },
      {
        type: 'table',
        headers: ['Event', 'Effect'],
        rows: [
          ['Lagos Flooding (rainy months only)', 'Ibeju-Lekki and Lekki Phase 2 −6%; Banana Island and Epe −4%'],
          ['Market Rally', 'Banana Island +6%; Lekki Phase 2 +4%; Ibeju-Lekki +3%'],
          ['CBN Rate Hike', 'Banana Island −6%; Lekki Phase 2 −5%; Ibeju-Lekki −4%; Epe −3%'],
          ['Fintech Boom', 'Ibeju-Lekki +3%; Lekki Phase 2 and Epe +2%; starter plots +1%'],
          ['Storm Warning (rains)', 'Lekki Phase 2 and Ibeju-Lekki −2%; Banana Island −1%'],
          ['Naira Slides', 'Banana Island +3%; Lekki Phase 2 +2%'],
        ],
      },
      {
        type: 'tip',
        title: 'Buy in a dip, sell in a rally',
        text: 'During a CBN Rate Hike, Banana Island land sells at 6% less. Waiting for a Market Rally or Naira Slides can change the price you get by several percent.',
      },
      { type: 'h2', text: 'Building a house on your plot' },
      {
        type: 'steps',
        items: [
          { title: 'Tap Build a house here', body: 'Open your plot and tap Build a house here, then choose a design.' },
          { title: 'Pay for five stages', body: 'Building costs 85% of the price of buying the same home finished, paid across five stages.' },
          { title: 'Choose your crew', body: 'Use an NPC crew, or hire a player through Hustle.' },
          { title: 'Sell or live in it', body: 'Land with a house on it sells together with the house. Houses you own can also be extended: each extension adds 2 tiles along the right wall and the front.' },
        ],
      },
      { type: 'h2', text: 'Rental properties' },
      {
        type: 'p',
        text: 'Phone → Houses → Invest is where you buy rentals. Each costs 12 weeks of market rent multiplied by an area factor of 0.9–1.15. You set the rent between 0.7× and 1.5× the market rent, the agent finds tenants, and rent lands in your business till at 6 PM. You can own up to 5 rentals, and selling returns 80% of the price. Player tenants prepay 1–4 weeks.',
      },
      { type: 'h2', text: 'The Lagos Property Fund' },
      {
        type: 'p',
        text: 'Once you hold the maximum 20 bare plots, the Lagos Property Fund lets you stay invested: it holds cash you put in and pays you income. Find the Fund card in Phone → Invest.',
      },
      { type: 'h2', text: 'Buying and selling the home you live in' },
      {
        type: 'table',
        headers: ['Home', 'Weekly rent'],
        rows: [
          ['Mushin', '₦2,400'],
          ['Yaba', '₦6,000'],
          ['Lekki mini-flat', '₦17,000'],
          ['Ikate', '₦45,000'],
          ['Magodo', '₦110,000'],
          ['Ikoyi', '₦250,000'],
          ['Banana Island', '₦1.5m'],
        ],
        caption: 'Rent in Abuja ranges from ₦2,800 to ₦1.4m, and Port Harcourt from ₦2,600 to ₦220,000.',
      },
      {
        type: 'list',
        items: [
          'Rent is due every Saturday at 9 AM; you get no home rent during the first 24 hours of a new life.',
          'Buying a home costs roughly a year’s rent. Check the home’s card for its price.',
          'Moving into a rented home costs three weeks’ rent: two weeks in advance plus a one-week agent fee. Moving into a home you own is free.',
          'You must clear any rent you owe before moving. Owing more than two weeks’ rent can get you evicted, except from the cheapest room in your city.',
          'You can live in one home per city and own up to 20.',
          'Selling a home pays you 80% of what you paid. If you live there, you stay as a tenant after selling.',
          'Nine homes have an upstairs; some homes can be extended and short-let by the night.',
        ],
      },
      {
        type: 'warning',
        title: 'Property is not a guaranteed return',
        text: 'Land prices fall in several events, rentals can sit empty if the rent is too high, and selling land costs a 5% agent fee. Always keep cash separate from property so rent and food are never at risk.',
      },
      {
        type: 'note',
        title: 'Verified against the official handbook',
        text: 'Every figure here comes from the official wiki’s Land and plots, Moving, renting and buying homes, and Lagos Property Fund pages, checked 25 December 2026 (handbook v77).',
      },
    ],
    faqs: [
      {
        question: 'Which land plot grows fastest?',
        answer: 'Ibeju-Lekki full plots grow 5% a week, the fastest listed. Epe grows 3.75% and Lekki Phase 2 grows 3.1%.',
      },
      {
        question: 'What is omo-onile?',
        answer:
          'A chance that the seller asks you for foundation money equal to 10% of the plot price. The chance ranges from 40% on the cheapest Imota plot to 0% on Banana Island.',
      },
      {
        question: 'How much does it cost to build a house?',
        answer:
          'Building costs 85% of the price of buying the same home finished, paid in five stages. You can use an NPC crew or hire a player through Hustle.',
      },
      {
        question: 'How many rental properties can I own?',
        answer: 'Up to 5. Each costs about 12 weeks of market rent times an area factor of 0.9–1.15 and sells back at 80%.',
      },
    ],
    related: ['businesses-and-properties', 'build-net-worth', 'game-economy', 'how-to-start-a-business'],
    sources: ['wiki-land', 'wiki-homes', 'wiki-fund', 'wiki-wallet'],
  },
  {
    slug: 'how-to-start-a-business',
    title: 'How to Start a Business in Lagos Life',
    seoTitle: 'How to Start a Business in Lagos Life: Register a Company',
    description:
      'Step by step: register a company for ₦50,000, pick an industry and district, set staff and prices, cash out your till, and avoid the three mistakes that close businesses.',
    category: 'businesses',
    image: '/images/thumb-businesses.webp',
    imageAlt: 'Illustration of a lively Lagos market street at night with a buka stall and string lights.',
    publishedAt: '2026-12-13',
    updatedAt: UPDATED,
    verifiedAt: VERIFIED,
    author: AUTHOR,
    keywords: ['Lagos Life business', 'Lagos Life company', 'Lagos Life register company', 'Lagos Life player store'],
    lede:
      'A company is the most controllable business in Lagos Life: you choose the industry, the district, the staff and the prices. Here is how to register one properly, run it day to day, and get your money out of the till.',
    blocks: [
      { type: 'h2', text: 'Before you register: check the cost' },
      {
        type: 'table',
        headers: ['Item', 'Cost'],
        rows: [
          ['Registration', '₦50,000'],
          ['Setup — Food spot', 'From ₦150,000'],
          ['Setup — Tech startup', 'Up to ₦10,000,000'],
          ['Staff wages', 'One week paid up front'],
          ['Weekly tax', '5% of the week’s takings, charged Saturday'],
        ],
      },
      {
        type: 'p',
        text: 'Setup costs vary by industry between ₦150,000 for a Food spot and ₦10,000,000 for a Tech startup. You can own up to 3 companies, each with up to 4 branches.',
      },
      { type: 'h2', text: 'Step by step: register your company' },
      {
        type: 'steps',
        items: [
          { title: 'Open Phone → Company → Register', body: 'This is where you create a new company.' },
          { title: 'Choose the industry', body: 'Industry decides your setup cost — from ₦150,000 for a Food spot to ₦10,000,000 for a Tech startup.' },
          { title: 'Choose a district and a name', body: 'Your name must be 3–24 characters.' },
          { title: 'Set your staff and pay a week of wages', body: 'You pay a week’s wages up front. You can also choose a manager.' },
          { title: 'Choose a pricing level', body: 'Cheap, Fair or Premium. Premium needs 3 stars.' },
          { title: 'Pay and open', body: 'Registration costs ₦50,000. Your branch opens in its district.' },
        ],
      },
      { type: 'h2', text: 'How the money flows' },
      {
        type: 'list',
        items: [
          'Daily takings go into your business till.',
          'Tap Cash out to move till money to your wallet. Till money is not in your wallet until you do.',
          'Tax is 5% of the week’s takings and is charged on Saturday.',
          'Your units can earn up to ₦20m an evening in total.',
          'If you fall behind on rent you have 3 evenings to pay before the unit shuts.',
        ],
      },
      {
        type: 'tip',
        title: 'Cash out every session',
        text: 'Till money is not protected the way savings are. Cash out regularly and move your rent money into Naija Reserve Bank savings.',
      },
      { type: 'h2', text: 'Pricing, managers and reputation' },
      {
        type: 'p',
        text: 'Cheap, Fair and Premium are the three price levels. Premium needs 3 stars, so early on you will run Cheap or Fair until your reputation builds. A manager helps run the branch. Staff and prices are yours to adjust at any time.',
      },
      { type: 'h2', text: 'Growing: branches and more companies' },
      {
        type: 'list',
        items: [
          'Add branches to an existing company (up to 4 per company) instead of starting fresh.',
          'You can own up to 3 companies, so diversify one industry per company.',
          'Company earnings take account of fees, rent, wages and tax — a busy branch with too many staff can still lose money.',
          'Selling a company returns 60% of what you put into it.',
        ],
      },
      { type: 'h2', text: 'Player stores and the Hustle side' },
      {
        type: 'list',
        items: [
          'Player stores in Phone → Shops sell products to other players. Each store can hold up to 6 products, priced 0.8×–2.5× the reference price, with stock bought up front.',
          'A buyer can spend up to ₦1m a day at one shop and ₦10m a day across all shops.',
          'Player shops are not shown on the map — buyers find them in Phone → Shops or on a place card.',
          'You can hire another player through Hustle, for example as a decorator, and attach a player crew to building work.',
        ],
      },
      { type: 'h2', text: 'If a company is not for you' },
      {
        type: 'p',
        text: 'Invest businesses (Phone → Invest) are the hands-off alternative: buy one, wait for 6 PM. A company costs more to set up but lets you scale to four branches and choose your prices. Start with whichever matches how much time you want to spend managing it.',
      },
      {
        type: 'warning',
        title: 'Three mistakes that close businesses',
        text: '1) Buying a company before rent and a cash buffer are covered. 2) Leaving money in the till instead of cashing out. 3) Letting rent fall behind — you only have 3 evenings to pay before the unit shuts.',
      },
      {
        type: 'note',
        title: 'What we could not verify',
        text: 'The official wiki does not list every industry’s exact setup cost, rent or star thresholds for Premium pricing. We have only quoted the figures it publishes: ₦50,000 registration, ₦150,000 Food spot, ₦10,000,000 Tech startup, 5% weekly tax, 3 companies and 4 branches each.',
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to register a company?',
        answer: 'Registration is ₦50,000. Setup costs range from ₦150,000 for a Food spot to ₦10,000,000 for a Tech startup, plus a week’s wages up front.',
      },
      {
        question: 'How do I get money out of my company?',
        answer: 'Takings go into your business till. Tap Cash out in Phone → Company to move them to your wallet. Till money does not count as wallet cash until you do.',
      },
      {
        question: 'Can I sell my company?',
        answer: 'Yes. Selling a company returns 60% of what you put into it.',
      },
      {
        question: 'What is the best first company?',
        answer:
          'A Food spot has the lowest setup at ₦150,000, which makes it a cheap way to learn pricing, staff and the till before you commit to a ₦10,000,000 Tech startup.',
      },
    ],
    related: ['businesses-and-properties', 'game-economy', 'build-net-worth', 'property-investment'],
    sources: ['wiki-business', 'wiki-wallet', 'wiki-social', 'wiki-whatsnew'],
  },
]
