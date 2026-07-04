import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, 
  Hotel, 
  Compass, 
  CheckCircle2, 
  Circle, 
  Calendar, 
  MapPin, 
  Clock, 
  ArrowRight, 
  User, 
  FileText, 
  CheckSquare, 
  Sparkles,
  Ticket,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Bus
} from 'lucide-react';
import { Booking } from '../types';
import { formatPricing, CurrencyRates } from '../lib/api';
import WeatherForecastWidget from './WeatherForecastWidget';

interface TripTimelineProps {
  bookings: Booking[];
  currency: 'USD' | 'BDT' | 'EUR';
  rates: CurrencyRates;
}

export default function TripTimeline({ bookings, currency, rates }: TripTimelineProps) {
  const [expandedStep, setExpandedStep] = useState<string | null>(bookings[0]?.id || null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Parse and sort bookings chronologically
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateA = new Date(a.startDate).getTime();
    const dateB = new Date(b.startDate).getTime();
    return dateA - dateB;
  });

  const getCoordinates = (booking: Booking) => {
    const id = booking.itemId;
    if (id === 'h-cox-1' || id === 't-cxb-1') return { lat: 21.4172, lon: 91.9794 };
    if (id === 'h-syl-1' || id === 't-syl-1') return { lat: 24.3142, lon: 91.7315 };
    if (id === 'h-saj-1') return { lat: 23.3811, lon: 92.2938 };
    if (id === 'h-sun-1' || id === 't-sun-1') return { lat: 21.9497, lon: 89.1833 };
    if (id === 'h-dha-1') return { lat: 23.7925, lon: 90.4154 };
    if (id === 'h-mal-1') return { lat: 5.6723, lon: 73.3512 };
    if (id === 'h-par-1' || id === 't-par-1') return { lat: 48.8566, lon: 2.3522 };
    if (id === 'h-tok-1' || id === 't-tok-1') return { lat: 35.6762, lon: 139.6503 };
    if (id === 'h-bal-1') return { lat: -8.5069, lon: 115.2625 };
    return { lat: 23.6850, lon: 90.3563 };
  };

  const getIcon = (type: 'hotel' | 'flight' | 'tour' | 'bus') => {
    switch (type) {
      case 'flight':
        return <Plane className="h-4 w-4" />;
      case 'hotel':
        return <Hotel className="h-4 w-4" />;
      case 'tour':
        return <Compass className="h-4 w-4" />;
      case 'bus':
        return <Bus className="h-4 w-4" />;
    }
  };

  const getPreTripTasks = (type: 'hotel' | 'flight' | 'tour' | 'bus', id: string) => {
    const items = {
      flight: [
        'Web check-in (opens 48h before)',
        'Verify passport validity (>6 months)',
        'Generate mobile QR boarding pass',
        'Verify cabin baggage allowance limits'
      ],
      hotel: [
        'Check-in is after 2:00 PM standard time',
        'Print hotel confirmation ledger voucher',
        'Have valid ID & credit card ready for deposit',
        'Verify high-speed standard WiFi password'
      ],
      tour: [
        'Verify pickup spot and assembly instructions',
        'Charge camera/smartphone & powerbank',
        'Wear premium, breathable walking footwear',
        'Review tour group safety guidelines'
      ],
      bus: [
        'Arrive at counter 30 mins before departure',
        'Present mobile ticket to ticket counter to print physical slip',
        'Tag luggage with bus supervisor helper',
        'Check assigned seat matches on the coach boarding gate'
      ]
    };
    return items[type];
  };

  const toggleCheckItem = (stepId: string, itemIdx: number) => {
    const key = `${stepId}-${itemIdx}`;
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (sortedBookings.length === 0) return null;

  return (
    <div id="trip-timeline-stepper" className="w-full bg-[#0a0d14] border border-gray-800 rounded-2xl p-6 space-y-6 shadow-xl">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800/60 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#003b95] bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded font-extrabold">
              Trip Itinerary Builder
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-xs text-yellow-400 font-semibold flex items-center">
              <Sparkles className="h-3.5 w-3.5 mr-1 text-yellow-400" />
              <span>Genius Auto-Synced</span>
            </span>
          </div>
          <h3 className="font-serif text-xl text-white font-semibold">Your Interactive Trip Timeline</h3>
          <p className="text-xs text-gray-400">
            Chronological guide of flights, hotel check-ins, and tours for a seamless wandering experience.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-gray-950/40 border border-gray-800/80 px-4 py-3 rounded-xl shrink-0">
          <div className="text-center border-r border-gray-800/60 pr-4">
            <span className="text-[9px] text-gray-500 block uppercase">Total Nodes</span>
            <span className="text-sm font-bold text-white">{bookings.length} step{bookings.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-gray-500 block uppercase">Total Cost</span>
            <span className="text-sm font-bold text-emerald-400 font-mono">
              {formatPricing(bookings.reduce((sum, b) => sum + b.amount, 0), currency, rates)}
            </span>
          </div>
        </div>
      </div>

      {/* Stepper Horizontal Navigation Line for Desktop, stack for mobile */}
      <div className="relative py-4 select-none">
        {/* Connection line */}
        <div className="absolute top-[28px] left-8 right-8 h-1 bg-gray-800 rounded hidden md:block" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          {sortedBookings.map((b, idx) => {
            const isExpanded = expandedStep === b.id;
            const stepNum = idx + 1;
            const coords = getCoordinates(b);

            return (
              <button
                key={b.id}
                onClick={() => setExpandedStep(b.id)}
                className={`flex items-center md:flex-col text-left md:text-center p-3 rounded-xl transition-all border ${
                  isExpanded 
                    ? 'bg-[#003b95]/15 border-blue-500/40 shadow-md' 
                    : 'bg-transparent border-transparent hover:bg-gray-950/40'
                }`}
              >
                {/* Step circle */}
                <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 border-2 font-bold text-xs transition-all ${
                  isExpanded
                    ? 'bg-[#003b95] text-white border-blue-400 scale-110 shadow-lg shadow-blue-500/20'
                    : 'bg-[#121824] text-gray-400 border-gray-800'
                }`}>
                  {getIcon(b.type)}
                </div>

                <div className="ml-3.5 md:ml-0 md:mt-2.5">
                  <span className="text-[9px] text-yellow-400 uppercase tracking-widest font-extrabold block">Step {stepNum} • {b.type}</span>
                  <span className="text-xs font-serif font-semibold text-white leading-tight block truncate max-w-[180px]">{b.title}</span>
                  <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">{b.startDate}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Step Deep Detail Pane */}
      <div className="bg-[#101422]/60 border border-gray-800/60 rounded-xl p-5 space-y-6">
        <AnimatePresence mode="wait">
          {sortedBookings.map((b) => {
            if (expandedStep !== b.id) return null;
            const coords = getCoordinates(b);
            const checklist = getPreTripTasks(b.type, b.id);

            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left Side: Custom Digital Boarding Pass / Voucher */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="border border-dashed border-gray-800 rounded-xl p-4 bg-gray-950/40 space-y-4 relative overflow-hidden">
                    {/* Booking.com styled header stripe */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-blue-500 to-yellow-400" />
                    
                    <div className="flex justify-between items-start pt-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5">
                          <span className="bg-[#003b95] text-white text-[9px] font-extrabold px-2 py-0.5 rounded uppercase">
                            {b.type} pass
                          </span>
                          <span className="text-xs text-gray-500 font-mono">{b.id}</span>
                        </div>
                        <h4 className="font-serif text-lg text-white font-medium">{b.title}</h4>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] text-gray-500 uppercase block">Secure Ledger Pin</span>
                        <span className="text-xs font-mono font-bold text-teal-400 uppercase">SYS-{b.id.split('-')[1] || 'OK'}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed italic border-l-2 border-[#003b95] pl-3">
                      {b.details}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 border-t border-gray-900 text-xs">
                      <div>
                        <span className="text-[9px] text-gray-500 block uppercase">Check-in Date</span>
                        <div className="flex items-center space-x-1.5 text-gray-200 font-medium mt-0.5">
                          <Calendar className="h-3.5 w-3.5 text-[#003b95]" />
                          <span>{b.startDate}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] text-gray-500 block uppercase">Travel Party</span>
                        <div className="flex items-center space-x-1.5 text-gray-200 font-medium mt-0.5">
                          <User className="h-3.5 w-3.5 text-[#003b95]" />
                          <span>{b.guests} Explorer(s)</span>
                        </div>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-[9px] text-gray-500 block uppercase">Status Code</span>
                        <div className="flex items-center space-x-1.5 text-emerald-400 font-bold mt-0.5 uppercase tracking-wider text-[10px]">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>CONFIRMED</span>
                        </div>
                      </div>
                    </div>

                    {/* Simulating Booking QR boarding code */}
                    <div className="pt-4 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-white p-1.5 rounded-lg shrink-0 shadow">
                          <div className="h-14 w-14 border border-gray-200"
                               style={{
                                 backgroundImage: `repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)`,
                                 backgroundSize: '8px 8px'
                               }}
                          />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-gray-400 block font-mono">Digital Boarding Entry Pass</span>
                          <span className="text-[9px] text-gray-500 block">Scan this bar code at checkpoint. High safety standard assured.</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] text-gray-500 block uppercase">Standard Pricing Paid</span>
                        <span className="text-base font-bold text-yellow-400 font-mono">
                          {formatPricing(b.amount, currency, rates)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pre-Trip Checklist checklist interactive panel */}
                  <div className="bg-gray-950/20 border border-gray-800/80 rounded-xl p-4 space-y-3">
                    <div className="flex items-center space-x-2 border-b border-gray-900 pb-2">
                      <CheckSquare className="h-4 w-4 text-yellow-400" />
                      <span className="text-xs font-semibold text-white uppercase tracking-wider">Interactive Pre-Trip Checklist</span>
                    </div>

                    <div className="space-y-2">
                      {checklist.map((task, idx) => {
                        const key = `${b.id}-${idx}`;
                        const isChecked = checkedItems[key] || false;

                        return (
                          <button
                            key={idx}
                            onClick={() => toggleCheckItem(b.id, idx)}
                            className="flex items-start w-full text-left py-1 px-2 rounded hover:bg-gray-900/40 transition-colors text-xs space-x-2.5 text-gray-300"
                          >
                            <span className="mt-0.5 shrink-0">
                              {isChecked ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-400 fill-emerald-400/10" />
                              ) : (
                                <Circle className="h-4 w-4 text-gray-600" />
                              )}
                            </span>
                            <span className={isChecked ? 'line-through text-gray-500' : 'text-gray-300'}>
                              {task}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Side: Live Satellite Destination Weather Sync */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-gray-950/40 border border-gray-800/80 rounded-xl p-4 space-y-3.5">
                    <div>
                      <span className="text-[9px] text-teal-400 font-bold uppercase tracking-widest block">Live Sat-Feed Telemetry</span>
                      <h5 className="text-xs font-semibold text-white mt-0.5">Destination Local Climate Sync</h5>
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Real-time meteorological monitoring of check-in destination coordinates via satellite telemetry.
                      </p>
                    </div>

                    <WeatherForecastWidget 
                      lat={coords.lat}
                      lon={coords.lon}
                      locationName={b.title}
                    />

                    <div className="p-3 bg-[#003b95]/5 border border-blue-500/10 rounded-lg flex items-start space-x-2.5 text-[11px] text-blue-200">
                      <CloudRain className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <b>Travel Tip:</b> Ensure all pre-trip checklist targets are completed at least 24 hours prior to departure for zero-stress transfers.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
