import { Place, Collection, NotificationItem, UserProfile } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Alex Rivera',
  handle: '@arivera_explores',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  level: 'Level 4 Local Explorer',
  bio: 'Architecture enthusiast, specialty espresso hunter, and urban trail runner based in San Francisco. Always seeking hidden rooftop gardens & late night bites.',
  location: 'San Francisco, CA',
  reviewsCount: 142,
  followersCount: '2.4k',
  savedPlacesCount: 38,
  photosCount: 89,
  visitedCount: 114
};

export const CITIES_LIST = [
  { id: 'sf', name: 'San Francisco, CA', region: 'Bay Area', coords: { lat: 37.7749, lng: -122.4194 } },
  { id: 'nyc', name: 'New York, NY', region: 'Manhattan & Brooklyn', coords: { lat: 40.7128, lng: -74.0060 } },
  { id: 'sea', name: 'Seattle, WA', region: 'Pacific Northwest', coords: { lat: 47.6062, lng: -122.3321 } },
  { id: 'atx', name: 'Austin, TX', region: 'Central Texas', coords: { lat: 30.2672, lng: -97.7431 } },
  { id: 'la', name: 'Los Angeles, CA', region: 'Southern California', coords: { lat: 34.0522, lng: -118.2437 } },
  { id: 'chi', name: 'Chicago, IL', region: 'Midwest', coords: { lat: 41.8781, lng: -87.6298 } },
];

export const CATEGORIES_CONFIG = [
  {
    id: 'food-drink',
    name: 'Food & Drink',
    iconName: 'Utensils',
    description: 'Artisanal trattorias, hidden ramen bars, and farm-to-table culinary experiences.',
    bgGradient: 'from-amber-500/10 to-orange-500/20',
    accentColor: 'text-amber-600 bg-amber-50 border-amber-200',
    count: 48,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'cafes',
    name: 'Cafes & Coffee',
    iconName: 'Coffee',
    description: 'Single-origin pour-overs, sunny study patios, and cozy neighborhood roasteries.',
    bgGradient: 'from-amber-700/10 to-stone-500/20',
    accentColor: 'text-amber-800 bg-amber-50 border-amber-300',
    count: 32,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'arts-culture',
    name: 'Arts & Culture',
    iconName: 'Palette',
    description: 'Independent art galleries, historic architecture, indie cinema, and sculpture gardens.',
    bgGradient: 'from-purple-500/10 to-indigo-500/20',
    accentColor: 'text-purple-600 bg-purple-50 border-purple-200',
    count: 24,
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'outdoors',
    name: 'Outdoors & Trails',
    iconName: 'Trees',
    description: 'Scenic panoramic lookouts, tranquil urban parks, coastal bluffs, and botanical walks.',
    bgGradient: 'from-emerald-500/10 to-teal-500/20',
    accentColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    count: 19,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'shopping',
    name: 'Local Boutiques',
    iconName: 'ShoppingBag',
    description: 'Vintage record stores, bespoke apparel, indie bookshops, and handmade ceramics.',
    bgGradient: 'from-blue-500/10 to-cyan-500/20',
    accentColor: 'text-blue-600 bg-blue-50 border-blue-200',
    count: 29,
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'health-fitness',
    name: 'Health & Wellness',
    iconName: 'Activity',
    description: 'Specialty yoga lofts, emergency urgent care, dental clinics, and wellness spas.',
    bgGradient: 'from-rose-500/10 to-pink-500/20',
    accentColor: 'text-rose-600 bg-rose-50 border-rose-200',
    count: 16,
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=80'
  }
];

export const PLACES_DATA: Place[] = [
  {
    id: 'place-lumina',
    name: 'Lumina Coffee Roasters',
    tagline: 'Precision pour-overs and sunlit greenhouse courtyard',
    category: 'cafes',
    categoryName: 'Specialty Coffee',
    cuisineOrType: 'Third-Wave Coffee & Bakery',
    description: 'A converted 1920s brick warehouse featuring direct-trade single-origin espresso, seasonal botanical syrups, and a lush glass-roofed greenhouse courtyard perfect for focused morning reading or remote work.',
    rating: 4.8,
    reviewCount: 342,
    priceLevel: '$$',
    distance: '0.4 mi',
    distanceMiles: 0.4,
    address: '428 Valencia St, Mission District',
    neighborhood: 'Mission District',
    city: 'San Francisco, CA',
    phone: '(415) 890-2190',
    website: 'https://luminacoffee.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 7:00 PM',
    allHours: [
      { day: 'Monday - Friday', hours: '7:00 AM – 7:00 PM' },
      { day: 'Saturday', hours: '7:30 AM – 8:00 PM' },
      { day: 'Sunday', hours: '8:00 AM – 6:00 PM' }
    ],
    coordinates: {
      lat: 37.7645,
      lng: -122.4215,
      mapX: 42,
      mapY: 48
    },
    photos: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Free High-Speed WiFi', 'Outdoor Garden Seating', 'Outlets at Every Table', 'Pet Friendly Patio', 'Vegan Milk Alternatives', 'Wheelchair Accessible'],
    tags: ['Specialty Coffee', 'Quiet Study', 'Greenhouse Courtyard', 'Cardamom Buns', 'Cold Brew Bar'],
    isStaffPick: true,
    isTrending: true,
    badgeText: 'Top Pick • 98% Recommend',
    reviews: [
      {
        id: 'rev-1',
        authorName: 'Elena Chen',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        authorBadge: 'Local Guide Level 6',
        rating: 5,
        date: '2 days ago',
        title: 'Best natural Ethiopian pour-over in the city',
        content: 'The greenhouse in the back is an absolute sanctuary. High ceilings, plenty of daylight, and the jasmine cardamon cold brew is unrivaled. Plenty of quiet tables with fast WiFi.',
        photos: [
          'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80'
        ],
        helpfulCount: 47,
        visitedDate: 'May 2025',
        categories: { atmosphere: 5, service: 5, value: 4, quality: 5 }
      },
      {
        id: 'rev-2',
        authorName: 'Marcus Thorne',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        authorBadge: 'Coffee Specialist',
        rating: 5,
        date: '1 week ago',
        title: 'Exceptional roasting consistency',
        content: 'Baristas know their extraction parameters down to the second. Try the Scandinavian roast profile. The almond croissant from their in-house bakehouse had flaky perfection.',
        helpfulCount: 23,
        visitedDate: 'May 2025',
        categories: { atmosphere: 5, service: 5, value: 4, quality: 5 }
      },
      {
        id: 'rev-3',
        authorName: 'Sophie Dubois',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        rating: 4,
        date: '2 weeks ago',
        title: 'Lovely vibe, gets busy on Saturday mornings',
        content: 'Lines move fast even during peak brunch hours. If you want a greenhouse table, arrive before 9:30 AM or after 2 PM.',
        helpfulCount: 12,
        categories: { atmosphere: 5, service: 4, value: 4, quality: 4 }
      }
    ],
    ratingBreakdown: { 5: 278, 4: 52, 3: 8, 2: 3, 1: 1 },
    subScores: { atmosphere: 4.9, service: 4.8, value: 4.6, quality: 4.9 }
  },
  {
    id: 'place-osteria',
    name: 'Osteria Del Sole',
    tagline: 'Handmade pasta and candlelit rustic courtyard',
    category: 'food-drink',
    categoryName: 'Italian Dining',
    cuisineOrType: 'Northern Italian & Natural Wine',
    description: 'An intimate hidden trattoria tucked away in a quiet alleyway. Daily rolled pasta, 24-month aged Parmigiano Reggiano, slow-braised wild boar ragu, and a hand-curated natural wine cellar.',
    rating: 4.9,
    reviewCount: 489,
    priceLevel: '$$$',
    distance: '0.8 mi',
    distanceMiles: 0.8,
    address: '812 Green St, North Beach',
    neighborhood: 'North Beach',
    city: 'San Francisco, CA',
    phone: '(415) 771-9400',
    website: 'https://osteriadelsole.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 10:30 PM',
    allHours: [
      { day: 'Tuesday - Sunday', hours: '5:00 PM – 10:30 PM' },
      { day: 'Monday', hours: 'Closed' }
    ],
    coordinates: {
      lat: 37.7995,
      lng: -122.4112,
      mapX: 62,
      mapY: 28
    },
    photos: [
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Outdoor Heated Patio', 'Reservations Available', 'Full Wine Pairing Bar', 'Vegetarian Tasting Menu', 'Romantic Ambience'],
    tags: ['Handmade Pasta', 'Truffle Tagliolini', 'Natural Wine', 'Date Night', 'Hidden Alleyway'],
    isStaffPick: true,
    isPopular: true,
    badgeText: 'Michelin Bib Gourmand',
    reviews: [
      {
        id: 'rev-ost-1',
        authorName: 'Julian Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        authorBadge: 'Food Critic',
        rating: 5,
        date: '3 days ago',
        title: 'The agnolotti del plin is transcendent',
        content: 'Tucked beneath climbing ivy, dining here feels like stepping straight into Bologna. The house-churned butter with sage and fresh truffle pasta melted like silk.',
        helpfulCount: 62,
        visitedDate: 'May 2025',
        categories: { atmosphere: 5, service: 5, value: 4, quality: 5 }
      },
      {
        id: 'rev-ost-2',
        authorName: 'Camila Rodriguez',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2 weeks ago',
        title: 'Unbelievable romantic dinner',
        content: 'Book the back garden table if you can! Candlelit warmth, attentive sommeliers, and the tiramisu has the lightest mascarpone foam imaginable.',
        helpfulCount: 38,
        categories: { atmosphere: 5, service: 5, value: 4, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 412, 4: 65, 3: 10, 2: 2, 1: 0 },
    subScores: { atmosphere: 4.9, service: 4.9, value: 4.7, quality: 5.0 }
  },
  {
    id: 'place-coastal-trail',
    name: 'Batteries to Bluffs Trail',
    tagline: 'Dramatic Pacific ocean vistas and cypress grove stairs',
    category: 'outdoors',
    categoryName: 'Scenic Coastal Trail',
    cuisineOrType: 'Hiking Trail & Ocean Lookout',
    description: 'A rugged yet accessible coastal trail traversing native lupines, windswept Monterey cypresses, and wooden staircases down to Marshall Beach with front-row sunset views of the Golden Gate.',
    rating: 4.9,
    reviewCount: 610,
    priceLevel: '$',
    distance: '2.3 mi',
    distanceMiles: 2.3,
    address: 'Lincoln Blvd, Presidio',
    neighborhood: 'Presidio',
    city: 'San Francisco, CA',
    phone: '(415) 561-4323',
    website: 'https://presidio.gov/trails',
    isOpen: true,
    hoursToday: 'Open 24 Hours • Sunrise to Sunset recommended',
    allHours: [
      { day: 'Monday - Sunday', hours: 'Open 24 Hours' }
    ],
    coordinates: {
      lat: 37.8015,
      lng: -122.4820,
      mapX: 20,
      mapY: 22
    },
    photos: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Scenic Ocean Overlook', 'Dog Friendly (on leash)', 'Restrooms at Trailhead', 'Free Parking Nearby', 'Sunset Golden Hour'],
    tags: ['Golden Gate View', 'Coastal Bluff', 'Sunset Spot', 'Moderate Hike', 'Wildflowers'],
    isStaffPick: true,
    isTrending: true,
    badgeText: 'Top Sunset View',
    reviews: [
      {
        id: 'rev-trail-1',
        authorName: 'Liam Foster',
        authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
        authorBadge: 'Trail Runner',
        rating: 5,
        date: '4 days ago',
        title: 'Golden hour here is purely cinematic',
        content: 'Breathtaking 1.5 mile loop. If you take the steps down to Marshall’s Beach, you get the Golden Gate framing with ocean surf right at your feet. Bring a light windbreaker.',
        helpfulCount: 89,
        visitedDate: 'May 2025',
        categories: { atmosphere: 5, service: 5, value: 5, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 560, 4: 42, 3: 6, 2: 2, 1: 0 },
    subScores: { atmosphere: 5.0, service: 4.8, value: 5.0, quality: 4.9 }
  },
  {
    id: 'place-modern-gallery',
    name: 'Atelier Monochrome & Design Museum',
    tagline: 'Curated architectural exhibits and minimalist Japanese sculpture',
    category: 'arts-culture',
    categoryName: 'Art Gallery & Museum',
    cuisineOrType: 'Contemporary Art & Design',
    description: 'An expansive modern light-filled gallery showcasing kinetic light sculptures, brutalist furniture prototypes, and revolving international installations in the Dogpatch arts corridor.',
    rating: 4.7,
    reviewCount: 198,
    priceLevel: '$$',
    distance: '1.4 mi',
    distanceMiles: 1.4,
    address: '1240 Minnesota St, Dogpatch',
    neighborhood: 'Dogpatch',
    city: 'San Francisco, CA',
    phone: '(415) 390-1188',
    website: 'https://ateliermonochrome.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 6:00 PM',
    allHours: [
      { day: 'Wednesday - Sunday', hours: '11:00 AM – 6:00 PM' },
      { day: 'Monday - Tuesday', hours: 'Closed for private tours' }
    ],
    coordinates: {
      lat: 37.7580,
      lng: -122.3890,
      mapX: 78,
      mapY: 55
    },
    photos: [
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Wheelchair Accessible', 'Guided Audio Tours', 'Design Bookstore Cafe', 'Student Discounts Available', 'Cloakroom'],
    tags: ['Contemporary Art', 'Kinetic Lighting', 'Minimalism', 'Architecture', 'Dogpatch Arts'],
    isTrending: false,
    badgeText: 'Curators Choice',
    reviews: [
      {
        id: 'rev-gal-1',
        authorName: 'Nadia Vasquez',
        authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
        authorBadge: 'Curator',
        rating: 5,
        date: '5 days ago',
        title: 'Inspiring curation and serene acoustics',
        content: 'The interplay between polished concrete and warm cedar accents makes this one of the most aesthetically soothing spaces in the Bay Area.',
        helpfulCount: 31,
        categories: { atmosphere: 5, service: 5, value: 4, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 145, 4: 42, 3: 8, 2: 2, 1: 1 },
    subScores: { atmosphere: 4.9, service: 4.6, value: 4.5, quality: 4.8 }
  },
  {
    id: 'place-urgent-care',
    name: 'Presidio Health & Urgent Care Center',
    tagline: 'Modern rapid clinical care, diagnostics, and dental suite',
    category: 'health-fitness',
    categoryName: 'Healthcare & Wellness',
    cuisineOrType: 'Emergency Care & Specialty Clinic',
    description: 'A cutting-edge medical center offering 24/7 urgent triage, digital x-ray diagnostics, on-site certified pharmacy, dental emergency suite, and sports physical therapy in a calm, modern facility.',
    rating: 4.8,
    reviewCount: 275,
    priceLevel: '$$',
    distance: '0.6 mi',
    distanceMiles: 0.6,
    address: '1500 Divisadero St, Lower Pacific Heights',
    neighborhood: 'Pacific Heights',
    city: 'San Francisco, CA',
    phone: '(415) 555-0199',
    website: 'https://presidiohealth.example.com',
    isOpen: true,
    hoursToday: 'ER Open 24/7 • On-site lab & pharmacy',
    allHours: [
      { day: 'Monday - Sunday', hours: 'Open 24 Hours (Urgent Care & ER)' },
      { day: 'Dental & Physio Suite', hours: '7:30 AM – 8:00 PM Daily' }
    ],
    coordinates: {
      lat: 37.7850,
      lng: -122.4390,
      mapX: 38,
      mapY: 34
    },
    photos: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Open 24/7', 'Online Check-In & Queue', 'Full Diagnostic Lab', 'Drive-Through Pharmacy', 'Covered Parking Validated', 'Multilingual Staff'],
    tags: ['Urgent Care', 'Emergency Room', 'Dental Emergency', 'Lab Diagnostics', 'Pediatric Care', '24/7 Open'],
    badgeText: 'ER Open 24/7 • Avg Wait 8 min',
    reviews: [
      {
        id: 'rev-med-1',
        authorName: 'David K.',
        authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
        rating: 5,
        date: '1 week ago',
        title: 'Remarkably efficient and compassionate triage',
        content: 'Checked in via app after twisting my ankle on a trail run. I was in an exam room within 6 minutes, had digital x-rays taken, and walked out with a brace and clear instructions in under 45 minutes.',
        helpfulCount: 53,
        categories: { atmosphere: 4.8, service: 5, value: 4.6, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 220, 4: 45, 3: 8, 2: 2, 1: 0 },
    subScores: { atmosphere: 4.7, service: 4.9, value: 4.6, quality: 4.9 }
  },
  {
    id: 'place-vintage-books',
    name: 'The Lost Chapter Books & Vinyl',
    tagline: 'Rare first editions, cozy reading nooks, and vintage vinyl lounge',
    category: 'shopping',
    categoryName: 'Independent Bookstore & Vinyl',
    cuisineOrType: 'Books, Records & Stationary',
    description: 'Two floors of floor-to-ceiling wooden bookshelves, vintage jazz and indie vinyl listening stations, handmade stationery, and rare first editions curated with love since 1984.',
    rating: 4.9,
    reviewCount: 310,
    priceLevel: '$$',
    distance: '0.5 mi',
    distanceMiles: 0.5,
    address: '562 Hayes St, Hayes Valley',
    neighborhood: 'Hayes Valley',
    city: 'San Francisco, CA',
    phone: '(415) 863-9921',
    website: 'https://lostchapter.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 9:00 PM',
    allHours: [
      { day: 'Monday - Sunday', hours: '10:00 AM – 9:00 PM' }
    ],
    coordinates: {
      lat: 37.7765,
      lng: -122.4245,
      mapX: 47,
      mapY: 42
    },
    photos: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507842229451-9f220377e8db?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526721940322-10fb6e3ae94a?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Turntable Listening Booths', 'Rare Book Vault', 'Gift Wrapping Free', 'Cozy Armchair Nooks', 'Staff Recommendation Cards'],
    tags: ['Indie Bookstore', 'Vinyl Records', 'Hayes Valley', 'First Editions', 'Poetry Readings'],
    isStaffPick: true,
    badgeText: 'Neighborhood Landmark',
    reviews: [
      {
        id: 'rev-book-1',
        authorName: 'Maya Lin',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        rating: 5,
        date: '3 days ago',
        title: 'A true book lover’s paradise',
        content: 'The handwritten staff notes in every section are incredible. Found a 1968 Japanese architecture monograph in pristine condition and spent an hour listening to vinyl in the mezzanine.',
        helpfulCount: 42,
        categories: { atmosphere: 5, service: 5, value: 4.8, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 280, 4: 25, 3: 4, 2: 1, 1: 0 },
    subScores: { atmosphere: 5.0, service: 4.9, value: 4.7, quality: 4.9 }
  },
  {
    id: 'place-rooftop-botanical',
    name: 'Verdant Sky Garden & Cocktails',
    tagline: 'Glass botanical conservatory and panoramic skyline bar',
    category: 'food-drink',
    categoryName: 'Rooftop Bar & Dining',
    cuisineOrType: 'Craft Cocktails & Small Plates',
    description: 'Perched 16 floors above downtown, this botanical sanctuary features over 400 species of tropical foliage, heated glass orangeries, zero-waste herbal mixology, and 360-degree skyline vistas.',
    rating: 4.8,
    reviewCount: 520,
    priceLevel: '$$$',
    distance: '1.1 mi',
    distanceMiles: 1.1,
    address: '680 Folsom St, SOMA',
    neighborhood: 'SOMA',
    city: 'San Francisco, CA',
    phone: '(415) 910-8800',
    website: 'https://verdantsky.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 1:00 AM',
    allHours: [
      { day: 'Wednesday - Sunday', hours: '4:00 PM – 1:00 AM' },
      { day: 'Monday - Tuesday', hours: 'Closed' }
    ],
    coordinates: {
      lat: 37.7840,
      lng: -122.3990,
      mapX: 68,
      mapY: 40
    },
    photos: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Panoramic 360 View', 'Heated Outdoor Terraces', 'Zero-Proof Mocktail Menu', 'DJ Sets on Weekends', 'Private Glass Pods'],
    tags: ['Rooftop Views', 'Craft Cocktails', 'Botanical Garden', 'Nightlife', 'Skyline'],
    isPopular: true,
    isTrending: true,
    badgeText: 'Trending #1 This Week',
    reviews: [
      {
        id: 'rev-roof-1',
        authorName: 'Zachary Cole',
        authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2 days ago',
        title: 'Unrivaled sunset drinks',
        content: 'Watching the fog roll over the city towers while sipping their rosemary smoked mezcal cocktail was unforgettable. The fire pits keep you perfectly warm.',
        helpfulCount: 74,
        categories: { atmosphere: 5, service: 4.8, value: 4.4, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 440, 4: 62, 3: 12, 2: 4, 1: 2 },
    subScores: { atmosphere: 5.0, service: 4.8, value: 4.5, quality: 4.9 }
  },
  {
    id: 'place-zen-bakery',
    name: 'Komorebi Japanese Bakery & Matcha Lab',
    tagline: 'Ceremonial Uji matcha, shokupan milk bread, and black sesame choux',
    category: 'cafes',
    categoryName: 'Japanese Bakery & Tea',
    cuisineOrType: 'Artisan Pastries & Matcha',
    description: 'An understated Kyoto-inspired minimalist tea house preparing stone-ground ceremonial matcha whisked to order, cloud-soft sourdough shokupan loaves, and delicate yuzu tarts.',
    rating: 4.9,
    reviewCount: 418,
    priceLevel: '$$',
    distance: '0.9 mi',
    distanceMiles: 0.9,
    address: '1730 Buchanan St, Japantown',
    neighborhood: 'Japantown',
    city: 'San Francisco, CA',
    phone: '(415) 922-1718',
    website: 'https://komorebibakery.example.com',
    isOpen: true,
    hoursToday: 'Open • Closes 6:00 PM',
    allHours: [
      { day: 'Wednesday - Sunday', hours: '8:00 AM – 6:00 PM' },
      { day: 'Monday - Tuesday', hours: 'Closed' }
    ],
    coordinates: {
      lat: 37.7858,
      lng: -122.4298,
      mapX: 44,
      mapY: 33
    },
    photos: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&auto=format&fit=crop&q=80'
    ],
    coverPhoto: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&auto=format&fit=crop&q=80',
    amenities: ['Whisked-to-Order Matcha', 'Fresh Shokupan Daily at 9 AM', 'Zen Courtyard Benches', 'Takeaway Window', 'Dairy-Free Options'],
    tags: ['Ceremonial Matcha', 'Shokupan', 'Japanese Bakery', 'Japantown', 'Pastries'],
    isStaffPick: true,
    isPopular: true,
    badgeText: 'Cult Favorite • Fresh Loaves at 9 AM',
    reviews: [
      {
        id: 'rev-kom-1',
        authorName: 'Hana Takahashi',
        authorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80',
        rating: 5,
        date: 'Yesterday',
        title: 'Authentic Kyoto taste in SF',
        content: 'Their single-estate ceremonial matcha has that deep vibrant jade color and creamy umami finish with zero bitterness. The black sesame melon pan is out of this world.',
        helpfulCount: 51,
        categories: { atmosphere: 5, service: 5, value: 4.8, quality: 5 }
      }
    ],
    ratingBreakdown: { 5: 380, 4: 32, 3: 4, 2: 2, 1: 0 },
    subScores: { atmosphere: 4.9, service: 4.9, value: 4.7, quality: 5.0 }
  }
];

export const INITIAL_COLLECTIONS: Collection[] = [
  {
    id: 'col-all-favorites',
    name: 'All Favorites',
    description: 'Master collection of all saved hidden spots, favorite cafes, and sunset spots.',
    coverPhoto: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
    placeIds: ['place-lumina', 'place-osteria', 'place-coastal-trail', 'place-vintage-books', 'place-rooftop-botanical', 'place-zen-bakery'],
    isPrivate: false,
    updatedAt: 'Updated 2 hours ago',
    category: 'General'
  },
  {
    id: 'col-summer-trip',
    name: 'Summer Itinerary 2025',
    description: 'Planning July exploration with visiting architecture and foodie friends.',
    coverPhoto: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
    placeIds: ['place-coastal-trail', 'place-rooftop-botanical', 'place-modern-gallery'],
    isPrivate: true,
    updatedAt: 'Updated yesterday',
    category: 'Travel'
  },
  {
    id: 'col-specialty-coffee',
    name: 'Artisan Coffee Crawl',
    description: 'The finest third-wave roasters, pour-over specialists, and study-friendly greenhouse patios.',
    coverPhoto: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&auto=format&fit=crop&q=80',
    placeIds: ['place-lumina', 'place-zen-bakery'],
    isPrivate: false,
    updatedAt: 'Updated 3 days ago',
    category: 'Cafes'
  },
  {
    id: 'col-date-night',
    name: 'Romantic Hidden Gems',
    description: 'Candlelit courtyards, secluded trattorias, and elevated cocktails with views.',
    coverPhoto: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80',
    placeIds: ['place-osteria', 'place-rooftop-botanical'],
    isPrivate: false,
    updatedAt: 'Updated last week',
    category: 'Dining'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'recommendation',
    title: '3 New Trending Cafes Near Valencia St',
    message: 'Lumina Coffee Roasters and 2 newly opened roasteries are trending in the Mission District.',
    time: '2 hours ago',
    timeGroup: 'Today',
    isRead: false,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&auto=format&fit=crop&q=80',
    linkPlaceId: 'place-lumina'
  },
  {
    id: 'notif-2',
    type: 'social',
    title: 'Elena Chen found your review helpful',
    message: 'Your photo and review on Batteries to Bluffs Trail received 18 helpful votes this week.',
    time: '5 hours ago',
    timeGroup: 'Today',
    isRead: false,
    linkPlaceId: 'place-coastal-trail'
  },
  {
    id: 'notif-3',
    type: 'review',
    title: 'Weekly Neighborhood Digest Ready',
    message: 'Explore this weekend’s curated guide: "Secret Japanese Bakeries & Design Lofts".',
    time: 'Yesterday at 4:30 PM',
    timeGroup: 'Yesterday',
    isRead: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&auto=format&fit=crop&q=80',
    linkPlaceId: 'place-zen-bakery'
  },
  {
    id: 'notif-4',
    type: 'system',
    title: 'Level 4 Local Explorer Achieved!',
    message: 'You earned the "Trailblazer" badge for contributing 140+ verified local recommendations.',
    time: '3 days ago',
    timeGroup: 'Earlier',
    isRead: true
  }
];
