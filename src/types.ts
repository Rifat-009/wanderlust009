export interface Hotel {
  id: string;
  name: string;
  location: string;
  country: 'Bangladesh' | 'International';
  pricePerNight: number;
  rating: number;
  stars: number;
  images: string[];
  amenities: string[];
  coordinates: { x: number; y: number }; // percentage based coordinates for custom map
  description: string;
  roomsAvailable: number;
  latitude: number;
  longitude: number;
}

export interface Flight {
  id: string;
  airline: string;
  logo: string;
  from: string;
  to: string;
  price: number;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  classType: 'Economy' | 'Business' | 'First';
  availability: number;
}

export interface Tour {
  id: string;
  name: string;
  location: string;
  duration: string;
  price: number;
  rating: number;
  image: string;
  images?: string[];
  itinerary: string[];
  groupSize: number;
  season: string;
}

export interface Booking {
  id: string;
  type: 'hotel' | 'flight' | 'tour' | 'bus';
  itemId: string;
  title: string;
  amount: number;
  startDate: string;
  endDate?: string;
  guests: number;
  details: string;
  status: 'confirmed' | 'pending';
  bookedAt: string;
}

export interface Notification {
  id: string;
  text: string;
  type: 'urgent' | 'info' | 'success';
  timestamp: string;
}

export interface SearchFilters {
  destination: string;
  dateRange: { start: string; end: string };
  guests: number;
  priceMin: number;
  priceMax: number;
  starRating: number[];
  amenities: string[];
  region: 'all' | 'bangladesh' | 'international';
  sortBy: 'popularity' | 'priceAsc' | 'priceDesc' | 'rating';
}

export interface ItineraryRequest {
  destination: string;
  days: number;
  budget: 'budget' | 'moderate' | 'luxury';
  style: 'relaxation' | 'adventure' | 'cultural' | 'family' | 'romantic';
  notes?: string;
}

export interface ItineraryResponse {
  title: string;
  summary: string;
  estimatedCost: string;
  highlights: string[];
  days: {
    day: number;
    theme: string;
    activities: {
      time: string;
      title: string;
      description: string;
      location?: string;
    }[];
  }[];
  hotelSuggestions: {
    name: string;
    priceRange: string;
    whyRecommend: string;
  }[];
  tips: string[];
}

export interface Bus {
  id: string;
  operator: string;
  busType: 'AC Sleeper' | 'AC Business' | 'Non-AC Deluxe' | 'Double Decker';
  from: string;
  to: string;
  price: number; // in USD (will convert to BDT dynamically)
  departureTime: string;
  arrivalTime: string;
  duration: string;
  seatsAvailable: number;
  startingPoint: string;
  droppingPoint: string;
  rating: number;
}

