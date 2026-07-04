import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Map, Sparkles, Calendar, BookOpen, Search, MapPin, 
  ChevronRight, Star, Heart, ArrowRight, ShieldCheck, Ticket, 
  TrendingUp, Users, RefreshCw, AlertTriangle, Maximize2,
  Facebook, Linkedin, Instagram, Github, Mail, Globe, MessageCircle,
  Share2, Bus as BusIcon
} from 'lucide-react';
import Navbar from './components/Navbar';
import BookingEngine from './components/BookingEngine';
import InteractiveMap from './components/InteractiveMap';
import AiTravelAdvisor from './components/AiTravelAdvisor';
import BookingModal from './components/BookingModal';
import CuratorDesk from './components/CuratorDesk';
import WeatherForecastWidget from './components/WeatherForecastWidget';
import CurrencyTicker from './components/CurrencyTicker';
import ReviewsDrawer from './components/ReviewsDrawer';
import GeniusLoyaltyBar from './components/GeniusLoyaltyBar';
import TripTimeline from './components/TripTimeline';
import LightboxGallery from './components/LightboxGallery';
import TourPlanDashboard from './components/TourPlanDashboard';
import { HOTELS, FLIGHTS, TOURS, BUSES } from './data/destinations';
import { Hotel, Flight, Tour, Bus, Booking, Notification, SearchFilters } from './types';
import { fetchLiveRates, formatPricing, CurrencyRates } from './lib/api';

// Ambient Notification alerts generator
const MOCK_ALERTS = [
  "Only 2 rooms left at Sayeman Beach Resort, Cox's Bazar!",
  "Price drop: Dhaka to Paris flights reduced by 15% for next week.",
  "Warning: Monsoon mist approaching Sajek Valley. Reserve cottages now for cozy cloud watching.",
  "Maldives Overwater Bungalow allocation is at 95% capacity for this month.",
  "Exclusive deal: Sreemangal tea estate tour includes private standard tea tasting session.",
  "A luxury villa just opened up at Soneva Jani, Maldives! Exclusive vacancy.",
  "Biman Bangladesh Airlines flight to Cox's Bazar has only 3 seats left at ৳5,300!"
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'map' | 'bookings'>('explore');
  const [showAiAdvisor, setShowAiAdvisor] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'TRIP-742918',
      type: 'flight',
      itemId: 'f-dac-cxb-1',
      title: 'Biman Bangladesh Flight (DAC to CXB)',
      amount: 45,
      startDate: 'Jul 15, 2026',
      guests: 1,
      details: 'Direct Flight Corridor • (Economy Comfort Row 12A)',
      status: 'confirmed',
      bookedAt: '07/01/2026'
    },
    {
      id: 'TRIP-182745',
      type: 'hotel',
      itemId: 'h-cox-1',
      title: 'Sayeman Beach Resort',
      amount: 120,
      startDate: 'Jul 16, 2026',
      guests: 1,
      details: '3 Nights Ocean View Premium Suite • Includes Buffet Breakfast',
      status: 'confirmed',
      bookedAt: '07/01/2026'
    },
    {
      id: 'TRIP-931024',
      type: 'tour',
      itemId: 't-cxb-1',
      title: 'Sunset Marine Drive Cruising',
      amount: 35,
      startDate: 'Jul 17, 2026',
      guests: 1,
      details: 'All-Inclusive Guided Expedition Trail • Traditional open jeep Marine Drive cruise',
      status: 'confirmed',
      bookedAt: '07/02/2026'
    }
  ]);
  
  // Preferred currency & API exchange rates state
  const [currency, setCurrency] = useState<'USD' | 'BDT' | 'EUR'>('BDT');
  const [rates, setRates] = useState<CurrencyRates>({ USD: 1.0, BDT: 118.25, EUR: 0.92 });

  // Fetch Live Currency Rates from Frankfurter on mount
  useEffect(() => {
    fetchLiveRates().then(retrievedRates => {
      setRates(retrievedRates);
      const ratesNotif: Notification = {
        id: 'n-rates',
        text: `Live currency conversions loaded! US Dollar, Euro, and Bangladeshi Taka rates are fully synced.`,
        type: 'info',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setNotifications(prev => [ratesNotif, ...prev]);
    }).catch(err => {
      console.warn("Could not load currency, using high-fidelity fallback.", err);
    });
  }, []);

  // Selection states
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [reviewsHotel, setReviewsHotel] = useState<Hotel | null>(null);
  const [activeCheckoutItem, setActiveCheckoutItem] = useState<{ item: Hotel | Flight | Tour; type: 'hotel' | 'flight' | 'tour' } | null>(null);
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxData, setLightboxData] = useState<{
    title: string;
    location: string;
    rating: number;
    description: string;
    images: string[];
    initialIndex?: number;
    metaDetails?: {
      stars?: number;
      duration?: string;
      groupSize?: number;
      season?: string;
      priceLabel?: string;
    };
  } | null>(null);

  const openHotelLightbox = (hotel: Hotel, imgIndex: number = 0) => {
    setLightboxData({
      title: hotel.name,
      location: hotel.location,
      rating: hotel.rating,
      description: hotel.description,
      images: hotel.images && hotel.images.length > 0 ? hotel.images : [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
      ],
      initialIndex: imgIndex,
      metaDetails: {
        stars: hotel.stars,
        priceLabel: `$${hotel.pricePerNight} / night`,
        season: 'Available Year-Round'
      }
    });
    setLightboxOpen(true);
  };

  const openTourLightbox = (tour: Tour, imgIndex: number = 0) => {
    const fallbackTourImages = [
      tour.image,
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    ];

    setLightboxData({
      title: tour.name,
      location: tour.location,
      rating: tour.rating,
      description: `${tour.duration} guided expedition trail through ${tour.location}. Suited for groups up to ${tour.groupSize} travelers. Best experienced during ${tour.season}.`,
      images: tour.images && tour.images.length > 0 ? tour.images : fallbackTourImages,
      initialIndex: imgIndex,
      metaDetails: {
        duration: tour.duration,
        groupSize: tour.groupSize,
        season: tour.season,
        priceLabel: `$${tour.price} / traveler`
      }
    });
    setLightboxOpen(true);
  };
  
  // Visible counts for Load More support in each category
  const [visibleHotels, setVisibleHotels] = useState(4);
  const [visibleFlights, setVisibleFlights] = useState(4);
  const [visibleTours, setVisibleTours] = useState(3);
  const [visibleBuses, setVisibleBuses] = useState(4);
  
  // Search state filters
  const [filters, setFilters] = useState<SearchFilters>({
    destination: '',
    dateRange: { start: '', end: '' },
    guests: 1,
    priceMin: 0,
    priceMax: 1000,
    starRating: [],
    amenities: [],
    region: 'all',
    sortBy: 'popularity'
  });

  const addSystemNotification = (text: string, type: 'info' | 'urgent' | 'success' = 'info') => {
    const newNotif: Notification = {
      id: `n-notif-${Date.now()}`,
      text,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 4)]);
  };

  const handleShare = async (title: string, itemId: string, text: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?item=${itemId}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: shareUrl,
        });
        addSystemNotification(`Shared "${title}" successfully!`, 'success');
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          navigator.clipboard.writeText(shareUrl);
          addSystemNotification(`"${title}" link copied to clipboard! Share with friends.`, 'success');
        }
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      addSystemNotification(`"${title}" link copied to clipboard! Share with friends.`, 'success');
    }
  };

  // Load sample dynamic notifications periodically to represent real-time changes
  useEffect(() => {
    // Initial welcome alert
    const firstNotif: Notification = {
      id: 'n-init',
      text: "Welcome to Wanderlust. Fully integrated server-side AI Curation is live.",
      type: 'info',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications([firstNotif]);

    const interval = setInterval(() => {
      const randomText = MOCK_ALERTS[Math.floor(Math.random() * MOCK_ALERTS.length)];
      const newNotif: Notification = {
        id: `n-${Date.now()}`,
        text: randomText,
        type: randomText.includes('Only') || randomText.includes('capacity') || randomText.includes('Warning') ? 'urgent' : 'info',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setNotifications(prev => [newNotif, ...prev.slice(0, 4)]);
    }, 15000); // trigger every 15s

    const handleAddNotif = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        addSystemNotification(customEvent.detail.text, customEvent.detail.type || 'info');
      }
    };
    window.addEventListener('add_notification', handleAddNotif);

    return () => {
      clearInterval(interval);
      window.removeEventListener('add_notification', handleAddNotif);
    };
  }, []);

  const handleSearch = (newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    
    // Add custom success notification
    const successNotif: Notification = {
      id: `n-${Date.now()}`,
      text: `Successfully locked & secured ${newBooking.title}! Reference ${newBooking.id} added.`,
      type: 'success',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [successNotif, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  // Filter Hotels matching advanced search parameters
  const filteredHotels = HOTELS.filter(hotel => {
    // Destination filter
    if (filters.destination && !hotel.name.toLowerCase().includes(filters.destination.toLowerCase()) && !hotel.location.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false;
    }
    // Region filter
    if (filters.region !== 'all') {
      const isBd = hotel.country === 'Bangladesh';
      if (filters.region === 'bangladesh' && !isBd) return false;
      if (filters.region === 'international' && isBd) return false;
    }
    // Price filter
    if (hotel.pricePerNight < filters.priceMin || hotel.pricePerNight > filters.priceMax) {
      return false;
    }
    // Star Rating
    if (filters.starRating.length > 0 && !filters.starRating.includes(hotel.stars)) {
      return false;
    }
    // Amenities
    if (filters.amenities.length > 0) {
      const hasAll = filters.amenities.every(amenity => hotel.amenities.includes(amenity));
      if (!hasAll) return false;
    }
    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'priceAsc') return a.pricePerNight - b.pricePerNight;
    if (filters.sortBy === 'priceDesc') return b.pricePerNight - a.pricePerNight;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    return b.rating - a.rating; // default popularity to top rating
  });

  // Filter Flights matching advanced search parameters
  const filteredFlights = FLIGHTS.filter(flight => {
    if (filters.destination && !flight.to.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false;
    }
    if (filters.region !== 'all') {
      const isDomestic = flight.to.includes('CXB') || flight.to.includes('ZYL');
      if (filters.region === 'bangladesh' && !isDomestic) return false;
      if (filters.region === 'international' && isDomestic) return false;
    }
    return true;
  });

  // Filter Tours matching advanced search parameters
  const filteredTours = TOURS.filter(tour => {
    if (filters.destination && !tour.name.toLowerCase().includes(filters.destination.toLowerCase()) && !tour.location.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false;
    }
    if (filters.region !== 'all') {
      const isBd = tour.location.includes('Bangladesh') || tour.location.includes('Sundarbans') || tour.location.includes('Sylhet');
      if (filters.region === 'bangladesh' && !isBd) return false;
      if (filters.region === 'international' && isBd) return false;
    }
    return true;
  });

  // Filter Buses matching advanced search parameters
  const filteredBuses = BUSES.filter(bus => {
    if (filters.destination) {
      const dest = filters.destination.toLowerCase();
      const matchTo = bus.to.toLowerCase().includes(dest) || bus.droppingPoint.toLowerCase().includes(dest);
      const matchFrom = bus.from.toLowerCase().includes(dest) || bus.startingPoint.toLowerCase().includes(dest);
      if (!matchTo && !matchFrom) return false;
    }
    return true;
  });

  // Direct checkout trigger from AI tool
  const handleAiBookDirectly = (hotelName: string) => {
    const matched = HOTELS.find(h => h.name.toLowerCase().includes(hotelName.toLowerCase()));
    if (matched) {
      setActiveCheckoutItem({ item: matched, type: 'hotel' });
      setShowAiAdvisor(false);
    } else {
      // Find default
      setActiveCheckoutItem({ item: HOTELS[0], type: 'hotel' });
      setShowAiAdvisor(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06090e] text-gray-100 flex flex-col font-sans selection:bg-teal-500 selection:text-gray-900">
      
      {/* Navigation Header */}
      <Navbar 
        onNavClick={(tab) => {
          if (tab === 'ai-planner') {
            setShowAiAdvisor(true);
          } else {
            setActiveTab(tab as any);
          }
        }}
        activeTab={activeTab}
        notifications={notifications}
        bookings={bookings}
        onOpenAiPlanner={() => setShowAiAdvisor(true)}
        clearNotifications={clearNotifications}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <AnimatePresence>
        {activeTab === 'explore' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            {/* Immersive Editorial Hero Background matching "The Great Outdoors" in prompt image */}
            <div className="relative h-[85vh] flex flex-col justify-center items-center text-center overflow-hidden">
              {/* Background Luxury Scenic Picture */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-105"
                style={{ 
                  backgroundImage: `linear-gradient(to bottom, rgba(12, 16, 23, 0.4), rgba(6, 9, 14, 1)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')` 
                }}
              />
              
              {/* Overlay styling elements */}
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0c1017]/80 to-transparent pointer-events-none" />

              <div className="relative z-10 max-w-4xl px-6 space-y-6">
                <span className="text-teal-400 text-xs font-bold uppercase tracking-[0.4em] block animate-fade-in">
                  Wander often. Wonder always.
                </span>
                
                {/* Big Displays Display Serif */}
                <h1 className="font-serif text-5xl md:text-7xl text-white tracking-tight leading-none">
                  The Great Outdoors
                </h1>
                
                <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-serif italic">
                  Immerse yourself deep in the ancient mangrove canopy of the Sundarbans, watch golden sunsets on the unbroken beaches of Cox's Bazar, or float above the clouds in Sajek Valley.
                </p>

                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button 
                    onClick={() => {
                      // Focus search
                      const el = document.getElementById('search-grid');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-white hover:bg-teal-400 hover:text-gray-950 text-gray-900 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-xl transition-all"
                  >
                    Lock Accommodations
                  </button>
                  <button 
                    onClick={() => setShowAiAdvisor(true)}
                    className="bg-[#121824]/80 hover:bg-[#1a2335] text-teal-400 border border-teal-500/20 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-xl transition-all flex items-center space-x-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>AI Trip Architect</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Responsive Interactive Booking engine anchor */}
            <div id="search-grid" className="relative pb-16 bg-[#06090e]">
              <BookingEngine 
                onSearch={handleSearch}
                filters={filters}
              />
            </div>

            {/* Genius Loyalty Program Status */}
            <GeniusLoyaltyBar bookingsCount={bookings.length} />

            {/* Interactive Destination Map section embedded directly in Home feed */}
            <section className="max-w-7xl mx-auto px-6 pb-20 w-full space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold">Interactive Cartography</span>
                  <h2 className="font-serif text-2xl text-white tracking-wide mt-1">Odyssey Corridors</h2>
                </div>
                <button 
                  onClick={() => setActiveTab('map')}
                  className="text-xs uppercase tracking-wider text-gray-400 hover:text-white flex items-center space-x-1"
                >
                  <span>Expand Map Controls</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <InteractiveMap 
                hotels={HOTELS}
                onSelectHotel={setSelectedHotel}
                selectedHotel={selectedHotel}
                onBookHotel={(hotel) => setActiveCheckoutItem({ item: hotel, type: 'hotel' })}
                currency={currency}
                rates={rates}
              />
            </section>

            {/* Bento-style Curated destinations */}
            <section className="max-w-7xl mx-auto px-6 pb-24 w-full space-y-12">
              
              {/* Live Currency Ticker Widget */}
              <CurrencyTicker 
                rates={rates}
                currency={currency}
                onCurrencyChange={setCurrency}
              />

              {/* Section Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-800/60 pb-6 gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold">Premium Curated Portals</span>
                  <h3 className="font-serif text-3xl text-white tracking-wide mt-1">Curated Escapes</h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    Featuring premier hotel suites, domestic coastal flight paths, and all-inclusive adventure trails.
                  </p>
                </div>
                
                {/* Region filter badges */}
                <div className="flex items-center space-x-2 bg-gray-900 border border-gray-800/80 p-1 rounded-xl">
                  {[
                    { id: 'all', label: 'All spots' },
                    { id: 'bangladesh', label: 'Bangladesh Treasures' },
                    { id: 'international', label: 'International Wonders' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => handleSearch({ region: tab.id as any })}
                      className={`text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-all ${
                        filters.region === tab.id
                          ? 'bg-teal-500 text-gray-950 font-bold shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid lists */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Luxury Hotels Column */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-gray-400">Featured Hospitality ({filteredHotels.length})</h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredHotels.slice(0, visibleHotels).map((hotel) => {
                      // Calculate Genius tier values
                      const bCount = bookings.length;
                      const gLevel = bCount === 0 ? 1 : bCount <= 2 ? 2 : 3;
                      const gPercent = gLevel === 1 ? 10 : gLevel === 2 ? 15 : 20;
                      const originalPrice = hotel.pricePerNight;
                      const discountedPrice = Math.round(originalPrice * (1 - gPercent / 100));

                      // Rating adjectives similar to booking.com
                      const getAdjective = (rating: number) => {
                        if (rating >= 4.8) return 'Exceptional';
                        if (rating >= 4.5) return 'Wonderful';
                        if (rating >= 4.2) return 'Very Good';
                        return 'Good';
                      };

                      // Stable mock reviews count
                      const reviewsCount = Math.abs(hotel.name.length * 17) + 54;
                      // Rooms remaining
                      const roomsLeft = Math.abs(hotel.name.length % 3) + 1;

                      return (
                        <motion.div
                          key={hotel.id}
                          layoutId={`hotel-card-${hotel.id}`}
                          className="bg-[#0e1320] border border-gray-800/80 rounded-2xl overflow-hidden shadow-lg group hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div 
                            className="relative aspect-video overflow-hidden group/img cursor-zoom-in"
                            onClick={() => openHotelLightbox(hotel, 0)}
                          >
                            <img 
                              src={hotel.images[0]} 
                              alt={hotel.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent pointer-events-none" />
                            
                            {/* Beautiful hover action overlay */}
                            <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <span className="bg-black/80 border border-gray-700/80 rounded-xl px-4 py-2.5 text-[10px] uppercase tracking-wider font-bold text-teal-400 flex items-center space-x-2 backdrop-blur-sm transform translate-y-2 group-hover/img:translate-y-0 transition-all duration-300">
                                <Maximize2 className="h-3.5 w-3.5" />
                                <span>View Gallery ({hotel.images?.length || 1})</span>
                              </span>
                            </div>

                            {/* Urgent rooms banner */}
                            <span className="absolute top-3 left-3 bg-red-600 text-white text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md shadow-md animate-pulse">
                              Only {roomsLeft} left!
                            </span>

                            <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wider bg-[#003b95] text-white px-2.5 py-1 rounded-full font-bold shadow-md">
                              {hotel.location}
                            </span>
                          </div>

                          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-2">
                              <div className="flex justify-between items-start gap-2">
                                <h5 className="font-serif text-base text-white tracking-wide leading-snug group-hover:text-blue-400 transition-colors">{hotel.name}</h5>
                                
                                {/* Booking.com Styled Rating Badge */}
                                <div className="flex items-center space-x-2 shrink-0">
                                  <div className="flex flex-col text-right">
                                    <span className="text-[10px] font-bold text-blue-400 leading-none">{getAdjective(hotel.rating)}</span>
                                    <span className="text-[8px] text-gray-500 font-mono">{reviewsCount} reviews</span>
                                  </div>
                                  <div className="bg-[#003b95] text-white font-bold text-[11px] h-7 w-7 rounded-lg flex items-center justify-center shadow border border-blue-500/20">
                                    {hotel.rating.toFixed(1)}
                                  </div>
                                </div>
                              </div>
                              <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{hotel.description}</p>
                            </div>

                            {/* Booking.com badges */}
                            <div className="space-y-1.5 pt-1">
                              <div className="flex flex-wrap gap-1.5">
                                <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                                  ✓ Free cancellation
                                </span>
                                <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                                  ✓ No prepayment needed
                                </span>
                                <span className="text-[9px] font-semibold text-yellow-400 bg-yellow-500/5 border border-yellow-500/10 px-2 py-0.5 rounded">
                                  ✓ Genius Deal
                                </span>
                              </div>
                            </div>

                            {/* Weather Forecast Widget */}
                            <WeatherForecastWidget 
                              lat={hotel.latitude || 23.6850} 
                              lon={hotel.longitude || 90.3563} 
                              locationName={hotel.name} 
                            />

                            {/* Amenities */}
                            <div className="flex flex-wrap gap-1">
                              {hotel.amenities.slice(0, 3).map((am, idx) => (
                                <span key={idx} className="text-[9px] uppercase tracking-wider text-gray-500 bg-gray-950 border border-gray-800 px-2 py-0.5 rounded">
                                  {am}
                                </span>
                              ))}
                            </div>

                            {/* Price & Booking trigger */}
                            <div className="pt-4 border-t border-gray-800/60 flex items-center justify-between">
                              <div className="space-y-0.5">
                                <span className="text-[9px] text-gray-500 block uppercase tracking-wider">3 nights, {filters.guests} adult{filters.guests > 1 ? 's' : ''}</span>
                                <div className="flex items-baseline space-x-1.5">
                                  <span className="text-xs text-gray-500 line-through font-mono">
                                    {formatPricing(originalPrice, currency, rates)}
                                  </span>
                                  <span className="text-base font-bold text-yellow-400 font-mono">
                                    {formatPricing(discountedPrice, currency, rates)}
                                  </span>
                                  <span className="text-[9px] text-gray-400 font-normal">/ night</span>
                                </div>
                                <span className="text-[8px] text-emerald-500 font-semibold block">Includes taxes & charges</span>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => handleShare(hotel.name, hotel.id, `Check out this gorgeous luxury stay: ${hotel.name} in ${hotel.location} starting from only ${formatPricing(discountedPrice, currency, rates)} per night!`)}
                                  className="p-2.5 rounded-lg border border-gray-800 bg-[#070b13] hover:bg-gray-850 text-gray-400 hover:text-white transition-colors"
                                  title="Share luxury stay"
                                >
                                  <Share2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => setReviewsHotel(hotel)}
                                  className="text-[10px] uppercase tracking-wider text-blue-400 hover:text-blue-300 px-2.5 py-2 rounded-lg border border-blue-500/20 bg-blue-500/5"
                                >
                                  Reviews
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedHotel(hotel);
                                    setActiveTab('map');
                                    window.scrollTo({ top: 300, behavior: 'smooth' });
                                  }}
                                  className="text-[10px] uppercase tracking-wider text-gray-400 hover:text-white px-2.5 py-2 rounded-lg border border-gray-800"
                                >
                                  Map
                                </button>
                                <button
                                  onClick={() => setActiveCheckoutItem({ item: hotel, type: 'hotel' })}
                                  className="bg-yellow-400 hover:bg-yellow-300 text-gray-950 text-[10px] uppercase font-bold tracking-widest px-3 py-2.5 rounded-lg transition-colors"
                                >
                                  Book
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                    {filteredHotels.length === 0 && (
                      <div className="col-span-2 p-12 text-center border border-dashed border-gray-800 rounded-2xl text-gray-500">
                        No hotels match your advanced filter combinations. Try adjusting price bounds.
                      </div>
                    )}
                  </div>

                  {filteredHotels.length > visibleHotels && (
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => setVisibleHotels(prev => prev + 4)}
                        className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-bold border border-teal-500/30 text-teal-400 hover:text-white hover:bg-teal-500/10 px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-teal-950/20"
                      >
                        <RefreshCw className="h-3.5 w-3.5 animate-spin-slow text-teal-400" />
                        <span>Load More Hotels</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Flights, Buses & Tours Sidebar Columns */}
                <div className="lg:col-span-4 space-y-8">
                  
                  {/* Flight Corridor Allocations */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-gray-400">Domestic Flight Corridors</h4>
                    <div className="space-y-3">
                      {filteredFlights.slice(0, visibleFlights).map((flight) => (
                        <div key={flight.id} className="p-4 bg-[#0e1320] border border-gray-800/80 rounded-xl space-y-3 hover:border-teal-500/20 transition-colors">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{flight.logo}</span>
                              <div>
                                <h6 className="text-xs font-semibold text-white">{flight.airline}</h6>
                                <span className="text-[9px] uppercase tracking-wider text-gray-500">{flight.classType} Class</span>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-teal-400">{formatPricing(flight.price, currency, rates)}</span>
                          </div>

                          <div className="grid grid-cols-3 gap-2 items-center text-center">
                            <div className="text-left">
                              <span className="text-[10px] font-bold text-gray-300">{flight.from.split(' ')[0]}</span>
                              <span className="text-[9px] text-gray-500 block">{flight.departureTime}</span>
                            </div>
                            <div className="relative flex flex-col items-center">
                              <span className="text-[8px] text-gray-600 block">{flight.duration}</span>
                              <div className="h-0.5 w-full bg-gray-800 my-1 relative">
                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-teal-400" />
                              </div>
                              <span className="text-[8px] text-teal-500 font-bold uppercase tracking-wider">Direct</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-bold text-gray-300">{flight.to.split(' ')[0]}</span>
                              <span className="text-[9px] text-gray-500 block">{flight.arrivalTime}</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-gray-800/40 flex justify-between items-center">
                            <span className="text-[9px] text-amber-500 font-medium">Only {flight.availability} seats left</span>
                            <div className="flex items-center space-x-1.5">
                              <button
                                onClick={() => handleShare(flight.airline, flight.id, `Book dynamic flight corridors on ${flight.airline} from ${flight.from} to ${flight.to} for only ${formatPricing(flight.price, currency, rates)}!`)}
                                className="h-7 w-7 rounded border border-gray-800 bg-gray-950 hover:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow"
                                title="Share flight schedule"
                              >
                                <Share2 className="h-3 w-3" />
                              </button>
                              <button 
                                onClick={() => setActiveCheckoutItem({ item: flight, type: 'flight' })}
                                className="text-[9px] uppercase tracking-wider text-teal-400 font-semibold hover:underline"
                              >
                                Lock seat →
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {filteredFlights.length > visibleFlights && (
                      <button
                        onClick={() => setVisibleFlights(prev => prev + 4)}
                        className="w-full text-center text-[10px] uppercase font-bold tracking-widest border border-gray-800 hover:border-teal-500/30 text-teal-400 hover:bg-teal-500/5 py-2.5 rounded-xl transition-all"
                      >
                        More Flights (+{filteredFlights.length - visibleFlights})
                      </button>
                    )}
                  </div>

                  {/* Premium Bus Coaches */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-gray-400">Premium Bus Coaches</h4>
                    <div className="space-y-3">
                      {filteredBuses.slice(0, visibleBuses).map((bus) => (
                        <div key={bus.id} className="p-4 bg-[#0e1320] border border-gray-800/80 rounded-xl space-y-3 hover:border-teal-500/20 transition-colors">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">🚌</span>
                              <div>
                                <h6 className="text-xs font-semibold text-white">{bus.operator}</h6>
                                <span className="text-[9px] uppercase tracking-wider text-teal-400 bg-teal-500/5 px-2 py-0.5 rounded border border-teal-500/10 inline-block mt-0.5">{bus.busType}</span>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-teal-400 font-mono">{formatPricing(bus.price, currency, rates)}</span>
                          </div>

                          <div className="grid grid-cols-3 gap-2 items-center text-center">
                            <div className="text-left">
                              <span className="text-[10px] font-bold text-gray-300 block leading-tight">{bus.from}</span>
                              <span className="text-[9px] text-gray-500 block mt-0.5">{bus.departureTime}</span>
                              <span className="text-[8.5px] text-gray-600 block leading-tight mt-0.5">{bus.startingPoint}</span>
                            </div>
                            <div className="relative flex flex-col items-center">
                              <span className="text-[8px] text-gray-600 block">{bus.duration}</span>
                              <div className="h-0.5 w-full bg-gray-800 my-1 relative">
                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-teal-400" />
                              </div>
                              <span className="text-[8px] text-teal-500 font-bold uppercase tracking-wider">Highway</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-bold text-gray-300 block leading-tight">{bus.to}</span>
                              <span className="text-[9px] text-gray-500 block mt-0.5">{bus.arrivalTime}</span>
                              <span className="text-[8.5px] text-gray-600 block leading-tight mt-0.5">{bus.droppingPoint}</span>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-gray-800/40 flex justify-between items-center gap-2">
                            <span className="text-[9px] text-amber-500 font-semibold font-mono">Only {bus.seatsAvailable} seats left</span>
                            <div className="flex items-center space-x-1.5">
                              <button
                                onClick={() => handleShare(bus.operator, bus.id, `Book premium seats on ${bus.operator} (${bus.busType}) from ${bus.startingPoint} to ${bus.droppingPoint} for only ${formatPricing(bus.price, currency, rates)}!`)}
                                className="h-7 w-7 rounded border border-gray-800 bg-gray-950 hover:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow"
                                title="Share route details"
                              >
                                <Share2 className="h-3 w-3" />
                              </button>
                              <button 
                                onClick={() => setActiveCheckoutItem({ item: bus, type: 'bus' })}
                                className="bg-teal-500 hover:bg-teal-400 text-gray-950 text-[9px] uppercase font-bold tracking-widest px-3 py-1.5 rounded transition-all"
                              >
                                Book Ticket
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {filteredBuses.length === 0 && (
                        <div className="p-6 text-center border border-dashed border-gray-800 rounded-xl text-gray-500 text-xs">
                          No bus routes match your current destination filter.
                        </div>
                      )}
                    </div>

                    {filteredBuses.length > visibleBuses && (
                      <button
                        onClick={() => setVisibleBuses(prev => prev + 4)}
                        className="w-full text-center text-[10px] uppercase font-bold tracking-widest border border-gray-800 hover:border-teal-500/30 text-teal-400 hover:bg-teal-500/5 py-2 rounded-xl transition-all"
                      >
                        More Premium Coaches (+{filteredBuses.length - visibleBuses})
                      </button>
                    )}
                  </div>

                  {/* Guided Expedition Trails */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-gray-400">Curated Expeditions</h4>
                    <div className="space-y-3">
                      {filteredTours.slice(0, visibleTours).map((tour) => {
                        const coords = tour.id === 't-cxb-1' ? { lat: 21.4172, lon: 91.9794 }
                                     : tour.id === 't-sun-1' ? { lat: 21.9497, lon: 89.1833 }
                                     : tour.id === 't-syl-1' ? { lat: 24.3142, lon: 91.7315 }
                                     : { lat: 23.6850, lon: 90.3563 };
                        return (
                          <div key={tour.id} className="p-4 bg-[#0e1320] border border-gray-800/80 rounded-xl space-y-3 hover:border-teal-500/20 transition-colors">
                            <div 
                              className="relative h-24 w-full overflow-hidden rounded-lg group/tour-img cursor-zoom-in"
                              onClick={() => openTourLightbox(tour, 0)}
                            >
                              <img 
                                src={tour.image} 
                                alt={tour.name} 
                                className="w-full h-full object-cover animate-fade-in group-hover/tour-img:scale-110 transition-transform duration-500" 
                              />
                              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/tour-img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="bg-black/80 border border-gray-700/80 rounded-lg px-2.5 py-1 text-[8px] uppercase tracking-wider font-bold text-teal-400 flex items-center space-x-1.5 backdrop-blur-sm transform translate-y-1 group-hover/tour-img:translate-y-0 transition-all duration-300">
                                  <Maximize2 className="h-2.5 w-2.5" />
                                  <span>View Gallery ({tour.images?.length || 3})</span>
                                </span>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] uppercase tracking-wider text-teal-400 font-bold">{tour.duration} • Group of {tour.groupSize}</span>
                              <h6 className="text-xs font-serif font-semibold text-white leading-snug">{tour.name}</h6>
                              <span className="text-[10px] text-gray-500 block">{tour.location}</span>
                            </div>

                            <WeatherForecastWidget 
                              lat={coords.lat}
                              lon={coords.lon}
                              locationName={tour.name}
                            />

                            <div className="flex justify-between items-center pt-2 border-t border-gray-800/40">
                              <div>
                                <span className="text-[9px] text-gray-500 block uppercase">Expedition fee</span>
                                <span className="text-xs font-semibold text-white font-mono">{formatPricing(tour.price, currency, rates)} <span className="text-[10px] font-normal text-gray-500">/ traveler</span></span>
                              </div>
                              <div className="flex items-center space-x-1.5">
                                <button
                                  onClick={() => handleShare(tour.name, tour.id, `Check out this amazing guided expedition trail: ${tour.name}!`)}
                                  className="h-7 w-7 rounded border border-gray-800 bg-gray-950 hover:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow"
                                  title="Share tour details"
                                >
                                  <Share2 className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => setActiveCheckoutItem({ item: tour, type: 'tour' })}
                                  className="bg-teal-500 hover:bg-teal-400 text-gray-950 text-[9px] uppercase font-bold tracking-widest px-3.5 py-2 rounded"
                                >
                                  Join tour
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {filteredTours.length > visibleTours && (
                      <button
                        onClick={() => setVisibleTours(prev => prev + 3)}
                        className="w-full text-center text-[10px] uppercase font-bold tracking-widest border border-gray-800 hover:border-teal-500/30 text-teal-400 hover:bg-teal-500/5 py-2.5 rounded-xl transition-all"
                      >
                        More Tours (+{filteredTours.length - visibleTours})
                      </button>
                    )}
                  </div>

                </div>

              </div>

              {/* Comprehensive Tour & Plan Dashboard section */}
              <div className="max-w-7xl mx-auto px-6 py-6 w-full border-t border-gray-950 mt-12">
                <TourPlanDashboard />
              </div>

            </section>
          </motion.div>
        )}

        {/* INTERACTIVE MAP COMPONENT TAB */}
        {activeTab === 'map' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto px-6 py-12 w-full space-y-6 flex-1"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold">Comprehensive Cartography</span>
              <h2 className="font-serif text-3xl text-white tracking-wide mt-1">Interactive Air & Hotel Grids</h2>
              <p className="text-sm text-gray-400 max-w-2xl mt-1 leading-relaxed">
                Toggle between local Bangladesh scenic spots and global luxury hubs. Flight corridors map routes directly from Dhaka Hub with synchronized path previews.
              </p>
            </div>

            <InteractiveMap 
              hotels={HOTELS}
              onSelectHotel={setSelectedHotel}
              selectedHotel={selectedHotel}
              onBookHotel={(hotel) => setActiveCheckoutItem({ item: hotel, type: 'hotel' })}
              currency={currency}
              rates={rates}
            />
          </motion.div>
        )}

        {/* ACTIVE BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto px-6 py-12 w-full space-y-8 flex-1"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#003b95] bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded font-bold">
                Secured Ledger Journals
              </span>
              <h2 className="font-serif text-3xl text-white tracking-wide mt-1.5 font-semibold">Your Curated Journeys</h2>
              <p className="text-sm text-gray-400 mt-1">
                Real-time active itineraries, flight corridors, and booking details managed through decentralized cloud state.
              </p>
            </div>

            {bookings.length > 0 && (
              <TripTimeline bookings={bookings} currency={currency} rates={rates} />
            )}

            <div className="space-y-6">
              {bookings.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-gray-800 rounded-2xl space-y-4">
                  <Compass className="h-8 w-8 text-gray-600 mx-auto animate-spin-slow" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-gray-400">No active journeys found</h4>
                    <p className="text-xs text-gray-500 max-w-xs mx-auto">
                      Lock premium flights or use our server-side AI trip architect to curate high-end travel logs.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="bg-teal-500 text-gray-950 hover:bg-teal-400 text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    Start Wandering
                  </button>
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="bg-[#0e1320] border border-gray-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-[9px] font-mono bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded-full font-bold uppercase">
                          {b.id}
                        </span>
                        <span className="text-gray-600">•</span>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">{b.type}</span>
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="font-serif text-lg text-white leading-snug">{b.title}</h4>
                        <p className="text-xs text-gray-400 font-serif italic">{b.details}</p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-2">
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase block">Journey Start</span>
                          <span className="text-gray-300 font-medium">{b.startDate}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase block">Total Cost</span>
                          <span className="text-teal-400 font-semibold">{formatPricing(b.amount, currency, rates)}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase block">Party Count</span>
                          <span className="text-gray-300 font-medium">{b.guests} guest(s)</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase block">Status</span>
                          <span className="text-green-400 font-semibold flex items-center space-x-1 uppercase tracking-wider text-[10px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
                            <span>Confirmed</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Simulating boarding QR pass */}
                    <div className="shrink-0 flex flex-col items-center bg-white p-2.5 rounded-xl self-stretch md:self-auto justify-center">
                      <div className="h-20 w-20 border border-gray-200" 
                           style={{
                             backgroundImage: `repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)`,
                             backgroundSize: '10px 10px'
                           }}
                      />
                      <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mt-1.5">Boarding QR</span>
                    </div>

                    {/* Cancellation Trigger */}
                    <button
                      onClick={() => handleCancelBooking(b.id)}
                      className="text-[10px] uppercase tracking-wider text-red-500 hover:text-red-400 hover:underline shrink-0"
                    >
                      Cancel journey
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {/* CONCIERGE & SOCIAL HUB TAB */}
        {activeTab === 'contact' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto px-6 py-12 w-full space-y-6 flex-1 animate-fade-in"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-800/60 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold">Bespoke Guidance Desk</span>
                <h2 className="font-serif text-3xl text-white tracking-wide mt-1">International Concierge Hub</h2>
                <p className="text-sm text-gray-400 max-w-2xl mt-1 leading-relaxed">
                  Get directly in touch with Aryan Rifat for premium hotel rates, flight corridor vouchers, and custom travel blueprints.
                </p>
              </div>
            </div>

            <CuratorDesk onAddNotification={(notif) => setNotifications(prev => [notif, ...prev])} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="mt-auto bg-[#07090e] border-t border-gray-900 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo & Direct Channel Icons */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-serif font-bold text-teal-400 tracking-[0.25em] uppercase">WANDERLUST</span>
              <span className="text-[9px] bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded text-blue-400 font-mono">BD Hub</span>
            </div>
            
            {/* Matching Logo Links Only */}
            <div className="flex items-center gap-3">
              <a 
                href="https://wa.me/8801947653255?text=Hello%20Aryan!%20I%20am%20exploring%20Wanderlust."
                target="_blank" 
                rel="noopener noreferrer"
                title="WhatsApp Connect"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-green-500/50 hover:bg-green-500/10 flex items-center justify-center text-gray-400 hover:text-green-400 transition-all shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a 
                href="mailto:Aryanrifat1@gmail.com?subject=Wanderlust%20Travel%20Inquiry"
                title="Gmail Support"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-blue-500/50 hover:bg-blue-500/10 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all shadow-md"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a 
                href="https://rifat-009.github.io/Profile/"
                target="_blank" 
                rel="noopener noreferrer"
                title="Developer Portfolio"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-teal-500/50 hover:bg-teal-500/10 flex items-center justify-center text-gray-400 hover:text-teal-400 transition-all shadow-md"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a 
                href="https://www.linkedin.com/jobs/?skipRedirect=true&lipi=urn%3Ali%3Apage%3Ap_mwlite_my_network%3B20%2FZbiTIQ4uul9IN0kpJGA%3D%3D"
                target="_blank" 
                rel="noopener noreferrer"
                title="LinkedIn"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-blue-600/50 hover:bg-blue-600/10 flex items-center justify-center text-gray-400 hover:text-blue-500 transition-all shadow-md"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="https://www.facebook.com/share/17iGBRuHxW/?mibextid=wwXIfr"
                target="_blank" 
                rel="noopener noreferrer"
                title="Facebook"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-blue-700/50 hover:bg-blue-700/10 flex items-center justify-center text-gray-400 hover:text-blue-600 transition-all shadow-md"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="https://www.instagram.com/tawsif_tibro?igsh=MTlsMGlpN3Z2ZmxyZQ%3D%3D&utm_source=qr"
                target="_blank" 
                rel="noopener noreferrer"
                title="Instagram"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-pink-500/50 hover:bg-pink-500/10 flex items-center justify-center text-gray-400 hover:text-pink-400 transition-all shadow-md"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://github.com/Rifat-009"
                target="_blank" 
                rel="noopener noreferrer"
                title="GitHub Repository"
                className="h-8 w-8 rounded-full bg-[#121824] border border-gray-800 hover:border-white/50 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow-md"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Professional Links and copyright */}
          <div className="flex flex-col items-center md:items-end space-y-3">
            <div className="flex space-x-6 text-[10px] uppercase tracking-widest font-semibold text-gray-400">
              <button onClick={() => setActiveTab('explore')} className="hover:text-teal-400 transition-colors">Portals</button>
              <button onClick={() => setActiveTab('map')} className="hover:text-teal-400 transition-colors">Aeronautical Maps</button>
              <button onClick={() => setShowAiAdvisor(true)} className="hover:text-teal-400 transition-colors">AI Architect</button>
              <button onClick={() => setActiveTab('contact')} className="hover:text-teal-400 transition-colors">Contact Us</button>
            </div>
            <p className="text-[10px] text-gray-600 font-mono">
              © {new Date().getFullYear()} Wanderlust BD. All rights reserved. Designed professionally.
            </p>
          </div>

        </div>
      </footer>

      {/* AI PLANNER MODAL */}
      <AnimatePresence>
        {showAiAdvisor && (
          <AiTravelAdvisor 
            onClose={() => setShowAiAdvisor(false)}
            onBookHotelDirectly={handleAiBookDirectly}
          />
        )}
      </AnimatePresence>

      {/* CHECKOUT BOOKING MODAL */}
      <AnimatePresence>
        {activeCheckoutItem && (
          <BookingModal 
            item={activeCheckoutItem.item}
            type={activeCheckoutItem.type}
            onClose={() => setActiveCheckoutItem(null)}
            onConfirmBooking={(b) => {
              handleConfirmBooking(b);
              setActiveCheckoutItem(null);
            }}
            guestsCount={filters.guests}
            currency={currency}
            rates={rates}
            bookingsCount={bookings.length}
          />
        )}
      </AnimatePresence>

      {/* TRIPADVISOR REVIEWS DRAWER */}
      <AnimatePresence>
        {reviewsHotel && (
          <ReviewsDrawer 
            hotel={reviewsHotel}
            onClose={() => setReviewsHotel(null)}
            onAddNotification={(n) => setNotifications(prev => [n, ...prev])}
          />
        )}
      </AnimatePresence>

      {/* IMMERSIVE IMAGE LIGHTBOX GALLERY */}
      {lightboxOpen && lightboxData && (
        <LightboxGallery
          isOpen={lightboxOpen}
          onClose={() => {
            setLightboxOpen(false);
            setLightboxData(null);
          }}
          title={lightboxData.title}
          location={lightboxData.location}
          rating={lightboxData.rating}
          description={lightboxData.description}
          images={lightboxData.images}
          initialIndex={lightboxData.initialIndex}
          metaDetails={lightboxData.metaDetails}
        />
      )}

    </div>
  );
}
