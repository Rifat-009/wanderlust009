import React, { useState } from 'react';
import { Compass, BookOpen, Search, MapPin, Bell, Calendar, HelpCircle, AlertCircle, Menu, X, Coins, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Notification, Booking } from '../types';

interface NavbarProps {
  onNavClick: (tab: 'explore' | 'map' | 'bookings' | 'ai-planner' | 'contact') => void;
  activeTab: string;
  notifications: Notification[];
  bookings: Booking[];
  onOpenAiPlanner: () => void;
  clearNotifications: () => void;
  currency: 'USD' | 'BDT' | 'EUR';
  onCurrencyChange: (currency: 'USD' | 'BDT' | 'EUR') => void;
}

export default function Navbar({
  onNavClick,
  activeTab,
  notifications,
  bookings,
  onOpenAiPlanner,
  clearNotifications,
  currency,
  onCurrencyChange
}: NavbarProps) {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleMobileNav = (tab: any) => {
    setShowMobileMenu(false);
    onNavClick(tab);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0c1017]/90 backdrop-blur-md border-b border-gray-800/40 px-4 md:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Links - Desktop */}
        <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.2em] font-medium text-gray-400">
          <button 
            id="nav-explore-btn"
            onClick={() => onNavClick('explore')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'explore' ? 'text-white font-semibold' : ''}`}
          >
            Explore
          </button>
          <button 
            id="nav-map-btn"
            onClick={() => onNavClick('map')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'map' ? 'text-white font-semibold' : ''}`}
          >
            Interactive Map
          </button>
          <button 
            id="nav-curator-btn"
            onClick={() => onNavClick('contact')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'contact' ? 'text-white font-semibold' : ''}`}
          >
            Contact Us
          </button>
        </nav>

        {/* Mobile Hamburger Trigger */}
        <button 
          id="mobile-menu-trigger"
          onClick={() => setShowMobileMenu(true)}
          className="md:hidden p-1.5 text-gray-400 hover:text-white"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Brand Center Pin Logo */}
        <button 
          id="nav-logo-btn"
          onClick={() => onNavClick('explore')}
          className="flex flex-col items-center justify-center space-y-1 focus:outline-none"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-md animate-ping" />
            <MapPin className="h-7 w-7 text-teal-400 relative z-10 hover:scale-110 transition-transform" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-serif text-teal-400 font-bold">Wanderlust</span>
        </button>

        {/* Right Links & Utilities */}
        <div className="flex items-center space-x-3 md:space-x-6">
          <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.2em] font-medium text-gray-400">
            <button 
              id="nav-ai-planner-btn"
              onClick={onOpenAiPlanner}
              className="flex items-center space-x-2 text-teal-400 hover:text-teal-300 transition-colors uppercase font-semibold"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
              <span>AI Curation</span>
            </button>
            <button 
              id="nav-bookings-btn"
              onClick={() => onNavClick('bookings')}
              className={`hover:text-white transition-colors uppercase flex items-center space-x-1.5 ${activeTab === 'bookings' ? 'text-white font-semibold' : ''}`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Journeys ({bookings.length})</span>
            </button>
          </nav>

          {/* Dynamic Currency Dropdown */}
          <div className="relative">
            <button
              id="currency-selector"
              onClick={() => {
                setShowCurrencyDropdown(!showCurrencyDropdown);
                setShowNotifDropdown(false);
              }}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-gray-900/80 border border-gray-800 rounded-lg text-xs font-semibold text-teal-400 hover:border-teal-500/35 transition-colors"
              title="Change Preferred Currency"
            >
              <Coins className="h-3.5 w-3.5 text-gray-500" />
              <span className="uppercase font-mono">
                {currency === 'BDT' ? '৳ BDT' : currency === 'EUR' ? '€ EUR' : '$ USD'}
              </span>
            </button>

            <AnimatePresence>
              {showCurrencyDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowCurrencyDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-40 bg-[#121824] border border-gray-800 rounded-xl shadow-2xl z-50 p-1.5 space-y-1"
                  >
                    {[
                      { code: 'BDT', symbol: '৳', label: 'Taka (Bangladesh)' },
                      { code: 'USD', symbol: '$', label: 'Dollar (US)' },
                      { code: 'EUR', symbol: '€', label: 'Euro (Europe)' }
                    ].map((item) => (
                      <button
                        key={item.code}
                        onClick={() => {
                          onCurrencyChange(item.code as any);
                          setShowCurrencyDropdown(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-left rounded-lg text-xs transition-colors ${
                          currency === item.code 
                            ? 'bg-teal-500/10 text-teal-400 font-semibold' 
                            : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                        }`}
                      >
                        <span className="font-mono font-bold">{item.symbol} {item.code}</span>
                        <span className="text-[10px] text-gray-500">{item.code === 'BDT' ? '৳' : ''}</span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Real-time Notifications Bell */}
          <div className="relative">
            <button 
              id="nav-notifications-bell"
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowCurrencyDropdown(false);
              }}
              className="relative p-1.5 rounded-full hover:bg-gray-800/60 text-gray-400 hover:text-white transition-colors"
            >
              <Bell className="h-5 w-5" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              )}
            </button>

            <AnimatePresence>
              {showNotifDropdown && (
                <>
                  {/* Backdrop */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifDropdown(false)} />
                  
                  {/* Dropdown Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 bg-[#121824] border border-gray-800 rounded-xl shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-800/60 flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase">Live Updates</span>
                      {notifications.length > 0 && (
                        <button 
                          onClick={clearNotifications}
                          className="text-[10px] text-gray-500 hover:text-white uppercase tracking-wider"
                        >
                          Clear All
                        </button>
                      )}
                    </div>
                    
                    <div className="max-h-64 overflow-y-auto divide-y divide-gray-800/40">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-xs text-gray-500 flex flex-col items-center justify-center space-y-2">
                          <Compass className="h-5 w-5 text-gray-600 animate-spin-slow" />
                          <span>No alerts. Monitoring live flights & room quotas...</span>
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div key={notif.id} className="p-3.5 hover:bg-gray-800/30 transition-colors flex items-start space-x-2.5">
                            {notif.type === 'urgent' ? (
                              <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-teal-400 shrink-0 mt-1.5" />
                            )}
                            <div className="space-y-1">
                              <p className="text-xs text-gray-300 leading-normal">{notif.text}</p>
                              <span className="text-[10px] text-gray-500 block">{notif.timestamp}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {showMobileMenu && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40 md:hidden"
              onClick={() => setShowMobileMenu(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#0a0d14] border-r border-gray-800/80 z-50 p-6 flex flex-col justify-between md:hidden shadow-2xl"
            >
              <div className="space-y-8">
                {/* Drawer Header */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif font-bold tracking-[0.25em] text-teal-400">WANDERLUST</span>
                  <button onClick={() => setShowMobileMenu(false)} className="text-gray-400 hover:text-white">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col space-y-4">
                  <button 
                    onClick={() => handleMobileNav('explore')}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm transition-all ${activeTab === 'explore' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-gray-400'}`}
                  >
                    Explore Portals
                  </button>
                  <button 
                    onClick={() => handleMobileNav('map')}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm transition-all ${activeTab === 'map' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-gray-400'}`}
                  >
                    Aeronautical Maps
                  </button>
                  <button 
                    onClick={() => {
                      setShowMobileMenu(false);
                      onOpenAiPlanner();
                    }}
                    className="flex items-center space-x-2 text-teal-400 py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-teal-500/5 transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>AI Trip Planner</span>
                  </button>
                  <button 
                    onClick={() => handleMobileNav('bookings')}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm transition-all ${activeTab === 'bookings' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-gray-400'}`}
                  >
                    My Journeys ({bookings.length})
                  </button>
                  <button 
                    onClick={() => handleMobileNav('contact')}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm transition-all ${activeTab === 'contact' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-gray-400'}`}
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Mobile Drawer Footer info */}
              <div className="border-t border-gray-800/60 pt-4 text-[10px] text-gray-500 space-y-1">
                <span>Wanderlust Secure System</span>
                <p>Support for Cox's Bazar, Sajek & worldwide corridors.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
