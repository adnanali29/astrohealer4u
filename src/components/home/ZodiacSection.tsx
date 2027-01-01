'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import { useApp } from '@/context/AppContext';
import { ZODIAC_SIGNS, HOROSCOPES_TEXT_BANK, ZodiacSign } from '@/lib/data';

export default function ZodiacSection() {
  const { switchTab, playTone } = useApp();
  const [selectedZodiac, setSelectedZodiac] = useState<ZodiacSign>(ZODIAC_SIGNS[0]);
  const [timeframe, setTimeframe] = useState<'Today' | 'Weekly' | 'Yearly'>('Today');

  const selectSign = (sign: ZodiacSign) => {
    playTone(329.63, 'sine', 0.12);
    setSelectedZodiac(sign);
  };

  const changeTimeframe = (tf: 'Today' | 'Weekly' | 'Yearly') => {
    playTone(392.00, 'sine', 0.08);
    setTimeframe(tf);
  };

  const horoscopeTextIndex = selectedZodiac.name.charCodeAt(0) % 3;
  const horoscopeText = HOROSCOPES_TEXT_BANK[timeframe][horoscopeTextIndex];

  return (
    <div className="py-20 bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="eyebrow text-purple-600">Rashifal</span>
          <h2 className="text-3xl font-serif text-stone-800">Your Horoscope</h2>
          <p className="text-stone-500 max-w-xl mx-auto font-normal text-sm">
            Choose your sign to read your horoscope.
          </p>
        </div>

        {/* Zodiac Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3 mb-10">
          {ZODIAC_SIGNS.map(sign => {
            const isSel = selectedZodiac.name === sign.name;
            return (
              <button
                key={sign.name}
                onClick={() => selectSign(sign)}
                className={`p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 transform hover:-translate-y-1 border ${
                  isSel
                    ? 'bg-gradient-to-tr from-purple-100 via-purple-50 to-rose-50 border-purple-300 shadow-md'
                    : 'bg-white hover:bg-stone-50 hover:border-stone-200 border-stone-200/40'
                }`}
              >
                <span className={`text-2xl ${isSel ? 'text-purple-800' : 'text-purple-600'}`}>{sign.symbol}{'\uFE0F'}</span>
                <span className="text-sm font-medium text-stone-800 block w-full text-center tracking-tight">{sign.name}</span>
                <span className="text-xs text-stone-500 block truncate">{sign.element}</span>
              </button>
            );
          })}
        </div>

        {/* Horoscope Display */}
        <div className="bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-10 shadow-sm max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-300 via-rose-300 to-amber-300" />

          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between border-b border-stone-100 pb-6 mb-6">
            <div className="flex items-center gap-5">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${selectedZodiac.color} flex items-center justify-center text-3xl text-purple-900`}>
                {selectedZodiac.symbol}{'\uFE0F'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-serif font-bold text-stone-800">{selectedZodiac.name}</h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border border-stone-200/20 bg-gradient-to-tr ${selectedZodiac.color} ${selectedZodiac.text}`}>
                    {selectedZodiac.element}
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-medium">
                  {selectedZodiac.date} • Ruling Planet: {selectedZodiac.rulingPlanet}
                </p>
              </div>
            </div>

            {/* Timeframe Tabs */}
            <div className="flex bg-stone-100/80 p-1 rounded-xl gap-1">
              {(['Today', 'Weekly', 'Yearly'] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => changeTimeframe(tf)}
                  className={`flex-1 md:flex-none px-5 min-h-10 text-sm font-medium rounded-lg transition-all ${
                    timeframe === tf
                      ? 'bg-white text-purple-700 shadow-sm'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <span className="eyebrow text-purple-700">{timeframe} for {selectedZodiac.name}</span>
              <p className="text-stone-700 leading-relaxed font-normal text-base">{horoscopeText}</p>
              <p className="text-sm text-stone-600">&quot;{selectedZodiac.description}&quot;</p>
            </div>

            <div className="space-y-4 bg-[#FAF9F5]/60 p-5 rounded-2xl border border-stone-100">
              <span className="eyebrow text-rose-700">About this sign</span>
              <div className="space-y-3">
                {[
                  { label: 'Love:', value: selectedZodiac.love },
                  { label: 'Lucky colour:', value: selectedZodiac.aura },
                  { label: 'Lucky number:', value: selectedZodiac.lucky, className: 'text-purple-700 tabular-nums' },
                  { label: 'Best match:', value: selectedZodiac.synergy },
                ].map(({ label, value, className }) => (
                  <div key={label} className="flex justify-between text-sm border-b border-stone-200/40 pb-1.5 last:border-0">
                    <span className="text-stone-500">{label}</span>
                    <span className={`font-semibold text-stone-700 ${className || ''}`}>{value}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => switchTab('consultation')}
                className="btn btn-line w-full px-3"
              >
                Book a reading
                <Icon name="arrow" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
