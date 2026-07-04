import React from 'react';
import { Award, Sparkles, Check, Gift, HelpCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface GeniusLoyaltyBarProps {
  bookingsCount: number;
}

export default function GeniusLoyaltyBar({ bookingsCount }: GeniusLoyaltyBarProps) {
  // Determine Genius level based on actual booking list length
  const level = bookingsCount === 0 ? 1 : bookingsCount <= 2 ? 2 : 3;
  const geniusDiscountPercentage = level === 1 ? 10 : level === 2 ? 15 : 20;
  
  // Perks and goals calculations
  const perks = {
    1: [
      '10% discount on standard room rates',
      'Exclusive member-only deals access'
    ],
    2: [
      '15% discount on standard room rates',
      'Free continental breakfast buffet on selected stays',
      'Dedicated local helpdesk access'
    ],
    3: [
      '20% discount on standard room rates',
      'Free continental breakfast buffet on selected stays',
      'Free premium airport transfers & private shuttles',
      'Priority 24/7 customer concierge services'
    ]
  };

  // Progress towards next level
  let progressPercentage = 0;
  let textToNext = '';
  
  if (level === 1) {
    // Needs 1 booking to reach level 2
    progressPercentage = 0;
    textToNext = 'Book your first stay to unlock Genius Level 2 perks!';
  } else if (level === 2) {
    // 1-2 bookings. Needs 3 to reach level 3
    const needed = 3 - bookingsCount;
    progressPercentage = (bookingsCount / 3) * 100;
    textToNext = `Complete ${needed} more booking${needed > 1 ? 's' : ''} to unlock ultimate Genius Level 3 VIP benefits!`;
  } else {
    progressPercentage = 100;
    textToNext = 'You have unlocked the highest elite tier, Genius Level 3! Enjoy full VIP benefits.';
  }

  return (
    <div id="genius-loyalty-panel" className="w-full max-w-7xl mx-auto px-6 mb-8">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#00224d] via-[#003b95] to-[#0052cc] border border-blue-500/30 rounded-2xl p-6 shadow-xl">
        {/* Background Booking.com brand abstract element */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-64 h-64 bg-blue-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left Block: Genius branding */}
          <div className="space-y-3.5 max-w-xl">
            <div className="flex items-center space-x-2.5">
              <div className="h-9 w-9 bg-yellow-400 text-[#003580] rounded-xl flex items-center justify-center font-black text-lg shadow">
                G
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-white text-sm font-bold tracking-wide">Genius Loyalty Program</span>
                  <span className="bg-yellow-400 text-gray-950 font-bold text-[10px] uppercase px-2 py-0.5 rounded-full">
                    Level {level} Active
                  </span>
                </div>
                <p className="text-blue-100 text-[11px]">Save automatically on selected accommodations worldwide</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-white font-semibold text-sm">Your Current Level {level} Perks:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {perks[level].map((perk, idx) => (
                  <li key={idx} className="flex items-start text-xs text-blue-50">
                    <Check className="h-4 w-4 text-yellow-400 shrink-0 mr-2 mt-0.5" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Block: Progress meter */}
          <div className="w-full lg:w-96 bg-black/30 border border-white/10 p-5 rounded-xl space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-yellow-400 font-bold flex items-center space-x-1">
                <Award className="h-4 w-4 mr-1 text-yellow-400" />
                <span>Genius Progress</span>
              </span>
              <span className="text-gray-300 font-mono text-[10px]">
                {bookingsCount} stay{bookingsCount !== 1 ? 's' : ''} completed
              </span>
            </div>

            <div className="space-y-1.5">
              {/* Progress bar */}
              <div className="h-2 w-full bg-blue-950 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(Math.max(progressPercentage, 10), 100)}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-full"
                />
              </div>

              <div className="flex justify-between text-[10px] text-blue-200">
                <span>Level 1</span>
                <span>Level 2</span>
                <span>Level 3 (VIP)</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-200 leading-normal italic">
              {textToNext}
            </p>
          </div>
        </div>

        {/* Dynamic booking.com brand notification bar */}
        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-blue-100">
          <span className="flex items-center space-x-1.5">
            <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
            <span>Genius discounts of <b>{geniusDiscountPercentage}%</b> are automatically calculated at checkout!</span>
          </span>
          <span className="hidden sm:inline-block font-mono text-[9px] uppercase tracking-wider text-yellow-400 bg-yellow-400/15 px-2 py-0.5 rounded border border-yellow-400/25">
            Booking.com Verified Partner
          </span>
        </div>
      </div>
    </div>
  );
}
