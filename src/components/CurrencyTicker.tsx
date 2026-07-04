import React from 'react';
import { TrendingUp, RefreshCw, Landmark, Zap } from 'lucide-react';
import { CurrencyRates } from '../lib/api';

interface CurrencyTickerProps {
  rates: CurrencyRates;
  currency: 'USD' | 'BDT' | 'EUR';
  onCurrencyChange: (curr: 'USD' | 'BDT' | 'EUR') => void;
}

export default function CurrencyTicker({ rates, currency, onCurrencyChange }: CurrencyTickerProps) {
  // 1 USD to other currencies
  const bdtRate = rates.BDT.toFixed(2);
  const eurRate = (rates.EUR).toFixed(4);

  return (
    <div className="bg-[#090d14] border border-gray-800/80 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl relative overflow-hidden" id="currency-ticker">
      <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-teal-500 to-blue-500" />
      
      <div className="flex items-center space-x-3 w-full md:w-auto">
        <div className="h-9 w-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
          <Landmark className="h-4.5 w-4.5" />
        </div>
        <div>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-mono">Live Exchange Corridors</span>
          <div className="flex items-center space-x-2 mt-0.5">
            <span className="text-xs text-white font-semibold">Frankfurter Satellites</span>
            <span className="inline-flex items-center space-x-0.5 px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 text-[8px] font-bold font-mono uppercase tracking-wider">
              <Zap className="h-2 w-2" /> Live
            </span>
          </div>
        </div>
      </div>

      {/* Ticker tape */}
      <div className="flex flex-wrap items-center gap-3 md:gap-6 w-full md:w-auto justify-start md:justify-end">
        <div className="flex items-center space-x-2 bg-gray-950/60 border border-gray-850 py-1.5 px-3 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 font-bold">1 USD</span>
          <TrendingUp className="h-3 w-3 text-green-400" />
          <span className="text-xs font-mono font-bold text-white">৳{bdtRate} BDT</span>
        </div>

        <div className="flex items-center space-x-2 bg-gray-950/60 border border-gray-850 py-1.5 px-3 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 font-bold">1 USD</span>
          <TrendingUp className="h-3 w-3 text-green-400" />
          <span className="text-xs font-mono font-bold text-white">€{eurRate} EUR</span>
        </div>

        <div className="flex items-center space-x-2 bg-gray-950/60 border border-gray-850 py-1.5 px-3 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 font-bold">1 EUR</span>
          <TrendingUp className="h-3 w-3 text-green-400" />
          <span className="text-xs font-mono font-bold text-white">৳{(rates.BDT / rates.EUR).toFixed(2)} BDT</span>
        </div>

        {/* Dynamic Selector Toggle */}
        <div className="flex items-center space-x-1 bg-gray-900/60 p-1 border border-gray-800 rounded-xl shrink-0">
          {(['BDT', 'USD', 'EUR'] as const).map((curr) => (
            <button
              key={curr}
              onClick={() => onCurrencyChange(curr)}
              className={`text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-lg transition-all ${
                currency === curr
                  ? 'bg-teal-500 text-gray-950 font-semibold shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
