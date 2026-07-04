import React, { useState, useMemo } from 'react';
import { Bed, Plane, Compass, SlidersHorizontal, Search, Users, Calendar, X, Check, MapPin, Bus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SearchFilters } from '../types';
import { HOTELS, FLIGHTS, TOURS, BUSES } from '../data/destinations';

interface DynamicSuggestion {
  name: string;
  type: 'Location' | 'Hotel' | 'Tour' | 'Flight';
  subtitle?: string;
}

interface BookingEngineProps {
  onSearch: (filters: Partial<SearchFilters>) => void;
  filters: SearchFilters;
}

export default function BookingEngine({ onSearch, filters }: BookingEngineProps) {
  const [activeMode, setActiveMode] = useState<'hotels' | 'flights' | 'tours' | 'buses'>('hotels');
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Local state inputs
  const [destinationInput, setDestinationInput] = useState(filters.destination);
  const [guestsInput, setGuestsInput] = useState(filters.guests);
  const [regionInput, setRegionInput] = useState<'all' | 'bangladesh' | 'international'>('bangladesh');
  const [priceMinInput, setPriceMinInput] = useState(filters.priceMin);
  const [priceMaxInput, setPriceMaxInput] = useState(filters.priceMax);
  const [starRatingInput, setStarRatingInput] = useState<number[]>(filters.starRating);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(filters.amenities);
  const [sortByInput, setSortByInput] = useState(filters.sortBy);

  // Dynamically generate suggestions from existing Bangladesh destination data
  const dynamicSuggestions = useMemo(() => {
    const locationsSet = new Set<string>();
    const suggestionsList: DynamicSuggestion[] = [];

    // 1. Extract Locations and Hotels from HOTELS (filtered by country === 'Bangladesh')
    HOTELS.filter(hotel => hotel.country === 'Bangladesh').forEach(hotel => {
      // Add hotel as a Hotel suggestion
      suggestionsList.push({
        name: hotel.name,
        type: 'Hotel',
        subtitle: hotel.location
      });

      // Split location into individual elements to extract clean locations (e.g., Cox's Bazar, Sylhet)
      if (hotel.location) {
        hotel.location.split(',').forEach(part => {
          const trimmed = part.trim();
          if (trimmed && trimmed.toLowerCase() !== 'bangladesh') {
            locationsSet.add(trimmed);
          }
        });
      }
    });

    // 2. Extract Locations and Tours from TOURS (all are curated Bangladesh tours)
    TOURS.forEach(tour => {
      // Add tour as a Tour suggestion
      suggestionsList.push({
        name: tour.name,
        type: 'Tour',
        subtitle: tour.location
      });

      // Split location
      if (tour.location) {
        tour.location.split(',').forEach(part => {
          const trimmed = part.trim();
          if (trimmed && trimmed.toLowerCase() !== 'bangladesh') {
            locationsSet.add(trimmed);
          }
        });
      }
    });

    // 3. Extract Locations and Flights from FLIGHTS (all are domestic Bangladesh flights)
    FLIGHTS.forEach(flight => {
      const cleanFrom = flight.from.replace(/\s*\(.*?\)\s*/, '').trim();
      const cleanTo = flight.to.replace(/\s*\(.*?\)\s*/, '').trim();
      
      if (cleanFrom) locationsSet.add(cleanFrom);
      if (cleanTo) locationsSet.add(cleanTo);

      // Add flight route suggestion
      suggestionsList.push({
        name: `${cleanFrom} to ${cleanTo}`,
        type: 'Flight',
        subtitle: `${flight.airline} • Direct Corridor`
      });
    });

    // 3.5 Extract Locations and Routes from BUSES
    BUSES.forEach(bus => {
      const cleanFrom = bus.from;
      const cleanTo = bus.to;
      if (cleanFrom) locationsSet.add(cleanFrom);
      if (cleanTo) locationsSet.add(cleanTo);

      // Add bus route suggestion
      suggestionsList.push({
        name: `${cleanFrom} to ${cleanTo} Coach`,
        type: 'Location',
        subtitle: `${bus.operator} • ${bus.busType}`
      });
    });

    // 4. Add all collected unique locations to the suggestion list
    locationsSet.forEach(loc => {
      if (loc.length > 2) {
        suggestionsList.push({
          name: loc,
          type: 'Location'
        });
      }
    });

    return suggestionsList;
  }, []);

  const amenitiesList = [
    'Ocean View', 'Infinity Pool', 'Free WiFi', 'Fitness Center', 
    'Spa', 'Restaurant', 'Traditional Dinner', 'Eco Friendly', 
    'Rooftop Lotus Pond', 'Jungle Walk'
  ];

  const handleApplySearch = () => {
    onSearch({
      destination: destinationInput,
      guests: guestsInput,
      region: regionInput,
      priceMin: priceMinInput,
      priceMax: priceMaxInput,
      starRating: starRatingInput,
      amenities: selectedAmenities,
      sortBy: sortByInput
    });
  };

  const handleToggleStar = (star: number) => {
    const updated = starRatingInput.includes(star)
      ? starRatingInput.filter(s => s !== star)
      : [...starRatingInput, star];
    setStarRatingInput(updated);
    onSearch({ starRating: updated });
  };

  const handleToggleAmenity = (amenity: string) => {
    const updated = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter(a => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(updated);
    onSearch({ amenities: updated });
  };

  const handleClearFilters = () => {
    setDestinationInput('');
    setGuestsInput(1);
    setRegionInput('all');
    setPriceMinInput(0);
    setPriceMaxInput(1000);
    setStarRatingInput([]);
    setSelectedAmenities([]);
    setSortByInput('popularity');
    
    onSearch({
      destination: '',
      guests: 1,
      region: 'all',
      priceMin: 0,
      priceMax: 1000,
      starRating: [],
      amenities: [],
      sortBy: 'popularity'
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto -mt-20 relative z-20 px-4">
      <div className="bg-[#101622]/90 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        
        {/* Booking Mode Tabs */}
        <div className="flex border-b border-gray-800 pb-4 mb-6 justify-between items-center flex-wrap gap-4">
          <div className="flex space-x-2">
            {[
              { id: 'hotels', label: 'Luxury Hotels', icon: Bed },
              { id: 'flights', label: 'Flights', icon: Plane },
              { id: 'tours', label: 'Curation Tours', icon: Compass },
              { id: 'buses', label: 'Coaches & Buses', icon: Bus }
            ].map(tab => {
              const Icon = tab.icon;
              const isSelected = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveMode(tab.id as any)}
                  className={`flex items-center space-x-2 text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-all ${
                    isSelected 
                      ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30 font-semibold' 
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Bangladesh Premium Travel Focus Badge */}
          <div className="flex items-center space-x-2 bg-teal-500/5 border border-teal-500/20 px-3.5 py-1.5 rounded-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400">Bangladesh Exclusive Portal</span>
          </div>
        </div>

        {/* Primary Search Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Destination Search */}
          <div className="md:col-span-5 relative">
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1.5">Where to wander?</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search Cox's Bazar, Sajek, Sylhet..."
                value={destinationInput}
                onChange={(e) => {
                  setDestinationInput(e.target.value);
                  onSearch({ destination: e.target.value });
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 250)}
                className="w-full bg-[#0d121c] border border-gray-800 rounded-xl py-3 pl-11 pr-4 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
              />

              {/* Suggestions Auto-Dropdown / Guessing Input Words */}
              <AnimatePresence>
                {showSuggestions && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 top-full mt-2 bg-[#111622] border border-gray-800 rounded-xl overflow-hidden shadow-2xl z-50 max-h-64 overflow-y-auto"
                  >
                    <div className="p-2.5 text-[9px] text-gray-400 font-bold border-b border-gray-800/60 uppercase tracking-widest bg-[#0c101a] flex justify-between items-center">
                      <span>Real-time Suggestions</span>
                      <span className="text-[8px] bg-teal-500/10 border border-teal-500/20 px-1.5 py-0.5 rounded text-teal-400 font-mono">
                        {dynamicSuggestions.filter(item => {
                          if (!destinationInput) return true;
                          const searchStr = destinationInput.toLowerCase();
                          return item.name.toLowerCase().includes(searchStr) || 
                                 (item.subtitle && item.subtitle.toLowerCase().includes(searchStr)) ||
                                 item.type.toLowerCase().includes(searchStr);
                        }).length} found
                      </span>
                    </div>
                    {dynamicSuggestions.filter(item => {
                      if (!destinationInput) return true;
                      const searchStr = destinationInput.toLowerCase();
                      return item.name.toLowerCase().includes(searchStr) || 
                             (item.subtitle && item.subtitle.toLowerCase().includes(searchStr)) ||
                             item.type.toLowerCase().includes(searchStr);
                    }).length === 0 ? (
                      <div className="p-5 text-xs text-gray-500 text-center">
                        No matches found. Try typing "Cox's" or "Sajek"
                      </div>
                    ) : (
                      dynamicSuggestions.filter(item => {
                        if (!destinationInput) return true;
                        const searchStr = destinationInput.toLowerCase();
                        return item.name.toLowerCase().includes(searchStr) || 
                               (item.subtitle && item.subtitle.toLowerCase().includes(searchStr)) ||
                               item.type.toLowerCase().includes(searchStr);
                      }).slice(0, 8).map((item) => (
                        <button
                          key={`${item.type}-${item.name}`}
                          type="button"
                          onMouseDown={() => {
                            setDestinationInput(item.name);
                            onSearch({ destination: item.name });
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs hover:bg-teal-500/10 hover:text-white transition-colors flex items-center justify-between border-b border-gray-800/40 last:border-0"
                        >
                          <div className="flex flex-col text-left">
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                              <span className="text-gray-200 font-medium">{item.name}</span>
                            </div>
                            {item.subtitle && (
                              <span className="text-[10px] text-gray-500 ml-5.5 mt-0.5 font-normal line-clamp-1">{item.subtitle}</span>
                            )}
                          </div>
                          <span className={`text-[8px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border shrink-0 ${
                            item.type === 'Hotel' ? 'text-teal-400 bg-teal-500/5 border-teal-500/20' :
                            item.type === 'Tour' ? 'text-blue-400 bg-blue-500/5 border-blue-500/20' :
                            item.type === 'Flight' ? 'text-purple-400 bg-purple-500/5 border-purple-500/20' :
                            'text-gray-400 bg-gray-950 border-gray-800'
                          }`}>
                            {item.type}
                          </span>
                        </button>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Date Range simulation */}
          <div className="md:col-span-3">
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1.5">Travel Window</label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                defaultValue="Flexible Dates"
                readOnly
                className="w-full bg-[#0d121c] border border-gray-800 rounded-xl py-3 pl-11 pr-4 text-sm text-gray-300 focus:outline-none cursor-default"
              />
            </div>
          </div>

          {/* Guest Count */}
          <div className="md:col-span-2">
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1.5">Wanderers</label>
            <div className="relative">
              <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <select
                value={guestsInput}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setGuestsInput(val);
                  onSearch({ guests: val });
                }}
                className="w-full bg-[#0d121c] border border-gray-800 rounded-xl py-3 pl-11 pr-4 text-sm text-gray-300 focus:outline-none focus:border-teal-500 appearance-none cursor-pointer"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={6}>6 Guests</option>
              </select>
            </div>
          </div>

          {/* Filters Toggle Button & Submit */}
          <div className="md:col-span-2 flex items-end space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border transition-colors ${
                showFilters 
                  ? 'border-teal-500 text-teal-400 bg-teal-500/10' 
                  : 'border-gray-800 text-gray-400 hover:bg-gray-800/40 hover:text-white'
              }`}
              title="Advanced Filters"
            >
              <SlidersHorizontal className="h-5 w-5" />
            </button>
            <button
              onClick={handleApplySearch}
              className="flex-1 bg-teal-500 hover:bg-teal-400 text-gray-900 text-xs uppercase tracking-wider font-semibold py-3 px-4 rounded-xl transition-colors text-center"
            >
              Search
            </button>
          </div>
        </div>

        {/* Expandable Advanced Filters Drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-6 pt-6 border-t border-gray-800/80"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Price Limit Column */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300">Nightly Price ($ USD)</h4>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={priceMinInput || ''}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPriceMinInput(val);
                          onSearch({ priceMin: val });
                        }}
                        className="w-1/2 bg-[#0d121c] border border-gray-800 rounded-lg p-2 text-xs text-gray-200"
                      />
                      <span className="text-gray-600">-</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={priceMaxInput || ''}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPriceMaxInput(val);
                          onSearch({ priceMax: val });
                        }}
                        className="w-1/2 bg-[#0d121c] border border-gray-800 rounded-lg p-2 text-xs text-gray-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Rating selection Column */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300">Hotel Standard</h4>
                  <div className="flex flex-col space-y-1.5">
                    {[5, 4, 3].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleToggleStar(star)}
                        className="flex items-center space-x-2 text-xs text-gray-400 hover:text-white transition-colors text-left"
                      >
                        <div className={`h-3.5 w-3.5 rounded border border-gray-700 flex items-center justify-center ${
                          starRatingInput.includes(star) ? 'bg-teal-500 border-teal-500' : ''
                        }`}>
                          {starRatingInput.includes(star) && <Check className="h-2.5 w-2.5 text-gray-900" />}
                        </div>
                        <span className="flex items-center">
                          {Array.from({ length: star }).map((_, i) => (
                            <span key={i} className="text-amber-400">★</span>
                          ))}
                          <span className="text-[10px] text-gray-500 ml-1.5">& Up</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sorting options Column */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300">Sort Curated Trips</h4>
                  <select
                    value={sortByInput}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setSortByInput(val);
                      onSearch({ sortBy: val });
                    }}
                    className="w-full bg-[#0d121c] border border-gray-800 rounded-lg p-2.5 text-xs text-gray-300 focus:outline-none"
                  >
                    <option value="popularity">Popular Choice</option>
                    <option value="priceAsc">Price: Low to High</option>
                    <option value="priceDesc">Price: High to Low</option>
                    <option value="rating">Top Rated Stars</option>
                  </select>
                </div>

                {/* Reset Trigger */}
                <div className="flex items-end justify-start">
                  <button
                    onClick={handleClearFilters}
                    className="text-xs text-gray-500 hover:text-white uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
                  >
                    <X className="h-4 w-4" />
                    <span>Clear All Filters</span>
                  </button>
                </div>
              </div>

              {/* Amenities checkboxes */}
              <div className="mt-6 pt-6 border-t border-gray-800/60">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">Amenities Preferred</h4>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        onClick={() => handleToggleAmenity(amenity)}
                        className={`text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all ${
                          isSelected
                            ? 'bg-teal-500/10 text-teal-400 border-teal-500/40'
                            : 'bg-[#0d121c] text-gray-400 border-gray-800 hover:border-gray-700'
                        }`}
                      >
                        {amenity}
                      </button>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
