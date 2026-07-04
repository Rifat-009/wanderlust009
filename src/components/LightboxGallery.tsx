import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Play, Pause, MapPin, Star, Calendar, Users } from 'lucide-react';

interface LightboxGalleryProps {
  isOpen: boolean;
  onClose: () => void;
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
}

export default function LightboxGallery({
  isOpen,
  onClose,
  title,
  location,
  rating,
  description,
  images,
  initialIndex = 0,
  metaDetails
}: LightboxGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  // Sync index with initial index on open
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setIsPlaying(false);
    }
  }, [isOpen, initialIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images]);

  // Autoplay functionality
  useEffect(() => {
    if (isPlaying && isOpen) {
      autoplayTimer.current = setInterval(() => {
        handleNext();
      }, 3500); // cycle every 3.5s
    } else {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    }
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isPlaying, isOpen, currentIndex, images]);

  if (!isOpen || images.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 backdrop-blur-md select-none overflow-hidden"
        id="lightbox-container"
      >
        {/* HEADER RAIL */}
        <div className="flex items-center justify-between p-4 md:p-6 bg-gradient-to-b from-black/80 to-transparent z-10">
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] text-teal-400 font-mono tracking-widest uppercase font-bold">Wanderlust Gallery</span>
            <h3 className="text-white text-sm md:text-base font-serif font-semibold tracking-wide truncate max-w-xs md:max-w-xl">{title}</h3>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Play/Pause Slideshow Button */}
            <button
              onClick={togglePlay}
              className={`flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-full border border-gray-800 bg-[#0e1320]/60 hover:bg-gray-800/80 transition-all text-gray-300 hover:text-white shadow-lg`}
              title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
              id="lightbox-btn-autoplay"
            >
              {isPlaying ? <Pause className="h-4.5 w-4.5 text-teal-400 animate-pulse" /> : <Play className="h-4.5 w-4.5" />}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-full border border-gray-800 bg-[#0e1320]/60 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-400 transition-all text-gray-300 shadow-lg"
              title="Close Gallery (Esc)"
              id="lightbox-btn-close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* MAIN VIEWER */}
        <div className="relative flex-1 flex items-center justify-center px-4 md:px-12">
          {/* Navigation - Prev */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 z-10 flex items-center justify-center h-12 w-12 md:h-14 md:w-14 rounded-full border border-gray-800 bg-[#0e1320]/40 hover:bg-[#0e1320]/80 transition-all text-gray-300 hover:text-teal-400 shadow-2xl"
            title="Previous Image"
            id="lightbox-btn-prev"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Active Image Canvas */}
          <div className="w-full h-full max-w-5xl max-h-[60vh] md:max-h-[70vh] flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`${title} - view ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-gray-800/40"
              />
            </AnimatePresence>

            {/* Image Count Indicator */}
            <div className="absolute top-4 right-4 bg-black/70 border border-gray-800 px-3 py-1 rounded-full text-[10px] font-mono text-gray-400">
              {currentIndex + 1} / {images.length}
            </div>
          </div>

          {/* Navigation - Next */}
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 z-10 flex items-center justify-center h-12 w-12 md:h-14 md:w-14 rounded-full border border-gray-800 bg-[#0e1320]/40 hover:bg-[#0e1320]/80 transition-all text-gray-300 hover:text-teal-400 shadow-2xl"
            title="Next Image"
            id="lightbox-btn-next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* FOOTER METADATA PANEL & THUMBNAILS */}
        <div className="bg-gradient-to-t from-black via-black/95 to-transparent pt-6 pb-4 md:pb-6 px-4 md:px-12 space-y-4">
          
          {/* Thumbnail Track */}
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 px-4 max-w-xl mx-auto scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`relative h-12 w-18 md:h-14 md:w-22 rounded-lg overflow-hidden border shrink-0 transition-all ${
                    idx === currentIndex 
                      ? 'border-teal-400 scale-105 shadow-[0_0_12px_rgba(45,212,191,0.3)]' 
                      : 'border-gray-800 opacity-40 hover:opacity-80'
                  }`}
                  id={`lightbox-thumb-${idx}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Location & Details card overlay */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="max-w-4xl mx-auto bg-[#0b0f19]/80 border border-gray-800/80 p-4 md:p-5 rounded-2xl backdrop-blur-md shadow-2xl flex flex-col md:flex-row justify-between gap-4"
          >
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center text-teal-400 text-xs font-semibold">
                  <MapPin className="h-3.5 w-3.5 mr-1 shrink-0" />
                  {location}
                </span>

                {rating > 0 && (
                  <span className="flex items-center bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                    <Star className="h-3 w-3 fill-yellow-400 mr-1" />
                    {rating.toFixed(1)}
                  </span>
                )}

                {/* Subtitle custom tags */}
                {metaDetails?.duration && (
                  <span className="flex items-center bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-[10px] font-semibold">
                    <Calendar className="h-3 w-3 mr-1" />
                    {metaDetails.duration}
                  </span>
                )}

                {metaDetails?.groupSize && (
                  <span className="flex items-center bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded text-[10px] font-semibold">
                    <Users className="h-3 w-3 mr-1" />
                    Max {metaDetails.groupSize}
                  </span>
                )}
              </div>

              <h4 className="text-white text-base md:text-lg font-serif font-bold tracking-wide">{title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 md:line-clamp-none">{description}</p>
            </div>

            {/* Quick action button or badge context */}
            {metaDetails?.priceLabel && (
              <div className="flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end gap-2 shrink-0 border-t md:border-t-0 md:border-l border-gray-800/80 pt-3 md:pt-0 md:pl-5 min-w-[120px]">
                <div className="text-left md:text-right">
                  <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">Value Tier</span>
                  <p className="text-lg font-bold font-mono text-white">{metaDetails.priceLabel}</p>
                </div>
                {metaDetails.season && (
                  <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                    {metaDetails.season}
                  </span>
                )}
              </div>
            )}
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
