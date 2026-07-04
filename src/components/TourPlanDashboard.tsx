import React, { useState, useEffect, useRef } from 'react';
import { Compass, CheckCircle2, MapPin, Utensils, Clock, CheckSquare, Plus, Trash2, Calendar, Share2, Map as MapIcon, ChevronRight, Search, X, Sparkles, Navigation, Heart, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ItineraryItem {
  time: string;
  activity: string;
  type: 'activity' | 'eat' | 'travel' | 'relax';
  task: string;
  details: string;
  dishRecommendation?: string;
  lat: number;
  lng: number;
}

interface DestinationPlan {
  id: string;
  name: string;
  tagline: string;
  location: string;
  bannerImage: string;
  centerCoords: [number, number];
  zoom: number;
  itinerary: {
    day: string;
    items: ItineraryItem[];
  }[];
}

const TOUR_PLANS: DestinationPlan[] = [
  {
    id: 'plan-cxb',
    name: "Cox's Bazar Beach & Marine Drive",
    tagline: "Explore the world's longest golden sandy beach and beautiful marine highway.",
    location: "Cox's Bazar, Chittagong Division",
    bannerImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    centerCoords: [21.4172, 91.9794],
    zoom: 12,
    itinerary: [
      {
        day: "Day 1: Golden Sand & Local Foods",
        items: [
          {
            time: "08:00 AM",
            type: "eat",
            activity: "Traditional Local Breakfast",
            task: "Try local rice flour bread paired with spicy Duck Curry and hot milk tea.",
            details: "Head to an easy-to-find local diner. Experience the delicious local spices beloved by beach explorers.",
            dishRecommendation: "Hot Rice Bread & Duck Curry (Chaler Roti & Hash Bhuna)",
            lat: 21.4224,
            lng: 91.9782
          },
          {
            time: "10:00 AM",
            type: "activity",
            activity: "Beach Walking & Water Sports",
            task: "Walk along the sandy Laboni Beach and take an exciting jet ski ride.",
            details: "Explore Laboni Beach. Take photos with little red beach crabs and check out hand-made seashell toys and souvenirs at local shops.",
            lat: 21.4150,
            lng: 91.9810
          },
          {
            time: "01:30 PM",
            type: "eat",
            activity: "Fresh Sea-Fish Lunch Feast",
            task: "Enjoy a fresh fish platter with delicious local mashed vegetable dishes (Bhortas).",
            details: "Visit popular local food joints. Famous for freshly caught sea fish prepared with traditional spices and mustard oil.",
            dishRecommendation: "Crispy Loitta Fry, Rupchanda Curry, and Spicy Dried Fish Bhorta",
            lat: 21.4285,
            lng: 91.9750
          },
          {
            time: "04:00 PM",
            type: "travel",
            activity: "Open-Roof Jeep Drive along the Coast",
            task: "Rent an open-top wooden jeep (Chander Gari) and ride down the 80km Marine Drive highway.",
            details: "Feel the fresh sea breeze with the ocean on your right and giant green hills on your left. Stop by the Himchari Waterfall park.",
            lat: 21.3501,
            lng: 92.0255
          },
          {
            time: "05:45 PM",
            type: "relax",
            activity: "Sunset Watching at Inani Coral Beach",
            task: "Find a quiet spot on the ancient coral rocks, watch the golden sunset, and enjoy the waves.",
            details: "Inani beach is famous for its unique old coral stones. This quiet beach is the best place to sit down and watch the evening sunset.",
            lat: 21.2185,
            lng: 92.0482
          }
        ]
      },
      {
        day: "Day 2: Beautiful Island Trip",
        items: [
          {
            time: "08:30 AM",
            type: "travel",
            activity: "Speedboat Ride to Moheshkhali Island",
            task: "Board a safe passenger speedboat from the local pier.",
            details: "Take a fun 25-minute sea crossing to Moheshkhali. Watch the colorful wooden fishing boats carrying large nets.",
            lat: 21.5050,
            lng: 91.9540
          },
          {
            time: "10:30 AM",
            type: "activity",
            activity: "Golden Temple & Ancient Shrines",
            task: "Climb up the hill to visit the old Adinath Temple and see the beautiful golden Buddhist shrines.",
            details: "Moheshkhali has a lovely mix of ancient temples. Ride an electric auto-rickshaw to see the local weaver villages.",
            lat: 21.5230,
            lng: 91.9610
          },
          {
            time: "01:00 PM",
            type: "eat",
            activity: "Fresh Sweet Coconut & Local Snacks",
            task: "Drink sweet water from a fresh green coconut and try local fried crab.",
            details: "Relax under the green coconut trees. Taste delicious local rice sweets made by the islanders.",
            dishRecommendation: "Spicy Fried Crab & Sweet Coconut Rice Cakes",
            lat: 21.5120,
            lng: 91.9570
          }
        ]
      }
    ]
  },
  {
    id: 'plan-sajek',
    name: "Sajek Valley Cloud Kingdom",
    tagline: "Escape to the high mountain peak where you can literally touch the white clouds.",
    location: "Sajek Valley, Rangamati Hill District",
    bannerImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    centerCoords: [23.3820, 92.2938],
    zoom: 13,
    itinerary: [
      {
        day: "Day 1: Climbing Into The Clouds",
        items: [
          {
            time: "07:30 AM",
            type: "travel",
            activity: "Mountain Jeep Safari Ride",
            task: "Hop onto an open 4x4 wooden jeep (Chander Gari) heading to the hills.",
            details: "An exciting, fun ride through green winding mountain roads. You will see deep green valleys and happy local children waving.",
            lat: 23.3601,
            lng: 92.2602
          },
          {
            time: "01:00 PM",
            type: "eat",
            activity: "Traditional Bamboo Chicken Lunch",
            task: "Eat fresh chicken cooked inside green wild bamboo pipes over a wood fire.",
            details: "Visit a local hilltop diner. Local chefs prepare delicious tender chicken seasoned with fresh mountain ginger inside fresh bamboo pipes.",
            dishRecommendation: "Sajek Bamboo Chicken with mountain ginger paste",
            lat: 23.3815,
            lng: 92.2925
          },
          {
            time: "04:30 PM",
            type: "activity",
            activity: "Konglak Peak Easy Mountain Walk",
            task: "Walk up to Konglak village, the highest point in Sajek where the local tribe lives.",
            details: "See beautiful orange gardens. Meet friendly tribal elders and see traditional wooden houses built on high wooden legs.",
            lat: 23.3950,
            lng: 92.2965
          },
          {
            time: "06:00 PM",
            type: "relax",
            activity: "Sunset Watching Above a Sea of Clouds",
            task: "Watch the golden sun sink into a thick, sea-like valley of white clouds.",
            details: "From the highest peak, look down at the gorgeous white mist covering the valleys. It feels like you are looking at a cotton sea.",
            lat: 23.3955,
            lng: 92.2970
          }
        ]
      },
      {
        day: "Day 2: Morning Fog & Local Breakfast",
        items: [
          {
            time: "05:00 AM",
            type: "relax",
            activity: "Early Morning Cloud Sea Watch",
            task: "Wake up early and walk to the high lookout point to watch white clouds float around you.",
            details: "The most beautiful hour in Sajek. Thick white clouds will cover the roads, and you can literally touch the cold mist.",
            lat: 23.3835,
            lng: 92.2940
          },
          {
            time: "08:30 AM",
            type: "eat",
            activity: "Hillside Breakfast with Hot Tea",
            task: "Enjoy fresh hot flatbread (paratha) with spicy mixed vegetables and sweet tea.",
            details: "Sip hot mountain tea while the white morning fog slowly clears away under the bright golden sun.",
            dishRecommendation: "Hot Paratha with mountain vegetables and fresh ginger honey tea",
            lat: 23.3805,
            lng: 92.2915
          }
        ]
      }
    ]
  },
  {
    id: 'plan-sylhet',
    name: "Sylhet Tea Trails & Water Forests",
    tagline: "Glide through mystical flooded forests and walk under millions of green tea plants.",
    location: "Sylhet & Sreemangal Districts",
    bannerImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    centerCoords: [24.8949, 91.8687],
    zoom: 11,
    itinerary: [
      {
        day: "Day 1: Water Forests & Tea Gardens",
        items: [
          {
            time: "08:00 AM",
            type: "eat",
            activity: "Traditional local Breakfast",
            task: "Try local spicy rice pilaf (Akhni) or hot flatbread with sweet milk cream.",
            details: "Dine at a cozy local restaurant. Taste the rich, aromatic spices that Sylhet is famous for.",
            dishRecommendation: "Aromatic Sylhet Rice Pilaf (Akhni Pullao) with wild lemon pickle",
            lat: 24.8912,
            lng: 91.8705
          },
          {
            time: "10:00 AM",
            type: "travel",
            activity: "Silent Wooden Boat Ride in Flooded Forest",
            task: "Hire a small wooden boat with an oarsman to glide through the flooded trees.",
            details: "Visit Ratargul, a magical water forest. Move quietly through green trees growing out of the water. Look for colorful birds.",
            lat: 25.0062,
            lng: 91.9312
          },
          {
            time: "01:30 PM",
            type: "eat",
            activity: "Famous Wild Lemon Beef Lunch",
            task: "Eat delicious beef cooked with Shatkora (a special sweet-and-sour wild lemon from Sylhet).",
            details: "The wild lemon gives the curry a refreshing aroma and unique delicious flavor that is loved by everyone.",
            dishRecommendation: "Shatkora Beef Curry with hot steamed white rice",
            lat: 24.8965,
            lng: 91.8652
          },
          {
            time: "04:00 PM",
            type: "activity",
            activity: "Walking Through Green Tea Gardens",
            task: "Take a peaceful walk through miles of beautiful, neatly trimmed green tea bushes.",
            details: "Visit Sreemangal, the tea capital. Smell the sweet tea leaves and take photos of friendly tea workers carrying baskets.",
            lat: 24.3075,
            lng: 91.7320
          },
          {
            time: "06:00 PM",
            type: "eat",
            activity: "Famous Seven-Layer Tea Experience",
            task: "Slowly sip the legendary colorful Seven-Layer Tea without mixing the layers.",
            details: "A magic recipe where seven different colors and flavors of local tea are layered perfectly in a single glass.",
            dishRecommendation: "Authentic Seven-Layer Tea",
            lat: 24.3120,
            lng: 91.7412
          }
        ]
      }
    ]
  },
  {
    id: 'plan-sundar',
    name: "Sundarbans Deep Mangrove Safari",
    tagline: "Cruise through the world's largest mangrove forest, home of the royal Bengal Tiger.",
    location: "Sundarbans, Khulna Division",
    bannerImage: "https://images.unsplash.com/photo-1500627869374-13cd993b1115?auto=format&fit=crop&w=1200&q=80",
    centerCoords: [21.9497, 89.1833],
    zoom: 11,
    itinerary: [
      {
        day: "Day 1: Mystic Creeks & Tiger Paths",
        items: [
          {
            time: "07:30 AM",
            type: "travel",
            activity: "Board the Safe Jungle Cruise Ship",
            task: "Get on a secure, comfortable passenger cruise ship at Mongla Port.",
            details: "Float down the wide Pasur river. Watch local fishermen working with trained river otters to catch fish.",
            lat: 22.4788,
            lng: 89.6052
          },
          {
            time: "10:30 AM",
            type: "activity",
            activity: "Deer Park & Crocodile Sanctuary",
            task: "Walk along the high wooden path above the muddy mangrove trees.",
            details: "See beautiful spotted deer, playful monkeys jumping on trees, and large crocodiles swimming in muddy ponds.",
            lat: 22.4285,
            lng: 89.5912
          },
          {
            time: "01:00 PM",
            type: "eat",
            activity: "Coconut Milk Shrimp Lunch on Board",
            task: "Eat fresh caught giant river shrimp cooked with sweet coconut milk.",
            details: "Lunch is served fresh on the cruising ship's open deck as beautiful green forests slowly slide by.",
            dishRecommendation: "Jungle Giant Shrimp Curry with sweet coconut milk and local rice",
            lat: 22.2501,
            lng: 89.5502
          },
          {
            time: "04:30 PM",
            type: "activity",
            activity: "Quiet Rowing Boat Ride in Narrow Channels",
            task: "Hop onto a small hand-paddled wooden boat and glide into the narrow, quiet river streams.",
            details: "Keep completely quiet. Listen to the bird songs and look closely at the wet mud to find fresh Royal Bengal Tiger footprints.",
            lat: 22.2985,
            lng: 89.5810
          }
        ]
      }
    ]
  }
];

export default function TourPlanDashboard() {
  const [activePlanId, setActivePlanId] = useState(TOUR_PLANS[0].id);
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);
  const [customTasks, setCustomTasks] = useState<{ [key: string]: { text: string; done: boolean }[] }>({});
  const [newTaskText, setNewTaskText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerGroupRef = useRef<any>(null);

  const activePlan = TOUR_PLANS.find(p => p.id === activePlanId) || TOUR_PLANS[0];
  const activeDay = activePlan.itinerary[activeDayIdx] || activePlan.itinerary[0];

  // Initialize Custom Tasks if empty
  useEffect(() => {
    const initialTasks: { [key: string]: { text: string; done: boolean }[] } = {};
    TOUR_PLANS.forEach(plan => {
      plan.itinerary.forEach((day, dIdx) => {
        const key = `${plan.id}-day-${dIdx}`;
        initialTasks[key] = day.items.map(item => ({
          text: `Task: ${item.task}`,
          done: false
        }));
      });
    });
    setCustomTasks(initialTasks);
  }, []);

  // Search Results Finder
  const allMatchedItems = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results: {
      plan: DestinationPlan;
      dayIdx: number;
      dayTitle: string;
      item: ItineraryItem;
      itemIdx: number;
    }[] = [];

    TOUR_PLANS.forEach(plan => {
      plan.itinerary.forEach((day, dayIdx) => {
        day.items.forEach((item, itemIdx) => {
          const matchActivity = item.activity.toLowerCase().includes(query);
          const matchDetails = item.details.toLowerCase().includes(query);
          const matchTask = item.task.toLowerCase().includes(query);
          const matchDish = item.dishRecommendation?.toLowerCase().includes(query) || false;
          const matchPlanName = plan.name.toLowerCase().includes(query);
          
          if (matchActivity || matchDetails || matchTask || matchDish || matchPlanName) {
            results.push({
              plan,
              dayIdx,
              dayTitle: day.day,
              item,
              itemIdx
            });
          }
        });
      });
    });
    return results;
  }, [searchQuery]);

  // Map Synchronization via dynamic Leaflet rendering (100% Free, Zero Key required)
  useEffect(() => {
    const loadLeafletMap = () => {
      if (!mapContainerRef.current) return;
      
      const L = (window as any).L;
      if (!L) return;

      // Clean old instance
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Initialize Map
      const map = L.map(mapContainerRef.current, {
        center: activePlan.centerCoords,
        zoom: activePlan.zoom,
        zoomControl: false,
        attributionControl: false
      });
      
      mapInstanceRef.current = map;

      // Add elegant dark matter tiles (stamen/cartodb style - free and fast)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
      }).addTo(map);

      // Add a customized zoom control
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Add Marker group
      const markerGroup = L.featureGroup().addTo(map);
      markerGroupRef.current = markerGroup;

      // Draw path and pins
      const pathCoords: [number, number][] = [];
      
      activeDay.items.forEach((item, idx) => {
        pathCoords.push([item.lat, item.lng]);

        // Create elegant glowing divIcon
        const isFocused = selectedItemIdx === idx;
        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker',
          html: `<div class="relative flex items-center justify-center">
            <span class="animate-ping absolute inline-flex ${isFocused ? 'h-8 w-8 bg-teal-300' : 'h-6 w-6 bg-teal-400'} rounded-full opacity-35"></span>
            <div class="${isFocused ? 'h-7 w-7 bg-teal-400 border-2 border-white text-gray-950 scale-110' : 'h-6 w-6 bg-teal-500 border border-white text-gray-900'} rounded-full shadow flex items-center justify-center text-[10px] font-bold transition-transform">${idx + 1}</div>
          </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker([item.lat, item.lng], { icon: customIcon })
          .bindPopup(`
            <div style="background-color: #0f172a; color: white; padding: 8px; border-radius: 8px; font-family: Inter, sans-serif; min-width: 140px; border: 1px solid rgba(45, 212, 191, 0.2);">
              <div style="font-size: 8px; text-transform: uppercase; color: #2dd4bf; font-weight: bold; margin-bottom: 2px;">${item.time}</div>
              <h5 style="margin: 0 0 4px 0; font-size: 11px; font-weight: bold; line-height: 1.2;">${item.activity}</h5>
              <div style="font-size: 9px; color: #94a3b8; display: flex; align-items: center; gap: 4px;">
                <span>${item.type === 'eat' ? '🍽️ Food Recommendation' : '📍 Visit Spot'}</span>
              </div>
            </div>
          `);
        
        marker.on('click', () => {
          setSelectedItemIdx(idx);
        });

        markerGroup.addLayer(marker);
      });

      // Draw connect lines
      L.polyline(pathCoords, {
        color: '#14b8a6',
        weight: 2.5,
        opacity: 0.75,
        dashArray: '5, 8'
      }).addTo(map);

      // Fit map bounds
      if (pathCoords.length > 0) {
        try {
          map.fitBounds(markerGroup.getBounds(), { padding: [40, 40] });
        } catch (e) {
          // Fallback if fits fail
          map.setView(activePlan.centerCoords, activePlan.zoom);
        }
      }
    };

    // Lazy load Leaflet libraries from unpkg
    if (!(window as any).L) {
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(cssLink);

      const jsScript = document.createElement('script');
      jsScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      jsScript.onload = () => {
        loadLeafletMap();
      };
      document.head.appendChild(jsScript);
    } else {
      loadLeafletMap();
    }
  }, [activePlanId, activeDayIdx, selectedItemIdx]);

  // Handle zooming map to specific item
  const focusOnItem = (item: ItineraryItem, idx: number) => {
    setSelectedItemIdx(idx);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([item.lat, item.lng], 14, { animate: true, duration: 1 });
    }
  };

  // Switch to result item when searched
  const handleSearchResultClick = (res: {
    plan: DestinationPlan;
    dayIdx: number;
    item: ItineraryItem;
    itemIdx: number;
  }) => {
    setActivePlanId(res.plan.id);
    setActiveDayIdx(res.dayIdx);
    setSelectedItemIdx(res.itemIdx);
    setSearchQuery(''); // clear search to show active view
    
    // Smooth delay to allow map reload state before focusing
    setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([res.item.lat, res.item.lng], 14, { animate: true, duration: 1 });
      }
    }, 100);
  };

  // Checklist toggler
  const toggleTask = (key: string, idx: number) => {
    setCustomTasks(prev => {
      const copy = { ...prev };
      if (copy[key] && copy[key][idx]) {
        copy[key][idx].done = !copy[key][idx].done;
      }
      return copy;
    });
  };

  const addNewTask = () => {
    if (!newTaskText.trim()) return;
    const key = `${activePlan.id}-day-${activeDayIdx}`;
    setCustomTasks(prev => {
      const copy = { ...prev };
      const arr = copy[key] ? [...copy[key]] : [];
      arr.push({ text: newTaskText, done: false });
      copy[key] = arr;
      return copy;
    });
    setNewTaskText('');
  };

  const removeTask = (key: string, idx: number) => {
    setCustomTasks(prev => {
      const copy = { ...prev };
      if (copy[key]) {
        copy[key] = copy[key].filter((_, i) => i !== idx);
      }
      return copy;
    });
  };

  const activeKey = `${activePlan.id}-day-${activeDayIdx}`;
  const currentTasks = customTasks[activeKey] || [];

  return (
    <div id="tour-planner-section" className="bg-[#0c1017] border border-gray-800/80 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-6 relative overflow-hidden">
      
      {/* Background neon glows */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 h-48 w-48 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-48 w-48 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      {/* Main Header Row */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center border-b border-gray-800/60 pb-6 gap-6">
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
            Interactive Travel Guide
          </span>
          <h3 className="text-xl sm:text-2xl font-serif tracking-wide text-white flex items-center space-x-2">
            <Compass className="h-6 w-6 text-teal-400 shrink-0" />
            <span>Plan Your Perfect Trip</span>
          </h3>
          <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
            Pick a beautiful destination below to explore local food lists, interactive live travel maps, and simple checklists.
          </p>
        </div>

        {/* Global Instant Search Bar & Tab switcher */}
        <div className="w-full xl:w-auto flex flex-col md:flex-row items-stretch md:items-center gap-3">
          
          {/* Quick Search Input */}
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search places, foods, activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900/90 border border-gray-800 rounded-xl pl-9 pr-8 py-2 text-xs text-gray-300 placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 transition-all shadow-inner"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Quick Tabs switcher for destinations */}
          <div className="flex space-x-1 bg-gray-950/80 p-1 border border-gray-850 rounded-xl overflow-x-auto scrollbar-none">
            {TOUR_PLANS.map(plan => (
              <button
                key={plan.id}
                onClick={() => {
                  setActivePlanId(plan.id);
                  setActiveDayIdx(0);
                  setSelectedItemIdx(null);
                  setSearchQuery(''); // clear search when tab is clicked
                }}
                className={`text-[10px] sm:text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all font-semibold whitespace-nowrap flex items-center gap-1 ${
                  activePlanId === plan.id && !searchQuery
                    ? 'bg-teal-500 text-gray-950 shadow-md font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <MapPin className="h-3 w-3 opacity-70" />
                {plan.name.split(' ')[0]}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Conditional Layout: Search Results Panel vs Normal Flow */}
      <AnimatePresence mode="wait">
        {searchQuery.trim() !== '' ? (
          <motion.div
            key="search-results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-5 bg-gray-950/60 border border-teal-500/20 rounded-xl space-y-4 text-left"
          >
            <div className="flex justify-between items-center pb-2 border-b border-gray-850">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-teal-400" />
                <h4 className="text-xs uppercase tracking-wider font-bold text-teal-400 font-sans">
                  Found {allMatchedItems.length} matching places & foods
                </h4>
              </div>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-[10px] text-gray-500 hover:text-teal-400 uppercase tracking-widest font-bold"
              >
                Show All Plans
              </button>
            </div>

            {allMatchedItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
                {allMatchedItems.map((res, i) => (
                  <div
                    key={i}
                    onClick={() => handleSearchResultClick(res)}
                    className="p-3.5 bg-[#090d14] hover:bg-[#0e1420] border border-gray-850 hover:border-teal-500/40 rounded-xl cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-[9px] uppercase tracking-wider font-mono text-gray-500">
                        {res.plan.name.split(' ')[0]} • {res.dayTitle.split(':')[0]}
                      </span>
                      <span className={`text-[8px] uppercase font-mono px-1.5 py-0.5 rounded border ${
                        res.item.type === 'eat' ? 'text-amber-400 bg-amber-500/5 border-amber-500/20' :
                        res.item.type === 'travel' ? 'text-blue-400 bg-blue-500/5 border-blue-500/20' :
                        res.item.type === 'relax' ? 'text-purple-400 bg-purple-500/5 border-purple-500/20' :
                        'text-gray-400 bg-gray-900 border-gray-800'
                      }`}>
                        {res.item.type}
                      </span>
                    </div>

                    <div>
                      <h5 className="text-xs font-semibold text-white group-hover:text-teal-400 transition-colors leading-tight">
                        {res.item.activity}
                      </h5>
                      <p className="text-[10px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                        {res.item.details}
                      </p>
                    </div>

                    {res.item.dishRecommendation && (
                      <div className="mt-2 p-1.5 bg-amber-500/5 border border-amber-500/10 rounded text-[9.5px] text-amber-300 flex items-center gap-1">
                        <Utensils className="h-3 w-3 text-amber-400 shrink-0" />
                        <span className="line-clamp-1">Food: <b>{res.item.dishRecommendation}</b></span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-500 text-xs flex flex-col items-center justify-center space-y-2">
                <span className="text-2xl">🔍</span>
                <p className="font-semibold text-gray-400">No matching activities found</p>
                <p className="text-[10px] text-gray-600">Try searching for keywords like "fish", "coconut", "clouds", "boat" or "sunset".</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* Normal Interactive Grid Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column: Hour-by-hour itinerary tree */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              
              <div className="space-y-3">
                {/* Chosen Place & Tagline details */}
                <div className="p-4 bg-gray-950/40 border border-gray-850 rounded-xl relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase tracking-wider text-teal-400 font-bold block">Selected Place</span>
                      <h4 className="text-sm font-semibold text-white font-serif">{activePlan.name}</h4>
                    </div>
                    <span className="text-[9.5px] text-gray-500 flex items-center gap-1 bg-gray-900 px-2 py-0.5 rounded border border-gray-850">
                      <MapPin className="h-2.5 w-2.5 text-teal-400" />
                      {activePlan.location.split(',')[0]}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2 leading-relaxed font-sans">{activePlan.tagline}</p>
                  
                  {/* Day selection tabs */}
                  {activePlan.itinerary.length > 1 && (
                    <div className="flex space-x-2 mt-4 pt-3 border-t border-gray-850">
                      {activePlan.itinerary.map((day, dIdx) => (
                        <button
                          key={dIdx}
                          onClick={() => {
                            setActiveDayIdx(dIdx);
                            setSelectedItemIdx(null);
                          }}
                          className={`text-[10px] uppercase font-bold tracking-wider px-3.5 py-2 rounded-lg border transition-all ${
                            activeDayIdx === dIdx
                              ? 'bg-teal-500/15 border-teal-500/40 text-teal-400 font-bold'
                              : 'bg-transparent border-gray-850 text-gray-500 hover:text-white'
                          }`}
                        >
                          {day.day.split(':')[0]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Timetable List scroll */}
                <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                  {activeDay.items.map((item, idx) => {
                    const isSelected = selectedItemIdx === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => focusOnItem(item, idx)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left relative group ${
                          isSelected
                            ? 'bg-teal-500/5 border-teal-500/40 shadow-lg'
                            : 'bg-gray-950/30 border-gray-900 hover:border-gray-800'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                            <span className="text-[10px] font-mono text-teal-400 font-bold">{item.time}</span>
                          </div>
                          
                          {/* Badge indicator */}
                          <div className="flex items-center space-x-1.5">
                            <span className={`text-[8px] uppercase font-mono px-2 py-0.5 rounded border ${
                              item.type === 'eat' ? 'text-amber-400 bg-amber-500/5 border-amber-500/20' :
                              item.type === 'travel' ? 'text-blue-400 bg-blue-500/5 border-blue-500/20' :
                              item.type === 'relax' ? 'text-purple-400 bg-purple-500/5 border-purple-500/20' :
                              'text-gray-400 bg-gray-900 border-gray-800'
                            }`}>
                              {item.type}
                            </span>
                            <span className="text-[10px] text-gray-600 font-bold font-mono">#{idx + 1}</span>
                          </div>
                        </div>

                        <h5 className="text-xs font-semibold text-white mt-1.5 leading-snug group-hover:text-teal-400 transition-colors">
                          {item.activity}
                        </h5>
                        <p className="text-[10.5px] text-gray-400 mt-1 leading-relaxed font-sans">{item.details}</p>

                        <div className="mt-2.5 pt-2 border-t border-gray-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[9.5px]">
                          <span className="text-teal-500 font-medium">✨ Check task: <span className="text-gray-300">{item.task}</span></span>
                          <span className="text-gray-500 self-end sm:self-auto italic">Click card to focus map</span>
                        </div>

                        {item.dishRecommendation && (
                          <div className="mt-2.5 p-2 bg-amber-500/5 border border-amber-500/10 rounded-lg flex items-center space-x-2 text-[10px] text-amber-300 font-sans">
                            <Utensils className="h-3 w-3 text-amber-400 shrink-0" />
                            <span>Recommended Food: <b>{item.dishRecommendation}</b></span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Share trip plan link */}
              <button
                onClick={() => {
                  const url = `${window.location.origin}${window.location.pathname}?plan=${activePlan.id}`;
                  navigator.clipboard.writeText(url);
                  const event = new CustomEvent('add_notification', {
                    detail: { text: `Itinerary link for "${activePlan.name.split(' ')[0]}" copied to clipboard! Share with friends.`, type: 'success' }
                  });
                  window.dispatchEvent(event);
                }}
                className="w-full bg-[#111622] hover:bg-gray-800 border border-gray-850 p-3 rounded-xl flex items-center justify-center space-x-2 text-xs uppercase tracking-wider font-semibold text-gray-300 hover:text-white transition-all shrink-0 shadow-md group"
              >
                <Share2 className="h-4 w-4 text-teal-400 group-hover:scale-110 transition-transform" />
                <span>Copy & Share {activePlan.name.split(' ')[0]} Itinerary</span>
              </button>
            </div>

            {/* Center Column: Live interactive Map */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <div className="bg-[#090d14] border border-gray-850 rounded-xl relative overflow-hidden flex-1 aspect-square lg:aspect-auto min-h-[350px] flex flex-col">
                
                {/* Leaflet canvas frame */}
                <div ref={mapContainerRef} className="w-full flex-1 z-10" style={{ background: '#07090e' }} />

                {/* Custom map pointer overlays */}
                <div className="absolute top-3 left-3 z-20 bg-gray-950/90 border border-gray-800/80 px-2.5 py-1.5 rounded-lg text-[9px] uppercase tracking-wider text-gray-400 flex items-center space-x-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                  <span>Map Connected Live</span>
                </div>

                {/* Map quick guides */}
                <div className="absolute bottom-12 left-3 z-20 bg-gray-950/85 border border-gray-800/80 px-2.5 py-1.5 rounded-lg text-[8.5px] text-gray-400 max-w-[180px] pointer-events-none hidden sm:block">
                  💡 <b>Quick Tip:</b> Click pins on the map to see activity timing and recommendations instantly.
                </div>

                {/* Info bar at bottom of map */}
                <div className="p-3 bg-[#0d121c] border-t border-gray-800/80 text-left z-20 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>Coordinates: {activePlan.centerCoords[0]}° N, {activePlan.centerCoords[1]}° E</span>
                  <span className="text-teal-400 font-bold">Interactive Pins</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive traveler checklist / task manager */}
            <div className="lg:col-span-3 bg-gray-950/30 border border-gray-850 rounded-xl p-4 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-gray-800/40">
                  <h5 className="text-xs uppercase tracking-wider text-gray-300 font-bold flex items-center space-x-1.5">
                    <CheckSquare className="h-4 w-4 text-teal-400" />
                    <span>Traveler Task Checklist</span>
                  </h5>
                  <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded font-mono font-bold">
                    {currentTasks.filter(t => t.done).length}/{currentTasks.length} Done
                  </span>
                </div>
                
                <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                  Tick off items, food recommendation goals, and highlights as you complete them during your tour!
                </p>

                {/* List scroll */}
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1 scrollbar-thin">
                  {currentTasks.map((task, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleTask(activeKey, idx)}
                      className={`p-2.5 rounded-lg border flex items-start space-x-2.5 transition-all cursor-pointer text-left ${
                        task.done
                          ? 'bg-teal-500/5 border-teal-500/20 opacity-55'
                          : 'bg-gray-950/60 border-gray-900 hover:border-gray-800'
                      }`}
                    >
                      <span className={`h-4 w-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                        task.done ? 'bg-teal-500 border-teal-500 text-gray-950' : 'border-gray-700 hover:border-teal-400'
                      }`}>
                        {task.done && <Check className="h-3 w-3 stroke-[3px]" />}
                      </span>
                      <span className={`text-[10.5px] leading-snug flex-1 ${task.done ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                        {task.text}
                      </span>
                      
                      {/* Delete custom tasks */}
                      {idx >= activeDay.items.length && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeTask(activeKey, idx);
                          }}
                          className="text-gray-500 hover:text-red-400 transition-colors p-0.5"
                          title="Delete custom task"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  {currentTasks.length === 0 && (
                    <div className="text-center py-6 text-gray-600 text-[11px]">
                      No tasks assigned for today. Add one below!
                    </div>
                  )}
                </div>
              </div>

              {/* Add custom traveler task */}
              <div className="space-y-2 pt-3 border-t border-gray-950">
                <label className="text-[9px] uppercase tracking-wider text-gray-500 block text-left">Add your own task</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="e.g. Try local fresh tea..."
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') addNewTask();
                    }}
                    className="flex-1 bg-[#090d14] border border-gray-850 rounded-lg px-2.5 py-2 text-xs text-gray-300 placeholder-gray-600 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                  <button
                    onClick={addNewTask}
                    className="bg-teal-500 hover:bg-teal-400 text-gray-950 px-2.5 rounded-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                    title="Add Custom Task"
                  >
                    <Plus className="h-4 w-4 stroke-[3px]" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
