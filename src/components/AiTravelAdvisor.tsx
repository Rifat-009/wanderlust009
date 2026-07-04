import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, MapPin, Calendar, DollarSign, Send, ArrowRight, Loader2, Info, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ItineraryResponse, ItineraryRequest } from '../types';

interface AiTravelAdvisorProps {
  onClose: () => void;
  onBookHotelDirectly: (hotelName: string) => void;
}

const LOADING_STEPS = [
  "Initializing luxury travel curator engine...",
  "Charting custom regional flight corridors...",
  "Inspecting local boutique hotel room allocations...",
  "Aligning high-tea lounges and sunset vistas...",
  "Mapping cultural heritage trail coordinates...",
  "Formatting pristine curation guidelines..."
];

export default function AiTravelAdvisor({ onClose, onBookHotelDirectly }: AiTravelAdvisorProps) {
  // Request forms
  const [destination, setDestination] = useState('Bangladesh (Cox\'s Bazar, Sajek, Sylhet)');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState<'budget' | 'moderate' | 'luxury'>('moderate');
  const [style, setStyle] = useState<'relaxation' | 'adventure' | 'cultural' | 'family' | 'romantic'>('relaxation');
  const [notes, setNotes] = useState('');

  // Results
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedDayTab, setSelectedDayTab] = useState(1);

  // Cycling through loading text steps
  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setCurrentStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 2500);
    } else {
      setCurrentStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setItinerary(null);
    
    try {
      const response = await fetch('/api/gemini/curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination, days, budget, style, notes }),
      });
      const resData = await response.json();
      
      if (resData.data) {
        setItinerary(resData.data);
        setSelectedDayTab(1); // Reset day focus
      } else {
        throw new Error(resData.error || 'Could not generate itinerary.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during travel curation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
      {/* Sidebar Container */}
      <motion.div 
        initial={{ x: '100%', opacity: 0.9 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.9 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-2xl h-full bg-[#0a0d14] border-l border-gray-800/80 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-800/60 flex justify-between items-center bg-gray-950/40 shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="h-8 w-8 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/30">
              <Sparkles className="h-4 w-4 text-teal-400" />
            </div>
            <div>
              <h3 className="font-serif text-base text-white tracking-wide">AI Odyssey Planner</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">Gemini Server-Side Curations</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-white text-xs uppercase tracking-wider"
          >
            Close
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          <AnimatePresence mode="wait">
            {!loading && !itinerary && (
              /* INPUT FORM STEP */
              <motion.div 
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="p-4 bg-teal-500/5 border border-teal-500/20 rounded-xl space-y-1.5">
                  <span className="text-xs text-teal-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Deep AI Curation Engine</span>
                  </span>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Enter your requirements and watch Gemini generate high-fidelity, customized hour-by-hour itineraries with boutique hotels and expert packing list recommendations.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Destination Input */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Dream Destination</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <input 
                        type="text" 
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Cox's Bazar and Sajek Valley, Bangladesh"
                        className="w-full bg-[#101520] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Days & Budget Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Days count */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Duration (Days)</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <select 
                          value={days}
                          onChange={(e) => setDays(Number(e.target.value))}
                          className="w-full bg-[#101520] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-teal-500 appearance-none cursor-pointer"
                        >
                          {[2, 3, 4, 5, 7, 10].map(d => (
                            <option key={d} value={d}>{d} Days</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Budget Tier */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Budget Tier</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <select 
                          value={budget}
                          onChange={(e) => setBudget(e.target.value as any)}
                          className="w-full bg-[#101520] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-teal-500 appearance-none cursor-pointer"
                        >
                          <option value="budget">Backpacker / Cozy Budget</option>
                          <option value="moderate">Premium Moderate</option>
                          <option value="luxury">Ultra Luxury Retreat</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Travel Style Selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Travel Aesthetic</label>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                      {[
                        { id: 'relaxation', label: 'Relax' },
                        { id: 'adventure', label: 'Adventure' },
                        { id: 'cultural', label: 'Cultural' },
                        { id: 'romantic', label: 'Romantic' },
                        { id: 'family', label: 'Family' },
                      ].map(st => (
                        <button
                          key={st.id}
                          onClick={() => setStyle(st.id as any)}
                          className={`text-xs uppercase py-2.5 px-2 rounded-lg border text-center transition-all ${
                            style === st.id
                              ? 'bg-teal-500/10 text-teal-400 border-teal-500/40 font-semibold'
                              : 'bg-transparent text-gray-500 border-gray-800 hover:text-gray-300'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Extra notes */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Specific Desires / Notes (Optional)</label>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. I prefer quiet organic local meals, beach views, and avoiding highly touristy hours."
                      rows={3}
                      className="w-full bg-[#101520] border border-gray-800 rounded-xl p-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  className="w-full bg-teal-500 hover:bg-teal-400 text-gray-950 text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Curate Itinerary</span>
                </button>

                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-start space-x-2">
                    <Info className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
              </motion.div>
            )}

            {loading && (
              /* LOADING STATE */
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 flex flex-col items-center justify-center space-y-6 text-center"
              >
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-xl animate-pulse h-20 w-20" />
                  <Loader2 className="h-10 w-10 text-teal-400 animate-spin relative z-10" />
                </div>
                
                <div className="space-y-1.5 max-w-sm">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-semibold">Gemini Curation active</span>
                  <p className="text-xs text-gray-400 font-mono animate-pulse min-h-[3rem] px-4">
                    "{LOADING_STEPS[currentStepIndex]}"
                  </p>
                </div>
              </motion.div>
            )}

            {itinerary && (
              /* RESULT VIEW STEP */
              <motion.div 
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8 pb-12"
              >
                {/* Back Button */}
                <button 
                  onClick={() => setItinerary(null)}
                  className="text-[10px] text-gray-500 hover:text-white uppercase tracking-wider flex items-center space-x-1.5"
                >
                  <span>← Re-Configure Journey Parameters</span>
                </button>

                {/* Itinerary Title Section */}
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[9px] uppercase tracking-wider bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded-full font-semibold">
                      {budget} budget
                    </span>
                    <span className="text-[9px] uppercase tracking-wider bg-gray-800 border border-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                      {style}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl text-white tracking-wide">{itinerary.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-serif italic">"{itinerary.summary}"</p>
                  <div className="pt-2 text-[10px] uppercase tracking-wider text-gray-500">
                    Estimated Cost Matrix: <span className="text-white font-semibold">{itinerary.estimatedCost}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="p-4 bg-gray-950/60 border border-gray-800 rounded-xl space-y-3">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Trip Highlights</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {itinerary.highlights.map((h, i) => (
                      <div key={i} className="flex items-start space-x-2 text-[11px] text-gray-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Day-by-Day Timeline */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Hourly Timeline</span>
                    {/* Tiny Tabs */}
                    <div className="flex space-x-1.5">
                      {itinerary.days.map((d) => (
                        <button
                          key={d.day}
                          onClick={() => setSelectedDayTab(d.day)}
                          className={`px-3 py-1 rounded text-[11px] transition-all ${
                            selectedDayTab === d.day
                              ? 'bg-teal-500 text-gray-950 font-bold'
                              : 'bg-gray-900 text-gray-500 hover:text-white'
                          }`}
                        >
                          Day {d.day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active day activities */}
                  {itinerary.days.filter(d => d.day === selectedDayTab).map((d) => (
                    <div key={d.day} className="space-y-4">
                      <div className="text-xs uppercase text-teal-400 font-semibold tracking-wide">
                        Day {d.day} Focus: <span className="text-white">{d.theme}</span>
                      </div>
                      
                      <div className="border-l border-gray-800 ml-2.5 pl-5 space-y-6">
                        {d.activities.map((act, idx) => (
                          <div key={idx} className="relative">
                            {/* Marker Node */}
                            <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-teal-400 ring-4 ring-[#0a0d14]" />
                            
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center space-x-2 text-[10px] uppercase tracking-wider">
                                <span className="text-teal-400 font-bold">{act.time}</span>
                                {act.location && (
                                  <>
                                    <span className="text-gray-600">•</span>
                                    <span className="text-gray-500 font-serif lowercase italic">at {act.location}</span>
                                  </>
                                )}
                              </div>
                              <h5 className="text-xs text-white font-semibold">{act.title}</h5>
                              <p className="text-[11px] text-gray-400 leading-relaxed">{act.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Curated Luxury Hotel Recommendations */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Handpicked Hotel Alignments</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {itinerary.hotelSuggestions.map((hot, i) => (
                      <div key={i} className="p-4 bg-gray-950/40 border border-gray-800/80 rounded-xl flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-teal-400 block font-semibold">{hot.priceRange}</span>
                          <h6 className="text-xs text-white font-semibold mt-1">{hot.name}</h6>
                          <p className="text-[11px] text-gray-400 leading-normal mt-1.5">{hot.whyRecommend}</p>
                        </div>
                        
                        <button
                          onClick={() => onBookHotelDirectly(hot.name)}
                          className="mt-3 text-[10px] text-teal-400 hover:text-teal-300 font-semibold flex items-center space-x-1 hover:underline text-left uppercase tracking-wider self-start"
                        >
                          <span>Explore availability</span>
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Local Curator Tips */}
                <div className="p-4 bg-[#101520] border border-gray-800/60 rounded-xl space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold block">Local Secret Guidelines</span>
                  <ul className="space-y-1.5">
                    {itinerary.tips.map((t, idx) => (
                      <li key={idx} className="text-[11px] text-gray-300 flex items-start space-x-2">
                        <span className="text-amber-500 shrink-0 mt-0.5">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
