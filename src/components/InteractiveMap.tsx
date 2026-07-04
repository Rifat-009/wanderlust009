import React, { useState, useEffect } from 'react';
import { MapPin, Plane, ZoomIn, ZoomOut, RotateCcw, Compass, ArrowRight, ShieldCheck, CloudSun, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Hotel } from '../types';
import { formatPricing, CurrencyRates, fetchLiveWeather, WeatherData } from '../lib/api';

interface InteractiveMapProps {
  hotels: Hotel[];
  onSelectHotel: (hotel: Hotel) => void;
  selectedHotel: Hotel | null;
  onBookHotel: (hotel: Hotel) => void;
  currency: 'USD' | 'BDT' | 'EUR';
  rates: CurrencyRates;
}

export default function InteractiveMap({
  hotels,
  onSelectHotel,
  selectedHotel,
  onBookHotel,
  currency,
  rates
}: InteractiveMapProps) {
  const [mapMode, setMapMode] = useState<'bangladesh' | 'international'>('bangladesh');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  // Fetch live weather from free Open-Meteo API when selected pin changes
  useEffect(() => {
    if (selectedHotel && selectedHotel.latitude && selectedHotel.longitude) {
      setLoadingWeather(true);
      setWeather(null);
      fetchLiveWeather(selectedHotel.latitude, selectedHotel.longitude)
        .then(data => {
          setWeather(data);
          setLoadingWeather(false);
        })
        .catch(err => {
          console.warn("Weather load fail", err);
          setLoadingWeather(false);
        });
    } else {
      setWeather(null);
    }
  }, [selectedHotel]);

  // Filter hotels based on selected map mode
  const mapHotels = hotels.filter(h => 
    mapMode === 'bangladesh' ? h.country === 'Bangladesh' : h.country === 'International'
  );

  const handleReset = () => {
    setZoomLevel(1);
    onSelectHotel(null as any);
  };

  return (
    <div className="bg-[#0c1017] border border-gray-800/80 rounded-2xl p-4 md:p-6 shadow-2xl overflow-hidden relative">
      
      {/* Map Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-gray-800/60 gap-4">
        <div>
          <h3 className="text-lg font-serif tracking-wide text-white flex items-center space-x-2">
            <Compass className="h-5 w-5 text-teal-400" />
            <span>Interactive Odyssey Map</span>
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Click pins to inspect hotels, flight corridors, and real-time path routings.
          </p>
        </div>

        {/* Map Switcher */}
        <div className="flex space-x-1.5 bg-gray-900/80 p-1 border border-gray-800 rounded-xl shrink-0 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => { setMapMode('bangladesh'); onSelectHotel(null as any); }}
            className={`text-[10px] md:text-xs uppercase tracking-wider px-3 md:px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
              mapMode === 'bangladesh'
                ? 'bg-teal-500 text-gray-950 font-semibold shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Bangladesh Exploration
          </button>
          <button
            onClick={() => { setMapMode('international'); onSelectHotel(null as any); }}
            className={`text-[10px] md:text-xs uppercase tracking-wider px-3 md:px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
              mapMode === 'international'
                ? 'bg-teal-500 text-gray-950 font-semibold shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            International Gateways
          </button>
        </div>
      </div>

      {/* Map Interactive Grid Area */}
      <div className="relative mt-6 rounded-xl bg-[#090d14] border border-gray-800/50 aspect-video md:aspect-[21/9] w-full overflow-hidden flex items-center justify-center">
        
        {/* Animated Cyber Map Background Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: `radial-gradient(circle, #0e7490 1px, transparent 1px), linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
               backgroundSize: '16px 16px, 32px 32px, 32px 32px'
             }} 
         />

        {/* SVG Styled Vector Map Canvas */}
        <motion.div 
          animate={{ scale: zoomLevel }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="relative w-full h-full"
        >
          {mapMode === 'bangladesh' ? (
            /* BANGLADESH MAP VECTOR LAYOUT */
            <svg viewBox="0 0 1000 450" className="w-full h-full opacity-40 text-gray-800/80" fill="none" stroke="currentColor" strokeWidth="1.5">
              {/* Simplified stylized outline of Bangladesh boundary */}
              <path d="M500,50 L580,60 L620,120 L660,100 L730,150 L780,220 L720,280 L790,340 L820,410 L780,430 L740,410 L700,340 L650,320 L580,330 L530,380 L490,420 L420,380 L320,370 L280,330 L320,300 L250,280 L200,220 L240,150 L280,110 L350,90 L390,120 L440,80 Z" />
              {/* Rivers grid */}
              <path d="M500,50 Q480,180 500,250 T650,320" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 5" className="opacity-50" />
              <path d="M350,90 Q420,150 500,250" stroke="#0891b2" strokeWidth="1.5" className="opacity-40" />
            </svg>
          ) : (
            /* WORLD MAP VECTOR LAYOUT */
            <svg viewBox="0 0 1000 450" className="w-full h-full opacity-35 text-gray-800/80" fill="none" stroke="currentColor" strokeWidth="1">
              {/* Continents outlines (styled minimalist boxes) */}
              {/* North America */}
              <path d="M50,100 L180,100 L220,130 L180,220 L100,200 L50,130 Z" />
              {/* South America */}
              <path d="M180,240 L240,260 L200,410 L160,350 Z" />
              {/* Europe */}
              <path d="M420,80 L520,80 L540,160 L460,180 L410,140 Z" />
              {/* Africa */}
              <path d="M430,200 L530,190 L570,250 L510,360 L460,280 Z" />
              {/* Asia */}
              <path d="M550,80 L880,90 L920,260 L750,300 L680,260 L570,180 Z" />
              {/* Australia */}
              <path d="M800,330 L890,340 L870,410 L790,390 Z" />
            </svg>
          )}

          {/* SVG Flight Corridors Connecting Dhaka (Departure Center) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            {mapHotels.map((hotel) => {
              // Standard coordinates of Dhaka (departure reference) on map coordinates
              const startX = mapMode === 'bangladesh' ? 500 : 610; // Normalized Dhaka spot
              const startY = mapMode === 'bangladesh' ? 225 : 180;
              const endX = hotel.coordinates.x * 10;
              const endY = hotel.coordinates.y * 4.5;
              const isSelected = selectedHotel?.id === hotel.id;

              return (
                <g key={`flight-${hotel.id}`}>
                  {/* Curved Flight Path */}
                  <path
                    d={`M${startX},${startY} Q${(startX + endX) / 2},${Math.min(startY, endY) - 50} ${endX},${endY}`}
                    fill="none"
                    stroke={isSelected ? '#14b8a6' : '#1e293b'}
                    strokeWidth={isSelected ? '2' : '1'}
                    strokeDasharray={isSelected ? '6, 4' : '4, 4'}
                    className={`${isSelected ? 'animate-[dash_2s_linear_infinite]' : 'opacity-60'}`}
                  />
                  {/* Glowing plane node along selected path */}
                  {isSelected && (
                    <circle r="4" fill="#2dd4bf">
                      <animateMotion
                        path={`M${startX},${startY} Q${(startX + endX) / 2},${Math.min(startY, endY) - 50} ${endX},${endY}`}
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Map Departure Core Pointer (Dhaka) */}
          <div 
            className="absolute z-20"
            style={{ 
              left: mapMode === 'bangladesh' ? '50%' : '61%', 
              top: mapMode === 'bangladesh' ? '50%' : '40%' 
            }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="h-3.5 w-3.5 rounded-full bg-teal-500 border-2 border-white flex items-center justify-center shadow-lg relative z-10 animate-pulse">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
              </span>
              <span className="absolute top-4 bg-[#0c1017] border border-gray-800 text-[9px] text-teal-400 font-bold uppercase tracking-wider px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                Dhaka Hub
              </span>
            </div>
          </div>

          {/* Interactive Clickable Pins */}
          {mapHotels.map((hotel) => {
            const isSelected = selectedHotel?.id === hotel.id;
            return (
              <div
                key={hotel.id}
                className="absolute z-20 cursor-pointer group"
                style={{ 
                  left: `${hotel.coordinates.x}%`, 
                  top: `${hotel.coordinates.y}%` 
                }}
                onClick={() => onSelectHotel(hotel)}
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  
                  {/* Pin Node Design */}
                  <motion.div 
                    whileHover={{ scale: 1.15 }}
                    className={`h-7 w-7 rounded-full flex items-center justify-center transition-all shadow-xl ${
                      isSelected 
                        ? 'bg-teal-500 border-2 border-white text-gray-950 scale-110 z-30' 
                        : 'bg-gray-900 border border-gray-700 text-teal-400 hover:border-teal-400'
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                  </motion.div>

                  {/* Pulsing Outer Rings */}
                  {isSelected && (
                    <span className="absolute -inset-1.5 bg-teal-500/30 rounded-full blur-sm animate-ping pointer-events-none" />
                  )}

                  {/* Tiny Name Tag */}
                  <span className={`absolute top-8 text-[9px] bg-gray-950/90 border border-gray-800 text-gray-300 px-2 py-0.5 rounded shadow-lg whitespace-nowrap group-hover:opacity-100 transition-opacity ${
                    isSelected ? 'opacity-100 border-teal-500 text-white font-medium z-30' : 'opacity-40'
                  }`}>
                    {hotel.name.split(' ')[0]} {/* shortened name */}
                  </span>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Floating Utilities */}
        <div className="absolute bottom-4 left-4 z-30 flex items-center space-x-2 bg-gray-950/80 border border-gray-800 p-1.5 rounded-xl">
          <button 
            onClick={() => setZoomLevel(Math.min(zoomLevel + 0.2, 2))}
            className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button 
            onClick={() => setZoomLevel(Math.max(zoomLevel - 0.2, 0.8))}
            className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button 
            onClick={handleReset}
            className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white"
            title="Reset Map"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Legend */}
        <div className="absolute top-4 left-4 z-30 hidden md:flex items-center space-x-4 bg-gray-950/80 border border-gray-800 px-3 py-1.5 rounded-xl text-[10px] tracking-wider uppercase text-gray-400">
          <div className="flex items-center space-x-1">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            <span>HQ Departure</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="h-2 w-2 rounded-full bg-gray-800 border border-gray-700" />
            <span>Luxury Resort Pin</span>
          </div>
        </div>

        {/* Overlay Hover inspection detailed card */}
        <AnimatePresence>
          {selectedHotel && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-4 bottom-4 top-4 w-80 bg-[#121824]/95 backdrop-blur-md border border-gray-800 rounded-xl shadow-2xl z-40 p-4 flex flex-col justify-between overflow-hidden"
            >
              {/* Background decorative element */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
              
              <div className="space-y-3 overflow-y-auto">
                <img 
                  src={selectedHotel.images[0]} 
                  alt={selectedHotel.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-24 object-cover rounded-lg border border-gray-800"
                />
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">{selectedHotel.location}</span>
                    <h4 className="font-serif text-sm text-white mt-0.5 leading-snug">{selectedHotel.name}</h4>
                  </div>
                  <div className="flex items-center text-xs text-amber-400">
                    <span>★</span>
                    <span className="ml-0.5 font-medium text-gray-300">{selectedHotel.rating}</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 leading-normal">{selectedHotel.description}</p>
                
                {/* Real-time Weather Live API connection integration widget */}
                <div className="p-3.5 bg-gray-950/80 border border-gray-850 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <CloudSun className="h-5 w-5 text-teal-400 shrink-0" />
                    <div>
                      <span className="text-[9px] uppercase text-gray-500 block">Live Weather (Open-Meteo)</span>
                      {loadingWeather ? (
                        <span className="text-[10px] text-teal-500 font-semibold block animate-pulse">Requesting satellites...</span>
                      ) : weather ? (
                        <span className="text-[11px] text-gray-200 block font-medium">
                          {weather.conditionText} • <b className="text-teal-400 font-bold font-mono">{weather.temperature}°C</b>
                        </span>
                      ) : (
                        <span className="text-[11px] text-gray-400 block italic">Seasonal average: 26°C</span>
                      )}
                    </div>
                  </div>
                  {weather && (
                    <div className="flex items-center space-x-1 text-[10px] text-gray-400 font-mono">
                      <Wind className="h-3.5 w-3.5 text-gray-500" />
                      <span>{weather.windspeed} km/h</span>
                    </div>
                  )}
                </div>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1">
                  {selectedHotel.amenities.slice(0, 3).map((amenity, i) => (
                    <span key={i} className="text-[9px] text-gray-500 bg-gray-900 border border-gray-800/80 px-2 py-0.5 rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Quota alerts */}
                {selectedHotel.roomsAvailable <= 3 && (
                  <div className="flex items-center space-x-1.5 text-[10px] text-amber-500 font-semibold uppercase tracking-wider bg-amber-500/5 border border-amber-500/20 px-2 py-1 rounded">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />
                    <span>Extreme Demand: Only {selectedHotel.roomsAvailable} Rooms Left!</span>
                  </div>
                )}
              </div>

              {/* Bottom Book controls with dynamic currency formatting */}
              <div className="pt-3 border-t border-gray-800/60 flex items-center justify-between mt-3 shrink-0">
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase">Nightly Cost</span>
                  <span className="text-sm font-semibold text-white">
                    {formatPricing(selectedHotel.pricePerNight, currency, rates)}{' '}
                    <span className="text-[10px] text-gray-500 font-normal">/ night</span>
                  </span>
                </div>
                
                <button
                  onClick={() => onBookHotel(selectedHotel)}
                  className="bg-teal-500 hover:bg-teal-400 text-gray-900 text-[10px] uppercase font-bold tracking-widest px-4 py-2.5 rounded-lg transition-colors flex items-center space-x-1"
                >
                  <span>Lock Cabin</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
