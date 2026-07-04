import { Hotel, Flight, Tour, Bus } from '../types';

export const HOTELS: Hotel[] = [
  // BANGLADESH HOTELS (15 Premium Properties)
  {
    id: 'h-cox-1',
    name: 'Sayeman Beach Resort',
    location: 'Cox\'s Bazar, Chittagong',
    country: 'Bangladesh',
    pricePerNight: 120,
    rating: 4.8,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Ocean View', 'Infinity Pool', 'Free WiFi', 'Fitness Center', 'Spa', 'Restaurant'],
    coordinates: { x: 65, y: 85 },
    description: 'Overlooking the majestic Bay of Bengal, Sayeman Beach Resort offers direct beach access, luxurious sea-view rooms, and an incredible sunset infinity pool experience along Marine Drive.',
    roomsAvailable: 4,
    latitude: 21.4172,
    longitude: 91.9794
  },
  {
    id: 'h-syl-1',
    name: 'Grand Sultan Tea Resort & Golf',
    location: 'Sreemangal, Sylhet',
    country: 'Bangladesh',
    pricePerNight: 150,
    rating: 4.9,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Golf Course', 'Rainforest Walk', 'Spa', 'Outdoor Pool', 'Tennis Court', 'High Tea Lounge'],
    coordinates: { x: 70, y: 40 },
    description: 'Nestled amidst lush tea gardens of Sreemangal, Grand Sultan is a haven of luxury featuring five-star service, a world-class 9-hole golf course, and refreshing nature walks in Lawachara.',
    roomsAvailable: 2,
    latitude: 24.3142,
    longitude: 91.7315
  },
  {
    id: 'h-saj-1',
    name: 'Sajek Resort & Cloud Cottages',
    location: 'Sajek Valley, Rangamati',
    country: 'Bangladesh',
    pricePerNight: 75,
    rating: 4.7,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Cloud Deck', 'Mountain View', 'Traditional Dinner', 'Eco Friendly', 'Bonfire Pit'],
    coordinates: { x: 80, y: 65 },
    description: 'Wake up above the clouds in our handcrafted wooden cottages. Perched on top of Sajek Valley with panoramic views of the Lush green Mizoram mountain range.',
    roomsAvailable: 3,
    latitude: 23.3811,
    longitude: 92.2938
  },
  {
    id: 'h-sun-1',
    name: 'Sundarbans Tiger Eco Lodge',
    location: 'Sundarbans Mangrove Forest',
    country: 'Bangladesh',
    pricePerNight: 90,
    rating: 4.6,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500627869374-13cd993b1115?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Guided Forest Tours', 'Canal Cruise', 'Wildlife Viewtower', 'Local Organic Cuisine', 'Eco Friendly'],
    coordinates: { x: 35, y: 75 },
    description: 'Immerse yourself deep within the largest mangrove forest in the world. Built sustainably with local timber, the lodge runs entirely on solar power and offers daily tiger tracking expeditions.',
    roomsAvailable: 5,
    latitude: 21.9497,
    longitude: 89.1833
  },
  {
    id: 'h-dha-1',
    name: 'The Westin Dhaka',
    location: 'Gulshan, Dhaka',
    country: 'Bangladesh',
    pricePerNight: 180,
    rating: 4.7,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['City Skylines', 'Heated Pool', 'Sky Buffet', 'Luxury Spa', '24h Room Service', 'Business Lounge'],
    coordinates: { x: 50, y: 50 },
    description: 'Located in the prestigious Gulshan business district, The Westin Dhaka offers five-star elite comfort with signature Heavenly Beds, award-winning buffet restaurants, and stunning city views.',
    roomsAvailable: 8,
    latitude: 23.7925,
    longitude: 90.4154
  },
  {
    id: 'h-saint-1',
    name: 'Coral Blue Resort Saint Martin',
    location: 'Saint Martin\'s Island, Chittagong',
    country: 'Bangladesh',
    pricePerNight: 110,
    rating: 4.6,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Coral Beach Access', 'Coconut Grove', 'Sea Shell Cafe', 'Snorkeling Kit', 'Barbecue Station'],
    coordinates: { x: 67, y: 92 },
    description: 'Perched on the southern tip of the only coral island in Bangladesh, Coral Blue Resort features luxury eco-cottages surrounded by palm trees and offers pristine views of the turquoise sea.',
    roomsAvailable: 3,
    latitude: 20.6276,
    longitude: 92.3219
  },
  {
    id: 'h-band-1',
    name: 'Sairu Hill Resort',
    location: 'Chimbuk Hill Road, Bandarban',
    country: 'Bangladesh',
    pricePerNight: 135,
    rating: 4.9,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Cloud Lounge', 'Panoramic Valley View', 'Hilltop Infinity Pool', 'Tribal Kitchen', 'Trekking Guide'],
    coordinates: { x: 74, y: 78 },
    description: 'Sairu is a luxury hilltop retreat perched on a mountain ridge in Bandarban. Watch white cotton clouds glide over the lush green valleys from our stunning infinity pool.',
    roomsAvailable: 3,
    latitude: 21.9056,
    longitude: 92.2341
  },
  {
    id: 'h-syl-2',
    name: 'Dusai Resort & Spa',
    location: 'Moulvibazar, Sylhet',
    country: 'Bangladesh',
    pricePerNight: 140,
    rating: 4.8,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Private Villa Pool', 'Forest Canopy Spa', 'Boating Lake', 'Open-Air Amphitheater', 'Multi-cuisine Dining'],
    coordinates: { x: 72, y: 44 },
    description: 'A multi-award-winning boutique resort tucked inside a terraced tea plantation. Dusai offers absolute seclusion with private pool villas, floating spas, and botanical gardens.',
    roomsAvailable: 4,
    latitude: 24.4820,
    longitude: 91.7681
  },
  {
    id: 'h-bog-1',
    name: 'Momo Inn Hotel & Resort',
    location: 'Nawwabganj, Bogra',
    country: 'Bangladesh',
    pricePerNight: 95,
    rating: 4.5,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Helipad Access', 'Waterfront Boating', 'Indoor Gym', 'Large Pool', 'Ancient Ruins Tour'],
    coordinates: { x: 42, y: 35 },
    description: 'A five-star luxury resort in North Bengal. Momo Inn features an artificial lake, beautiful garden settings, helicopter services, and guided tours to the historical ruins of Mahasthangarh.',
    roomsAvailable: 6,
    latitude: 24.8481,
    longitude: 89.3730
  },
  {
    id: 'h-hab-1',
    name: 'The Palace Luxury Resort',
    location: 'Bahubal, Habiganj',
    country: 'Bangladesh',
    pricePerNight: 160,
    rating: 4.9,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Private Movie Theater', 'Helicopter Ride', 'Golfing Course', 'Hill Hiking Trails', 'Turkish Hammam Spa'],
    coordinates: { x: 68, y: 46 },
    description: 'Spanning across 150 acres of picturesque tea hills, The Palace is Bangladesh\'s largest premium resort, offering VIP villas, a private valley, and personalized butler services.',
    roomsAvailable: 2,
    latitude: 24.3167,
    longitude: 91.5000
  },
  {
    id: 'h-rang-1',
    name: 'Hill Resorts Kaptai Lake',
    location: 'Kaptai, Rangamati',
    country: 'Bangladesh',
    pricePerNight: 80,
    rating: 4.6,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Lake Boating Dock', 'Traditional Bamboo House', 'Tribal Dinner Buffet', 'Kayaking Gears', 'Sunset Deck'],
    coordinates: { x: 77, y: 70 },
    description: 'Set on a peaceful peninsula directly facing the emerald waters of Kaptai Lake, these cottages offer private wooden decks, fresh lake fish delicacies, and direct kayak rentals.',
    roomsAvailable: 4,
    latitude: 22.4961,
    longitude: 92.2224
  },
  {
    id: 'h-kua-1',
    name: 'Kuakata Grand Hotel & Resort',
    location: 'Kuakata Beach, Patuakhali',
    country: 'Bangladesh',
    pricePerNight: 105,
    rating: 4.7,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Dual Horizon Deck', 'Snack Bar', 'Large Lagoon Pool', 'Free Airport Shuttle', 'Cycles Rent'],
    coordinates: { x: 48, y: 88 },
    description: 'Located directly at the "Sagar Kannya" beach, Kuakata Grand offers unparalleled panoramic views of both sunrise and sunset from the same sandy shoreline.',
    roomsAvailable: 5,
    latitude: 21.8214,
    longitude: 90.1194
  },
  {
    id: 'h-cox-2',
    name: 'Hotel Sea Crown',
    location: 'Sugandha Beach, Cox\'s Bazar',
    country: 'Bangladesh',
    pricePerNight: 85,
    rating: 4.5,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Ocean Deck Cafe', 'Direct Sand Access', '24h Room Service', 'Sea view balconies', 'Spa Center'],
    coordinates: { x: 64, y: 86 },
    description: 'Known for its absolute beachfront location. Sip fresh coconut water at the iconic sea-facing open wooden deck while listening to the roaring waves of the Bay of Bengal.',
    roomsAvailable: 5,
    latitude: 21.4312,
    longitude: 91.9801
  },
  {
    id: 'h-syl-3',
    name: 'Nazimgarh Wilderness Resort',
    location: 'Lalakhal, Sylhet',
    country: 'Bangladesh',
    pricePerNight: 125,
    rating: 4.8,
    stars: 4,
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1528181304800-2f1908572021?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Riverboat Cruises', 'Forest Canopy Villa', 'Mountain Trekking', 'High-Tier Spa', 'Organic Farms'],
    coordinates: { x: 74, y: 36 },
    description: 'A gorgeous retreat situated beside the emerald-green crystal clear waters of the Lalakhal canal. Surrounded by hills and rainforest canopy, offering premium adventure and luxury.',
    roomsAvailable: 3,
    latitude: 25.1122,
    longitude: 92.1834
  },
  {
    id: 'h-dha-2',
    name: 'InterContinental Dhaka',
    location: 'Ramna, Dhaka',
    country: 'Bangladesh',
    pricePerNight: 190,
    rating: 4.8,
    stars: 5,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80'
    ],
    amenities: ['Ramna Park view', 'Historical Architecture', 'Temperature Controlled Pool', 'Gourmet Pastry Shop', 'VIP Lounge'],
    coordinates: { x: 50, y: 52 },
    description: 'An iconic luxury hotel reflecting the historical elegance of Ramna. InterContinental offers top-tier modern suites, expansive gardens, and international culinary banquets.',
    roomsAvailable: 4,
    latitude: 23.7439,
    longitude: 90.3965
  }
];

export const FLIGHTS: Flight[] = [
  // DOMESTIC / BANGLADESH FLIGHTS (10 High Fidelity Real Routes)
  {
    id: 'f-dac-cxb-1',
    airline: 'Biman Bangladesh Airlines',
    logo: '🇧🇩',
    from: 'Dhaka (DAC)',
    to: 'Cox\'s Bazar (CXB)',
    price: 45,
    departureTime: '08:15 AM',
    arrivalTime: '09:15 AM',
    duration: '1h 00m',
    stops: 0,
    classType: 'Economy',
    availability: 12
  },
  {
    id: 'f-dac-cxb-2',
    airline: 'US-Bangla Airlines',
    logo: '✈️',
    from: 'Dhaka (DAC)',
    to: 'Cox\'s Bazar (CXB)',
    price: 55,
    departureTime: '11:30 AM',
    arrivalTime: '12:30 PM',
    duration: '1h 00m',
    stops: 0,
    classType: 'Business',
    availability: 4
  },
  {
    id: 'f-dac-zyl-1',
    airline: 'Biman Bangladesh Airlines',
    logo: '🇧🇩',
    from: 'Dhaka (DAC)',
    to: 'Sylhet (ZYL)',
    price: 35,
    departureTime: '03:45 PM',
    arrivalTime: '04:30 PM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 15
  },
  {
    id: 'f-dac-zyl-2',
    airline: 'Novoair',
    logo: '🛩️',
    from: 'Dhaka (DAC)',
    to: 'Sylhet (ZYL)',
    price: 40,
    departureTime: '06:15 PM',
    arrivalTime: '07:00 PM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 8
  },
  {
    id: 'f-dac-cgp-1',
    airline: 'Novoair',
    logo: '🛩️',
    from: 'Dhaka (DAC)',
    to: 'Chittagong (CGP)',
    price: 38,
    departureTime: '09:00 AM',
    arrivalTime: '09:45 AM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 10
  },
  {
    id: 'f-dac-cgp-2',
    airline: 'US-Bangla Airlines',
    logo: '✈️',
    from: 'Dhaka (DAC)',
    to: 'Chittagong (CGP)',
    price: 48,
    departureTime: '02:30 PM',
    arrivalTime: '03:15 PM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 6
  },
  {
    id: 'f-dac-jsr-1',
    airline: 'Biman Bangladesh Airlines',
    logo: '🇧🇩',
    from: 'Dhaka (DAC)',
    to: 'Jessore (JSR)',
    price: 36,
    departureTime: '10:15 AM',
    arrivalTime: '11:00 AM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 11
  },
  {
    id: 'f-dac-spd-1',
    airline: 'US-Bangla Airlines',
    logo: '✈️',
    from: 'Dhaka (DAC)',
    to: 'Saidpur (SPD)',
    price: 42,
    departureTime: '04:15 PM',
    arrivalTime: '05:05 PM',
    duration: '0h 50m',
    stops: 0,
    classType: 'Economy',
    availability: 7
  },
  {
    id: 'f-dac-bzl-1',
    airline: 'Novoair',
    logo: '🛩️',
    from: 'Dhaka (DAC)',
    to: 'Barisal (BZL)',
    price: 35,
    departureTime: '01:30 PM',
    arrivalTime: '02:15 PM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 5
  },
  {
    id: 'f-dac-rjh-1',
    airline: 'US-Bangla Airlines',
    logo: '✈️',
    from: 'Dhaka (DAC)',
    to: 'Rajshahi (RJH)',
    price: 39,
    departureTime: '05:30 PM',
    arrivalTime: '06:15 PM',
    duration: '0h 45m',
    stops: 0,
    classType: 'Economy',
    availability: 9
  }
];

export const TOURS: Tour[] = [
  // BANGLADESH TOURS (11 Curated Expeditions with detailed journey paths & real pictures)
  {
    id: 't-cxb-1',
    name: 'Sunset Marine Drive Cruising',
    location: 'Cox\'s Bazar, Chittagong',
    duration: '1 Day',
    price: 35,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80'
    ],
    itinerary: [
      '01:00 PM - Pickup from Sugandha Beach point via traditional open-roof tourist jeep.',
      '02:30 PM - Glide along the breathtaking 80km-long Marine Drive highway flanked by green hills and ocean waves.',
      '03:45 PM - Stopover at Inani Beach for a refreshing native green coconut water break and coral shell photography.',
      '05:00 PM - Embark on a light trek up the Himchori Hill trail for spectacular 360-degree panoramic sea views.',
      '05:30 PM - Arrive at a private beach spot to watch a glorious red sunset while lounging around a roaring campfire.'
    ],
    groupSize: 8,
    season: 'Year-Round'
  },
  {
    id: 't-sun-1',
    name: 'Sundarbans Deep Mangrove Expedition',
    location: 'Sundarbans Mangrove Forest',
    duration: '3 Days',
    price: 180,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500627869374-13cd993b1115?auto=format&fit=crop&w=1200&q=80'
    ],
    itinerary: [
      'Day 1: Board the luxury motor cruiser from Khulna/Mongla. Voyage through the winding streams of Passur river. Spot river dolphins and anchor at Katka forest office.',
      'Day 2: Take silent wooden canoes into the narrow, misty forest canals for spotting Royal Bengal tigers and spotted deer. Climb the Kotka watchtower for breathtaking wilderness scenery.',
      'Day 3: Explore Karamjal Wildlife Centre, learn about crocodile breeding programs, and cruise back to Mongla while enjoying traditional local seafood buffet on board.'
    ],
    groupSize: 12,
    season: 'October to March'
  },
  {
    id: 't-syl-1',
    name: 'Sreemangal Tea Garden & Rainforest Trail',
    location: 'Sreemangal, Sylhet',
    duration: '2 Days',
    price: 85,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    ],
    itinerary: [
      'Day 1: Hike through the dense shaded paths of Lawachara Rainforest, home to rare endangered Hoolock Gibbons. Visit the ethnic Khasia tribal village and enjoy a fresh forest lunch.',
      'Day 2: Bicycle expedition through the undulating green hills of Finlay Tea Estates. Stop at the iconic Nilkantha Tea Cabin to taste the legendary multi-layer tea, and watch birds at Baikka Beel wetland.'
    ],
    groupSize: 6,
    season: 'Year-Round'
  },
  {
    id: 't-rat-1',
    name: 'Ratargul Swamp & Jaflong Canoe Adventure',
    location: 'Sylhet District, Sylhet',
    duration: '1 Day',
    price: 48,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1528181304800-2f1908572021?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      '08:00 AM - Depart from Sylhet city via private car. Reach Ratargul Swamp Forest, the only freshwater swamp forest in Bangladesh.',
      '09:30 AM - Board hand-rowed wooden canoes to glide through the submerged trees and canopy reflections in glassy green water.',
      '01:00 PM - Traditional Sylheti lunch featuring spicy duck curry and mashed potato (bhorta) varieties near Jaflong.',
      '02:30 PM - Canoe ride across the Piyain River in Jaflong to watch stone collectors under the backdrop of Indian Meghalaya hills.',
      '05:00 PM - Short visit to Tamabil border post and return to Sylhet city.'
    ],
    groupSize: 6,
    season: 'Monsoon (June to October)'
  },
  {
    id: 't-ban-1',
    name: 'Bandarban Mountain Peak & Tribe Exploration',
    location: 'Bandarban, Chittagong Hill Tracts',
    duration: '3 Days',
    price: 130,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      'Day 1: Drive up the steep, winding mountain roads to Nilgiri Peak (2400ft). Walk above cotton clouds and capture majestic sunset views. Overnight in standard mountain cabins.',
      'Day 2: Trek down the rocky path to the crystal clear Boga Lake. Connect with local Bawm tribals, experience their heritage, and share an authentic tribal dinner cooked in bamboo.',
      'Day 3: Trek to the cascading Shailapropat waterfall, browse traditional indigenous handloom markets, and depart from Bandarban town.'
    ],
    groupSize: 8,
    season: 'September to April'
  },
  {
    id: 't-dha-1',
    name: 'Old Dhaka Historical & Street Food Feast',
    location: 'Old Dhaka, Dhaka',
    duration: '1 Day',
    price: 30,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      '09:00 AM - Meet at the iconic Lalbagh Fort, explore the Mughal palace gardens and historical 17th-century tomb.',
      '11:30 AM - Rickshaw ride through narrow, historic lanes of Shakhari Bazar, observing traditional shell-craft workshops.',
      '01:00 PM - Authentic food crawl tasting the legendary Old Dhaka mutton Kacchi Biryani at Beauty Boarding.',
      '02:30 PM - Board a traditional wooden boat at Sadarghat terminal for a thrilling harbor cruise across the chaotic, lively Buriganga river.',
      '04:30 PM - Visit the grand pink palace of Ahsan Manzil, and end with refreshing Beauty Lassi and Falooda.'
    ],
    groupSize: 10,
    season: 'Year-Round'
  },
  {
    id: 't-stm-1',
    name: 'Saint Martin\'s Coral Snorkeling & Cycling',
    location: 'Saint Martin\'s Island, Chittagong',
    duration: '2 Days',
    price: 70,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      'Day 1: Arrive via luxury cruise liner. Check into hotel, rent custom gear, and cycle along the coconut groves of Chera Dwip. Watch a magical sunset over the coral reefs.',
      'Day 2: Guided snorkeling expedition in the crystal waters of the Bay of Bengal, spotting marine life, pufferfish, and natural coral formations. Barbecue night of fresh sea fish.'
    ],
    groupSize: 6,
    season: 'November to March'
  },
  {
    id: 't-bar-1',
    name: 'Barisal Floating Guava Market Canoe Cruise',
    location: 'Swarupkathi, Barisal',
    duration: '1 Day',
    price: 45,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      '06:00 AM - Early morning boarding of a small motor boat from Swarupkathi pier to navigate the foggy water canals.',
      '07:30 AM - Arrive at the bustling floating guava market of Bhimruli. Watch thousands of wooden canoes filled with green guavas trading directly on the river channels.',
      '10:00 AM - Disembark to explore a local guava and hog-plum orchard, tasting freshly plucked organic fruits.',
      '12:30 PM - Enjoy a local Barisali lunch cooked with fresh river fish and home-grown coconut milk curry.',
      '03:00 PM - Cruise through water lily lakes (Shapla Beel) and return to Barisal city.'
    ],
    groupSize: 10,
    season: 'July to September (Guava Season)'
  },
  {
    id: 't-saj-1',
    name: 'Sajek Valley Sunrise & Cloud Chasing',
    location: 'Sajek Valley, Rangamati',
    duration: '2 Days',
    price: 80,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      'Day 1: Drive up the cloud-shrouded green hills of Rangamati in a 4x4 Chander Gari. Reach Sajek Valley, check-in, and stroll along Ruiluipara tribal village. Enjoy a panoramic bonfire dinner.',
      'Day 2: Rise at 05:00 AM to watch the stunning golden sunrise at Konglak Para, the highest peak in Sajek. Watch sea-like white cloud waves float under your feet, and explore local bamboo bamboo-shoot culinary arts.'
    ],
    groupSize: 12,
    season: 'Year-Round'
  },
  {
    id: 't-kap-1',
    name: 'Kaptai Lake Cruise & Rajban Vihara',
    location: 'Rangamati Hill District',
    duration: '1 Day',
    price: 38,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      '08:30 AM - Board a premium double-deck boat at Rangamati reserve bazar pier.',
      '09:45 AM - Cruise across the gorgeous Kaptai Lake, flanked by lofty green mountains on all sides.',
      '11:00 AM - Visit the monumental Rajban Vihara Buddhist monastery, meeting local monks and learning historical practices.',
      '01:00 PM - Boat stopover at a tribal lakeside cottage for local lunch served in traditional banana leaves.',
      '03:00 PM - Swim in the cool waters of Shuvolong Waterfall and enjoy a quiet sunset boat cruise back.'
    ],
    groupSize: 15,
    season: 'Year-Round'
  },
  {
    id: 't-kua-1',
    name: 'Kuakata Beach Sunset & Mangrove Safari',
    location: 'Kuakata, Patuakhali',
    duration: '2 Days',
    price: 65,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1500627869374-13cd993b1115?auto=format&fit=crop&w=800&q=80',
    itinerary: [
      'Day 1: Walk along the 18km long sandy beach of Kuakata. Visit the ancient Buddhist temple containing a colossal 100-year-old statue. Watch the gorgeous sun set directly into the sea from the beach.',
      'Day 2: Early morning boat cruise to Fatrar Chor, a dense mangrove forest considered the sister-part of Sundarbans. Discover local wildlife and bird species, followed by fresh lobster dinner.'
    ],
    groupSize: 8,
    season: 'Year-Round'
  }
];

export const BUSES: Bus[] = [
  {
    id: 'b-cxb-greenline',
    operator: 'Green Line Travels',
    busType: 'AC Sleeper',
    from: 'Dhaka (Rajarbagh)',
    to: "Cox's Bazar",
    price: 25,
    departureTime: '10:00 PM',
    arrivalTime: '07:30 AM',
    duration: '9h 30m',
    seatsAvailable: 12,
    startingPoint: 'Rajarbagh Terminal, Dhaka',
    droppingPoint: 'Kolahat Crossing, Cox\'s Bazar',
    rating: 4.8
  },
  {
    id: 'b-cxb-shohag',
    operator: 'Shohag Travels',
    busType: 'AC Business',
    from: 'Dhaka (Malibagh)',
    to: "Cox's Bazar",
    price: 22,
    departureTime: '11:15 PM',
    arrivalTime: '08:45 AM',
    duration: '9h 30m',
    seatsAvailable: 16,
    startingPoint: 'Malibagh Terminal, Dhaka',
    droppingPoint: 'Sugandha Beach Point, Cox\'s Bazar',
    rating: 4.7
  },
  {
    id: 'b-cxb-saintmartin',
    operator: 'Saintmartin Travels',
    busType: 'AC Sleeper',
    from: 'Dhaka (Arambagh)',
    to: "Cox's Bazar",
    price: 28,
    departureTime: '09:30 PM',
    arrivalTime: '06:45 AM',
    duration: '9h 15m',
    seatsAvailable: 8,
    startingPoint: 'Arambagh Counter, Dhaka',
    droppingPoint: 'Main Beach Road, Cox\'s Bazar',
    rating: 4.9
  },
  {
    id: 'b-syl-greenline',
    operator: 'Green Line Travels',
    busType: 'AC Business',
    from: 'Dhaka (Rajarbagh)',
    to: 'Sylhet',
    price: 15,
    departureTime: '08:00 AM',
    arrivalTime: '01:30 PM',
    duration: '5h 30m',
    seatsAvailable: 22,
    startingPoint: 'Rajarbagh Counter, Dhaka',
    droppingPoint: 'Kadamtali Bus Terminal, Sylhet',
    rating: 4.6
  },
  {
    id: 'b-syl-ena',
    operator: 'Ena Transport',
    busType: 'Double Decker',
    from: 'Dhaka (Mohakhali)',
    to: 'Sylhet',
    price: 13,
    departureTime: '11:00 AM',
    arrivalTime: '04:45 PM',
    duration: '5h 45m',
    seatsAvailable: 34,
    startingPoint: 'Mohakhali Bus Terminal, Dhaka',
    droppingPoint: 'Sylhet Bypass Counter',
    rating: 4.4
  },
  {
    id: 'b-saj-shyamoli',
    operator: 'Shyamoli Enterprise',
    busType: 'Non-AC Deluxe',
    from: 'Dhaka (Kalyanpur)',
    to: 'Sajek',
    price: 11,
    departureTime: '10:30 PM',
    arrivalTime: '06:00 AM',
    duration: '7h 30m',
    seatsAvailable: 28,
    startingPoint: 'Kalyanpur Counter, Dhaka',
    droppingPoint: 'Khagrachari Bus Stand (Sajek Jeep Stand)',
    rating: 4.3
  },
  {
    id: 'b-sun-hanif',
    operator: 'Hanif Enterprise',
    busType: 'AC Business',
    from: 'Dhaka (Gabtoli)',
    to: 'Sundarbans',
    price: 14,
    departureTime: '07:30 AM',
    arrivalTime: '01:00 PM',
    duration: '5h 30m',
    seatsAvailable: 19,
    startingPoint: 'Gabtoli Bus Terminal, Dhaka',
    droppingPoint: 'Royal Mor Counter, Khulna',
    rating: 4.5
  },
  {
    id: 'b-kua-hanif',
    operator: 'Hanif Enterprise',
    busType: 'AC Sleeper',
    from: 'Dhaka (Gabtoli)',
    to: 'Kuakata',
    price: 18,
    departureTime: '09:00 PM',
    arrivalTime: '05:30 AM',
    duration: '8h 30m',
    seatsAvailable: 14,
    startingPoint: 'Gabtoli Counter, Dhaka',
    droppingPoint: 'Kuakata Beach Counter',
    rating: 4.6
  }
];

