import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Check, Award, X, MessageSquare, ThumbsUp, Sparkles, Send } from 'lucide-react';
import { Hotel, Notification } from '../types';

interface ReviewsDrawerProps {
  hotel: Hotel;
  onClose: () => void;
  onAddNotification: (notif: Notification) => void;
}

// Predefined context-aware reviews for each hotel
const PRESET_REVIEWS: Record<string, { author: string; date: string; rating: number; title: string; content: string; metrics: { service: number; cleanliness: number; location: number; comfort: number } }[]> = {
  'h-cox-1': [
    {
      author: "Tawsif Tibro",
      date: "June 25, 2026",
      rating: 5,
      title: "Phenomenal Sunset Views",
      content: "The sunset view from the Infinity Pool is absolutely breathtaking. Staff went out of their way to make our anniversary special. Highly recommended!",
      metrics: { service: 5, cleanliness: 5, location: 5, comfort: 4 }
    },
    {
      author: "Sarah J. Benson",
      date: "May 14, 2026",
      rating: 4.5,
      title: "Excellent service & location",
      content: "Direct access to Cox's Bazar beach was perfect. Rooms were spacious, very modern, and clean. Food options are plentiful.",
      metrics: { service: 5, cleanliness: 4, location: 5, comfort: 5 }
    }
  ],
  'h-syl-1': [
    {
      author: "Zarif Rahman",
      date: "April 18, 2026",
      rating: 5,
      title: "Luxurious Oasis in Sreemangal",
      content: "Grand Sultan is hands down the best resort in Bangladesh. Surrounded by green tea gardens. Playing on the golf course at dawn was unforgettable.",
      metrics: { service: 5, cleanliness: 5, location: 5, comfort: 5 }
    },
    {
      author: "Marcus Miller",
      date: "March 29, 2026",
      rating: 4.8,
      title: "Supreme comfort",
      content: "Deeply calming rainforest vibes. The service matches international 5-star standard perfectly. High tea lounge was great.",
      metrics: { service: 5, cleanliness: 5, location: 4, comfort: 5 }
    }
  ],
  'h-saj-1': [
    {
      author: "Nabila Ishrat",
      date: "June 11, 2026",
      rating: 4.7,
      title: "Waking up above the clouds",
      content: "An absolutely magical mountain experience. Wooden eco cottages were warm and rustic, and the morning view from the Cloud Deck is second to none.",
      metrics: { service: 4, cleanliness: 4, location: 5, comfort: 4 }
    }
  ],
  'h-sun-1': [
    {
      author: "Apurba Roy",
      date: "January 04, 2026",
      rating: 4.6,
      title: "Unmatched Wilderness Experience",
      content: "For a solar-powered eco-lodge deep in the jungle, the amenities are remarkably comfortable. Canal cruise and animal watching were stellar.",
      metrics: { service: 5, cleanliness: 4, location: 5, comfort: 4 }
    }
  ],
  'h-dha-1': [
    {
      author: "Tanvir Ahmed",
      date: "February 22, 2026",
      rating: 4.8,
      title: "Top-tier City Luxury",
      content: "The Sky Buffet had amazing options and the room service was impeccable. Right in the center of Gulshan's secure zone.",
      metrics: { service: 5, cleanliness: 5, location: 5, comfort: 4 }
    }
  ]
};

export default function ReviewsDrawer({ hotel, onClose, onAddNotification }: ReviewsDrawerProps) {
  const [reviews, setReviews] = useState(PRESET_REVIEWS[hotel.id] || [
    {
      author: "Emily Watson",
      date: "June 01, 2026",
      rating: 4.8,
      title: "Exquisite Getaway",
      content: "Superb styling, modern facilities, and top-tier staff. Loved the customized options and location closeness.",
      metrics: { service: 5, cleanliness: 5, location: 4, comfort: 5 }
    }
  ]);

  const [newAuthor, setNewAuthor] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newContent, setNewContent] = useState('');
  const [hasLiked, setHasLiked] = useState<Record<number, boolean>>({});

  const handleLike = (idx: number) => {
    setHasLiked(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newContent || !newTitle) return;

    const submittedReview = {
      author: newAuthor,
      date: "Today",
      rating: newRating,
      title: newTitle,
      content: newContent,
      metrics: { service: 5, cleanliness: 4, location: 5, comfort: 5 }
    };

    setReviews(prev => [submittedReview, ...prev]);

    // System dispatch trigger
    const ratingNotif: Notification = {
      id: `review-notif-${Date.now()}`,
      text: `Your verified traveler review for ${hotel.name} was successfully submitted to TripAdvisor and Google Guides corridors!`,
      type: 'success',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddNotification(ratingNotif);

    // Reset inputs
    setNewAuthor('');
    setNewTitle('');
    setNewContent('');
  };

  // Average sub-metrics
  const avgService = (reviews.reduce((acc, r) => acc + r.metrics.service, 0) / reviews.length).toFixed(1);
  const avgCleanliness = (reviews.reduce((acc, r) => acc + r.metrics.cleanliness, 0) / reviews.length).toFixed(1);
  const avgLocation = (reviews.reduce((acc, r) => acc + r.metrics.location, 0) / reviews.length).toFixed(1);
  const avgComfort = (reviews.reduce((acc, r) => acc + r.metrics.comfort, 0) / reviews.length).toFixed(1);

  return (
    <div className="fixed inset-0 bg-gray-950/80 backdrop-blur-md z-50 flex items-center justify-end" id="reviews-drawer">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="w-full max-w-xl bg-[#0c1017] border-l border-gray-800/80 h-full flex flex-col shadow-2xl relative"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-800/60 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-1">
              <span className="text-teal-400">★</span>
              <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">Verified Traveler Reviews</span>
            </div>
            <h3 className="text-lg font-serif font-bold text-white tracking-wide mt-1">{hotel.name}</h3>
            <p className="text-[11px] text-gray-500">{hotel.location} • {hotel.country}</p>
          </div>
          <button 
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content body Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin scrollbar-thumb-gray-800">
          
          {/* Metrics breakdown card */}
          <div className="p-4 bg-gray-900/30 border border-gray-800/80 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-3xl font-mono font-black text-white">{hotel.rating}</span>
                <span className="text-xs text-gray-500 font-medium ml-1.5">out of 5.0</span>
              </div>
              <div className="flex items-center space-x-1 px-2.5 py-1 bg-teal-500/10 border border-teal-500/20 rounded-lg">
                <Award className="h-3.5 w-3.5 text-teal-400" />
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Exceptional Rating</span>
              </div>
            </div>

            {/* Progress metrics bars */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-[11px]">
              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Impeccable Service</span>
                  <span className="text-white font-mono">{avgService}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500" style={{ width: `${(parseFloat(avgService) / 5) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Room Cleanliness</span>
                  <span className="text-white font-mono">{avgCleanliness}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500" style={{ width: `${(parseFloat(avgCleanliness) / 5) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Elite Comfort</span>
                  <span className="text-white font-mono">{avgComfort}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500" style={{ width: `${(parseFloat(avgComfort) / 5) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Premium Location</span>
                  <span className="text-white font-mono">{avgLocation}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500" style={{ width: `${(parseFloat(avgLocation) / 5) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Reviews list */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-bold text-gray-500">Guest Comments ({reviews.length})</h4>
            
            <div className="space-y-3.5">
              {reviews.map((rev, idx) => (
                <div key={idx} className="p-4 bg-[#0e1320] border border-gray-800/60 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">{rev.author}</span>
                      <span className="text-[10px] text-gray-500 font-mono block">{rev.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`text-xs ${i < Math.floor(rev.rating) ? 'text-teal-400' : 'text-gray-700'}`}>★</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-semibold text-gray-200">{rev.title}</h5>
                    <p className="text-[11px] text-gray-400 leading-relaxed mt-1">{rev.content}</p>
                  </div>

                  {/* Like Button */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-900/80">
                    <div className="flex items-center space-x-1 text-[10px] text-green-400 font-medium">
                      <Check className="h-3 w-3" />
                      <span>Verified Stay</span>
                    </div>
                    <button 
                      onClick={() => handleLike(idx)}
                      className={`flex items-center space-x-1 text-[10px] font-mono px-2 py-1 rounded border transition-all ${
                        hasLiked[idx] 
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' 
                          : 'text-gray-500 border-gray-850 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="h-2.5 w-2.5" />
                      <span>{hasLiked[idx] ? 'Liked (1)' : 'Helpful (0)'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add a review form */}
          <form onSubmit={handleSubmit} className="p-4 bg-gray-950/60 border border-gray-850 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4 text-teal-400" />
              <h4 className="text-xs uppercase tracking-wider font-bold text-white">Share Your Stay</h4>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-semibold">Your Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Aryan Rifat"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full bg-[#0c1017] border border-gray-800 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-teal-500/60"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-semibold">Overall Score</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(parseFloat(e.target.value))}
                  className="w-full bg-[#0c1017] border border-gray-800 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-teal-500/60"
                >
                  <option value={5}>5.0 - Exceptional</option>
                  <option value={4}>4.0 - Excellent</option>
                  <option value={3}>3.0 - Standard</option>
                  <option value={2}>2.0 - Poor</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-semibold">Review Title</label>
              <input 
                type="text"
                required
                placeholder="e.g. Stunning eco comfort!"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#0c1017] border border-gray-800 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-teal-500/60"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-gray-500 uppercase tracking-widest block font-semibold">Detailed Comment</label>
              <textarea 
                rows={3}
                required
                placeholder="How was the check-in? Did the view match the photos?"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full bg-[#0c1017] border border-gray-800 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-teal-500/60 resize-none leading-normal"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-500 text-gray-950 font-bold uppercase tracking-wider py-2.5 rounded-xl text-[10px] hover:bg-teal-400 transition-colors flex items-center justify-center space-x-1.5"
            >
              <Send className="h-3 w-3 text-gray-950" />
              <span>Submit Verified Review</span>
            </button>
          </form>

        </div>
      </motion.div>
    </div>
  );
}
