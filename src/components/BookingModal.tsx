import React, { useState } from 'react';
import { ShieldCheck, Info, X, ChevronRight, Calendar, Users, Ticket, CreditCard, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Hotel, Flight, Tour, Booking, Bus } from '../types';
import { formatPricing, CurrencyRates } from '../lib/api';

interface BookingModalProps {
  item: Hotel | Flight | Tour | Bus;
  type: 'hotel' | 'flight' | 'tour' | 'bus';
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  guestsCount: number;
  currency: 'USD' | 'BDT' | 'EUR';
  rates: CurrencyRates;
  bookingsCount: number;
}

export default function BookingModal({
  item,
  type,
  onClose,
  onConfirmBooking,
  guestsCount,
  currency,
  rates,
  bookingsCount
}: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState('');
  const [roomTier, setRoomTier] = useState<'standard' | 'premium' | 'president'>('standard');
  const [flightSeat, setFlightSeat] = useState<string>('12A');
  const [busSeat, setBusSeat] = useState<string>('A1');

  // Room Tiers details and price factor multipliers
  const roomTiers = {
    standard: { label: 'Superior Garden Room', factor: 1.0, info: 'Inclusive of continental breakfast buffet, high-speed WiFi, standard amenities.' },
    premium: { label: 'Deluxe Ocean Sanctuary', factor: 1.4, info: 'All-inclusive premium beverages, executive airport pick-up, panoramic horizon views, deep relaxation spa pass.' },
    president: { label: 'Presidential Zenith Suite', factor: 2.1, info: 'Personalized 24/7 dedicated butler service, ultimate priority helipad/lounge clearance, champagne check-in, bespoke curated tour guide.' }
  };

  const getMultiplier = () => {
    if (type === 'hotel') {
      return roomTiers[roomTier].factor;
    }
    return 1.0;
  };

  // Genius loyalty discount calculations
  const geniusLevel = bookingsCount === 0 ? 1 : bookingsCount <= 2 ? 2 : 3;
  const geniusDiscountPercentage = geniusLevel === 1 ? 10 : geniusLevel === 2 ? 15 : 20;

  // Pricing Calculations
  const basePrice = type === 'hotel' 
    ? Math.round((item as Hotel).pricePerNight * getMultiplier())
    : type === 'bus'
    ? (item as Bus).price
    : (item as Flight | Tour).price;
  
  const quantity = type === 'hotel' ? 3 : guestsCount; // For hotel, assume 3 nights default
  const subtotal = basePrice * quantity;
  const geniusDiscountAmount = Math.round(subtotal * (geniusDiscountPercentage / 100));
  const subtotalAfterDiscount = subtotal - geniusDiscountAmount;
  const tax = Math.round(subtotalAfterDiscount * 0.12);
  const total = subtotalAfterDiscount + tax;

  const itemTitle = type === 'flight'
    ? `${(item as Flight).airline} Flight`
    : type === 'bus'
    ? `${(item as Bus).operator} Express`
    : (item as Hotel | Tour).name;

  const handleCheckout = () => {
    if (!name || !email) return;
    
    // Create actual final Booking object
    const booking: Booking = {
      id: `TRIP-${Math.floor(100000 + Math.random() * 900000)}`,
      type,
      itemId: item.id,
      title: itemTitle,
      amount: total,
      startDate: new Date(Date.now() + 86400000 * 14).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), // 2 weeks out
      guests: guestsCount,
      details: type === 'hotel' 
        ? `3 Nights Studio Executive Suite • Tier: ${roomTiers[roomTier].label} • Includes Breakfast & Airport Shuttle` 
        : type === 'flight' 
        ? `Direct Flight Corridor • (Economy Comfort Row ${flightSeat})` 
        : type === 'bus'
        ? `Famous Bangladesh Bus Ticket • Seat ${busSeat} (${(item as Bus).busType}) • From ${(item as Bus).startingPoint} to ${(item as Bus).droppingPoint}`
        : `All-Inclusive Guided Expedition Trail • Group size ${guestsCount}`,
      status: 'confirmed',
      bookedAt: new Date().toLocaleDateString()
    };
    
    onConfirmBooking(booking);
    setStep(3); // Success Screen
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={step !== 3 ? onClose : undefined} />

      {/* Main card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-[#0e121c] border border-gray-800 rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-gray-950/20">
          <div>
            <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Wanderlust Secure Ledger</span>
            <h4 className="font-serif text-sm text-white tracking-wide mt-0.5">
              {step === 3 ? 'Trip Confirmed' : 'Journey Checkout Gate'}
            </h4>
          </div>
          {step !== 3 && (
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Dynamic Step Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <AnimatePresence mode="wait">
            {step === 1 && (
              /* STEP 1: REVIEW PRICING & SELECTION */
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                {/* Item Details */}
                <div className="flex space-x-4 p-3 bg-gray-950/40 border border-gray-800/60 rounded-xl">
                  <img 
                    src={(item as any).images?.[0] || (item as any).image || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80'} 
                    referrerPolicy="no-referrer"
                    alt={itemTitle} 
                    className="w-20 h-20 object-cover rounded-lg shrink-0"
                  />
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded-full inline-block font-semibold">
                        {type}
                      </span>
                      <h5 className="font-serif text-xs text-white mt-1.5 leading-snug">{itemTitle}</h5>
                      <span className="text-[10px] text-gray-500 block mt-0.5">{(item as any).location || (item as any).from + ' to ' + (item as any).to}</span>
                    </div>
                  </div>
                </div>

                {/* Hotel Room Tier Selection Widget OR Flight Seat Map selector */}
                {type === 'hotel' && (
                  <div className="space-y-3 p-4 bg-gray-900/60 border border-gray-800 rounded-xl">
                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Premium Room Suite Tier</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'standard', label: 'Superior', extra: '+0%' },
                        { id: 'premium', label: 'Deluxe', extra: '+40%' },
                        { id: 'president', label: 'Presidential', extra: '+110%' }
                      ].map((tier) => (
                        <button
                          key={tier.id}
                          onClick={() => setRoomTier(tier.id as any)}
                          className={`p-2.5 rounded-lg border text-xs font-semibold flex flex-col items-center justify-center transition-all ${
                            roomTier === tier.id 
                              ? 'bg-teal-500/10 border-teal-400 text-teal-300' 
                              : 'bg-[#121622] border-gray-800 text-gray-400 hover:text-white'
                          }`}
                        >
                          <span>{tier.label}</span>
                          <span className="text-[9px] text-gray-500 font-mono font-medium">{tier.extra}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-gray-400 leading-normal italic bg-gray-950/40 p-2 rounded border border-gray-800/40">
                      {roomTiers[roomTier].info}
                    </p>
                  </div>
                )}

                {type === 'flight' && (
                  <div className="space-y-3 p-4 bg-gray-900/60 border border-gray-800 rounded-xl">
                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Interactive Cabin Seat Selector</span>
                    
                    {/* Simulated visual seat layout */}
                    <div className="grid grid-cols-6 gap-2 bg-gray-950 p-3 rounded-lg border border-gray-800/50 justify-items-center">
                      {['08A', '08B', '08C', '11D', '11F', '12A', '12B', '12C', '14D', '14F', '15A', '15B'].map((seat) => {
                        const isTaken = ['08A', '11D', '14F'].includes(seat);
                        return (
                          <button
                            key={seat}
                            disabled={isTaken}
                            onClick={() => setFlightSeat(seat)}
                            className={`h-8 w-8 text-[9px] font-mono rounded-md flex items-center justify-center transition-colors font-semibold ${
                              isTaken 
                                ? 'bg-red-500/10 border border-red-500/20 text-red-500 cursor-not-allowed' 
                                : flightSeat === seat 
                                ? 'bg-teal-500 text-gray-950 font-bold' 
                                : 'bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700'
                            }`}
                            title={isTaken ? 'Seat occupied' : `Seat ${seat}`}
                          >
                            {seat}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-400">Selected Allocation: <b className="text-white font-mono">{flightSeat}</b> (Aisle Comfort)</span>
                      <div className="flex items-center space-x-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-red-500/45" /> <span className="text-gray-500">Booked</span>
                        <span className="inline-block h-2 w-2 rounded-full bg-teal-400" /> <span className="text-gray-500">Selected</span>
                      </div>
                    </div>
                  </div>
                )}

                {type === 'bus' && (
                  <div className="space-y-3 p-4 bg-gray-900/60 border border-gray-800 rounded-xl">
                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Premium Bus Cabin Seat Selector</span>
                    
                    {/* Simulated visual bus seat layout (2x2 layout common in BD Luxury coaches) */}
                    <div className="grid grid-cols-4 gap-2 bg-gray-950 p-3 rounded-lg border border-gray-800/50 justify-items-center">
                      {['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2', 'E1', 'E2', 'F1', 'F2'].map((seat) => {
                        const isTaken = ['A2', 'C1', 'E2'].includes(seat);
                        return (
                          <button
                            key={seat}
                            disabled={isTaken}
                            onClick={() => setBusSeat(seat)}
                            className={`h-8 w-8 text-[9px] font-mono rounded-md flex items-center justify-center transition-colors font-semibold ${
                              isTaken 
                                ? 'bg-red-500/10 border border-red-500/20 text-red-500 cursor-not-allowed' 
                                : busSeat === seat 
                                ? 'bg-teal-500 text-gray-950 font-bold' 
                                : 'bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700'
                            }`}
                            title={isTaken ? 'Seat occupied' : `Seat ${seat}`}
                          >
                            {seat}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-400">Selected Allocation: <b className="text-white font-mono">{busSeat}</b> (Window View)</span>
                      <div className="flex items-center space-x-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-red-500/45" /> <span className="text-gray-500">Booked</span>
                        <span className="inline-block h-2 w-2 rounded-full bg-teal-400" /> <span className="text-gray-500">Selected</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Secure Seal */}
                <div className="flex items-center space-x-2 text-[10px] text-teal-400 bg-teal-500/5 border border-teal-500/10 p-3 rounded-lg">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Verified dynamic pricing • No hidden booking/currency exchange surcharges.</span>
                </div>

                {/* Detailed pricing receipt with conversion */}
                <div className="space-y-2 border-t border-b border-gray-800/80 py-4">
                  <h6 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">Cost Breakout</h6>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Base Fare ({type === 'hotel' ? '3 Nights' : `${guestsCount} Wanderers`})</span>
                    <span>{formatPricing(subtotal, currency, rates)}</span>
                  </div>
                  {geniusDiscountAmount > 0 && (
                    <div className="flex justify-between text-xs text-amber-400 font-medium">
                      <span className="flex items-center">
                        <Sparkles className="h-3.5 w-3.5 text-amber-400 mr-1.5" />
                        <span>Genius Level {geniusLevel} Discount ({geniusDiscountPercentage}%)</span>
                      </span>
                      <span>-{formatPricing(geniusDiscountAmount, currency, rates)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>VAT & Regulatory Airport/Regional Levy (12%)</span>
                    <span>{formatPricing(tax, currency, rates)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white font-semibold pt-2 border-t border-gray-800/40">
                    <span>Ultimate Total</span>
                    <span className="text-teal-400 font-mono font-bold text-base">{formatPricing(total, currency, rates)}</span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-teal-500 hover:bg-teal-400 text-gray-950 text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-1"
                >
                  <span>Continue to Traveler Details</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              /* STEP 2: TRAVELER INFORMATION FORM */
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Primary Traveler Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Aryan Rifat"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#111622] border border-gray-800 rounded-lg p-3 text-xs text-gray-200 focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Primary Traveler Email Address</label>
                    <input 
                      type="email" 
                      placeholder="aryanrifat1@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#111622] border border-gray-800 rounded-lg p-3 text-xs text-gray-200 focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Special Requests (Allergy, Bedding preferred, Extra bags)</label>
                    <textarea 
                      placeholder="e.g. I prefer a room on a high floor if possible, and vegeterian meals during tours."
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      rows={3}
                      className="w-full bg-[#111622] border border-gray-800 rounded-lg p-3 text-xs text-gray-200 focus:outline-none focus:border-teal-500 resize-none"
                    />
                  </div>
                </div>

                {/* Back Link & Primary Checkout */}
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 border border-gray-800 text-gray-400 hover:text-white text-xs uppercase tracking-wider py-3.5 rounded-xl transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCheckout}
                    disabled={!name || !email}
                    className="flex-[2] bg-teal-500 hover:bg-teal-400 disabled:bg-gray-800 disabled:text-gray-500 text-gray-950 text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-colors"
                  >
                    Secure Lock & Transact
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              /* STEP 3: TRANSACTION SUCCESS SCREEN */
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-6"
              >
                {/* Success Sparkle logo */}
                <div className="relative flex justify-center">
                  <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-xl h-16 w-16 mx-auto" />
                  <div className="h-14 w-14 rounded-full bg-teal-500/10 border border-teal-500/40 flex items-center justify-center text-teal-400 relative z-10 mx-auto">
                    <Ticket className="h-6 w-6" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-bold">Booking Ledger Synced</span>
                  <h5 className="font-serif text-xl text-white">Your Journey is Secured!</h5>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    A confirmation invoice alongside QR boarding passes has been dispatched to <span className="text-gray-200 font-medium">{email}</span>.
                  </p>
                </div>

                {/* Ticket Card Details */}
                <div className="bg-gray-950/50 border border-gray-800/80 rounded-xl p-4 text-left space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 text-[10px] bg-teal-500/10 text-teal-400 rounded-bl font-semibold uppercase tracking-wider border-l border-b border-gray-800">
                    CONFIRMED
                  </div>
                  
                  <div>
                    <span className="text-[9px] text-gray-500 uppercase block">Ticket Identifier</span>
                    <span className="text-xs font-mono text-white font-semibold">TRIP-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase block">Traveler</span>
                      <span className="text-gray-300 font-medium">{name}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase block">Guests count</span>
                      <span className="text-gray-300 font-medium">{guestsCount} Traveler(s)</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-800/40 text-xs">
                    <span className="text-[9px] text-gray-500 uppercase block">Curated Spot</span>
                    <span className="text-teal-400 font-medium">{itemTitle} {type === 'flight' ? `(Seat ${flightSeat})` : type === 'bus' ? `(Seat ${busSeat})` : ''}</span>
                  </div>
                  
                  <div className="pt-1.5 text-xs">
                    <span className="text-[9px] text-gray-500 uppercase block">Total Cost Saved</span>
                    <span className="text-teal-400 font-bold font-mono">{formatPricing(total, currency, rates)}</span>
                  </div>
                </div>

                {/* CTA Close */}
                <button
                  onClick={onClose}
                  className="w-full bg-teal-500 hover:bg-teal-400 text-gray-950 text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-colors"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
