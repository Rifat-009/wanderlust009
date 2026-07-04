import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CloudSun, Wind, Calendar, Thermometer, ChevronDown, ChevronUp } from 'lucide-react';
import { fetchFullWeather, FullWeatherData } from '../lib/api';

interface WeatherForecastWidgetProps {
  lat: number;
  lon: number;
  locationName: string;
}

export default function WeatherForecastWidget({ lat, lon, locationName }: WeatherForecastWidgetProps) {
  const [weatherData, setWeatherData] = useState<FullWeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchFullWeather(lat, lon)
      .then(data => {
        if (active && data) {
          setWeatherData(data);
        }
        if (active) setLoading(false);
      })
      .catch(err => {
        console.warn(`Weather fetch failed for ${locationName}`, err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [lat, lon, locationName]);

  if (loading) {
    return (
      <div className="flex items-center space-x-1.5 py-1 px-2.5 bg-gray-950/40 border border-gray-800/40 rounded-full text-[10px] text-gray-500 font-mono">
        <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
        <span>Satellite sync...</span>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="text-[10px] text-gray-500 italic">
        Weather unavailable
      </div>
    );
  }

  const { current, forecast } = weatherData;

  return (
    <div className="w-full text-left" id={`weather-${locationName.replace(/\s+/g, '-').toLowerCase()}`}>
      {/* Mini toggle bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-1.5 px-3 bg-gray-950/60 hover:bg-gray-900/60 border border-gray-800/60 hover:border-gray-700/60 rounded-xl transition-all text-left group"
      >
        <div className="flex items-center space-x-2">
          <CloudSun className="h-4 w-4 text-teal-400 group-hover:rotate-12 transition-transform" />
          <div className="text-[11px]">
            <span className="text-gray-300 font-medium">{current.temperature}°C</span>
            <span className="text-gray-500 mx-1.5">•</span>
            <span className="text-gray-400 font-sans">{current.conditionText}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-[9px] text-teal-500/80 uppercase font-mono tracking-wider font-semibold">
          <span>5-Day Forecast</span>
          {isOpen ? <ChevronUp className="h-3 w-3 text-teal-500" /> : <ChevronDown className="h-3 w-3 text-teal-500" />}
        </div>
      </button>

      {/* Expandable detailed 5-day forecast drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gray-950/90 border-x border-b border-gray-800/60 rounded-b-xl px-3 py-3 space-y-3"
          >
            {/* Weather Metrics */}
            <div className="flex items-center justify-between text-[10px] text-gray-400 border-b border-gray-900 pb-2 font-mono">
              <div className="flex items-center space-x-1">
                <Wind className="h-3 w-3 text-gray-500" />
                <span>Wind: {current.windspeed} km/h</span>
              </div>
              <div className="flex items-center space-x-1">
                <Thermometer className="h-3 w-3 text-gray-500" />
                <span>Standard Level: High Comfort</span>
              </div>
            </div>

            {/* 5-Day Row list */}
            <div className="space-y-1.5">
              {forecast.map((day, idx) => (
                <div key={idx} className="flex items-center justify-between text-[10px] py-1 px-1.5 hover:bg-gray-900/40 rounded transition-colors">
                  <div className="flex items-center space-x-2 w-20 shrink-0">
                    <span className="text-gray-500 font-mono text-[9px]">{day.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 flex-1 justify-start px-2">
                    <span className="text-sm">{day.icon}</span>
                    <span className="text-gray-400 text-[9px] truncate max-w-[90px]">{day.conditionText}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-right font-mono">
                    <span className="text-gray-200 font-bold">{day.tempMax}°C</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-500">{day.tempMin}°C</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[8px] text-gray-600 text-center uppercase tracking-wider">
              Live Sat-feed from Open-Meteo API
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
