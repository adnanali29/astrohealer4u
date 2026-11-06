'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { ConsultationService } from '@/lib/data';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';

type ServiceType = ConsultationService;

const CONSULTATION_CATEGORIES = [
  { id: 'all', label: 'All Consultations', icon: '✨' },
  { id: 'kundli', label: 'Kundli & Complete Chart', icon: '🔭' },
  { id: 'career', label: 'Career & Business', icon: '💼' },
  { id: 'marriage', label: 'Marriage & Love Match', icon: '💍' },
  { id: 'wealth', label: 'Wealth & Financial Growth', icon: '💰' },
  { id: 'health', label: 'Health & Dosha Remedies', icon: '🌿' },
];

export default function ConsultationTab() {
  const { playTone, openBooking, services, contactPhone } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const rawNum = contactPhone.replace(/\D/g, '');
  const waNum = rawNum.length === 10 ? `91${rawNum}` : rawNum;

  const filteredServices = useMemo(() => {
    let result = [...services];

    if (selectedCategory !== 'all') {
      result = result.filter(s => {
        const text = (s.title + ' ' + s.desc).toLowerCase();
        if (selectedCategory === 'kundli') return text.includes('chart') || text.includes('kundli') || text.includes('analysis');
        if (selectedCategory === 'career') return text.includes('career') || text.includes('job') || text.includes('business');
        if (selectedCategory === 'marriage') return text.includes('marriage') || text.includes('match') || text.includes('love');
        if (selectedCategory === 'wealth') return text.includes('finance') || text.includes('money') || text.includes('wealth');
        if (selectedCategory === 'health') return text.includes('health') || text.includes('healing') || text.includes('dosha');
        return true;
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q)
      );
    }

    return result;
  }, [services, selectedCategory, searchQuery]);

  // Featured service for Hero Card
  const heroFeaturedService = useMemo(() => {
    return services.find(s => s.id === 's1') || services[0];
  }, [services]);

  return (
    <div className="w-full bg-[#FAF9F5] text-stone-900 min-h-[85vh] py-6 sm:py-10 px-4">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">

        {/* ── ASTROTALK STORE BENCHMARK: ONE SINGLE IMAGE BANNER (NO SUB-CARD) ── */}
        <div
          onClick={() => {
            const target = document.getElementById('consultation-catalog');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full rounded-3xl overflow-hidden shadow-xl border-2 border-amber-400/50 relative cursor-pointer group min-h-[230px] sm:min-h-[280px] md:min-h-[320px] flex items-center bg-stone-950"
        >
          {/* Full-bleed background image with subtle zoom on hover */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1600"
              alt="Vedic Kundli Consultation"
              className="w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
            />
            {/* Deep gradient overlay on the left for crisp text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A18] via-[#0C0A18]/85 md:via-[#0C0A18]/75 to-transparent" />
            {/* Top festive fairy lights / golden border accent */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300 opacity-80" />
          </div>

          {/* Text Content Directly Overlaid on Banner (No Sub-Cards!) */}
          <div className="relative z-10 p-6 sm:p-10 md:p-14 max-w-xl space-y-2 sm:space-y-3 text-left">
            {/* White Tall Headline (matching "NEW ARRIVAL" in Reference Image 2) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight uppercase leading-none drop-shadow-md">
              VEDIC KUNDLI
            </h1>

            {/* Golden Subheadline (matching "Divine Idols Collection" in Reference Image 2) */}
            <p className="text-base sm:text-xl md:text-2xl font-serif font-bold text-[#F5A623] tracking-wide">
              Direct Guidance by Certified Astrologers
            </p>

            {/* Tagline (matching "Bring Home Faith, Peace & Positivity" in Reference Image 2) */}
            <p className="text-xs sm:text-sm text-stone-200 font-light max-w-md leading-relaxed drop-shadow">
              1-on-1 consultations on Career, Marriage & Dosha Analysis with practical, non-fear Vedic remedies.
            </p>

            {/* Bright Yellow Pill Button (matching yellow "SHOP NOW" in Reference Image 2) */}
            <div className="pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const target = document.getElementById('consultation-catalog');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-[#FFB703] hover:bg-[#FFAA00] text-stone-950 text-xs sm:text-sm font-black uppercase tracking-wider rounded-full transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2"
              >
                <span>BOOK NOW</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Bottom Dots Indicator (matching Reference Image 2) */}
          <div className="absolute bottom-4 left-6 sm:left-10 flex items-center gap-2 z-10">
            <span className="w-6 h-2 rounded-full bg-[#FFB703] shadow" />
            <span className="w-2 h-2 rounded-full bg-white/40" />
            <span className="w-2 h-2 rounded-full bg-white/40" />
          </div>
        </div>

        {/* ── TOOLBAR: SEARCH & CATEGORY FILTER PILLS ──────────────────── */}
        <div id="consultation-catalog" className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full md:w-auto">
            {CONSULTATION_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  playTone(440, 'sine', 0.08);
                  setSelectedCategory(cat.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 border ${
                  selectedCategory === cat.id
                    ? 'bg-stone-900 text-white border-stone-900 shadow-md scale-102'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900 shadow-sm'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72 shrink-0">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search consultations (e.g. Career, Marriage)..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-stone-300 rounded-full text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-sm"
            />
            <svg className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-[11px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Section Subhead */}
        <div className="text-center space-y-2 max-w-2xl mx-auto pt-4">
            <span className="text-[11px] uppercase tracking-widest text-purple-800 font-extrabold block">
              ✦ Certified Vedic Astrologers
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-stone-900">
              Select Your Consultation Session
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-light">
              Select any consultation below to connect 1-on-1 via Chat, Audio Call, or 4K Video with authentic Vedic remedies.
            </p>
          </div>

          {/* ── CONSULTATION CARDS GRID (ASTROTALK BENCHMARK: GOLDEN BORDER, NO IMAGES, NO PRICING ON CARD, CHAT NOW) ──── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => {
              return (
                <div
                  key={service.id}
                  onClick={() => openBooking(service)}
                  className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-300 shadow-md hover:border-amber-400 hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-300 flex flex-col justify-between group relative cursor-pointer"
                >
                  {/* Top Badge */}
                  {service.badge && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-stone-950 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                      {service.badge}
                    </div>
                  )}

                  <div className="space-y-3.5">
                    {/* Header Row without face image */}
                    <div className="space-y-1.5 pr-12">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700">
                          Available Today • 10+ Yrs Exp
                        </span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-stone-900 leading-tight group-hover:text-purple-800 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-stone-500 font-light">
                        Guidance by {service.name} ({service.languages})
                      </p>
                    </div>

                    {/* Summary Description */}
                    <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-2">
                      {service.desc}
                    </p>

                    {/* Description Points (Matching Reference Image) */}
                    <div className="space-y-1.5 pt-2 border-t border-stone-100 text-[11px] text-stone-700">
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>Complete Janam Kundli & Dasha study</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>Specific timeline predictions & answers</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>Non-fear, practical Vedic remedies included</span>
                      </div>
                    </div>
                  </div>

                  {/* Action CTA Button: "Chat Now" with Sleek Dark Pill */}
                  <div className="pt-4 mt-3 border-t border-stone-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openBooking(service);
                      }}
                      className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
                    >
                      <span>💬</span>
                      <span>Chat Now</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── 3-STEP PROCESS INFOGRAPHIC (WARM LIGHT THEME) ─────────────── */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/80 shadow-xl space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-purple-700 font-bold block">
                ✦ Effortless & Safe
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                How Your Consultation Works
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 font-light max-w-lg mx-auto">
                No complex apps or logins required. Direct sacred connection via WhatsApp in 3 easy steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-3 p-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-800 font-black rounded-2xl flex items-center justify-center text-lg mx-auto border border-amber-200 shadow-sm">
                  1
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900">Choose Service & Plan</h4>
                <p className="text-xs text-stone-600 font-light leading-relaxed">
                  Select your consultation priority (Kundli, Career, or Marriage) and choose between Chat, Voice Call or 4K Video.
                </p>
              </div>

              <div className="space-y-3 p-4">
                <div className="w-12 h-12 bg-purple-100 text-purple-800 font-black rounded-2xl flex items-center justify-center text-lg mx-auto border border-purple-200 shadow-sm">
                  2
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900">Provide Birth Details</h4>
                <p className="text-xs text-stone-600 font-light leading-relaxed">
                  Fill in your Date, Time, and Place of birth in our confidential modal so your charts are cast prior to the session.
                </p>
              </div>

              <div className="space-y-3 p-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 font-black rounded-2xl flex items-center justify-center text-lg mx-auto border border-emerald-200 shadow-sm">
                  3
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900">Connect & Receive Remedies</h4>
                <p className="text-xs text-stone-600 font-light leading-relaxed">
                  Connect 1-on-1 on WhatsApp at your scheduled slot. Receive life clarity and non-expensive practical remedies.
                </p>
              </div>
            </div>
          </div>

          {/* ── ETHICAL GUARANTEES (WARM LIGHT THEME) ──────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-md space-y-2 text-center">
              <span className="text-3xl block">🔒</span>
              <h4 className="text-sm font-bold font-serif text-stone-900">100% Confidentiality</h4>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Your birth details and personal circumstances remain strictly private.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-md space-y-2 text-center">
              <span className="text-3xl block">🎯</span>
              <h4 className="text-sm font-bold font-serif text-stone-900">Zero Fear-Mongering</h4>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                We reject superstition and scare tactics. Our focus is empowerment.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-md space-y-2 text-center">
              <span className="text-3xl block">📜</span>
              <h4 className="text-sm font-bold font-serif text-stone-900">Empirical Vedic Science</h4>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Calculations verified through Parashari principles and molecular physics.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-md space-y-2 text-center">
              <span className="text-3xl block">🤝</span>
              <h4 className="text-sm font-bold font-serif text-stone-900">WhatsApp Follow-Up</h4>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Direct post-session support for any question regarding remedies.
              </p>
            </div>
          </div>

        </div>
      </div>
  );
}
