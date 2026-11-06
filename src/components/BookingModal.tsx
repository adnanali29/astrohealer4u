'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  tob: string;
  pob: string;
  concern: string;
}

export default function BookingModal() {
  const { booking, closeBooking, selectedMode, setSelectedMode, isFormVisible, contactPhone } = useApp();
  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    tob: '',
    pob: '',
    concern: '',
  });

  if (!booking) return null;

  const rawNum = contactPhone.replace(/\D/g, '');
  const waNum = rawNum.length === 10 ? `91${rawNum}` : rawNum;

  const isCompleteChart = booking.title.toUpperCase().includes('COMPLETE ANALYSIS');
  const chatPrice = isCompleteChart ? 3100 : 2100;
  const callPrice = isCompleteChart ? 5100 : 3100;
  const videoPrice = isCompleteChart ? 7100 : 5100;

  const activePrice = selectedMode === 'Chat'
    ? chatPrice
    : selectedMode === 'Call'
      ? callPrice
      : videoPrice;

  const activeDuration = selectedMode === 'Chat'
    ? (booking.chatDur || '30 min')
    : selectedMode === 'Call'
      ? (booking.callDur || '45 min')
      : (booking.videoDur || '45 min');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formatDate = (d: string) => {
      if (!d) return '—';
      const dt = new Date(d);
      return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    };
    const formatTime = (t: string) => {
      if (!t) return '—';
      const [h, m] = t.split(':').map(Number);
      const ampm = h >= 12 ? 'PM' : 'AM';
      return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${ampm}`;
    };

    const msg =
`🙏 *Vedic Consultation Request — Astrohealer4U*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 *Service:* ${booking.title}
${selectedMode === 'Chat' ? '💬' : selectedMode === 'Call' ? '📞' : '📹'} *Consultation Mode:* ${selectedMode} (${activeDuration})
💰 *Session Fee:* ₹${activePrice.toLocaleString('en-IN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Devotee Name:* ${form.fullName || 'Seeker'}
📞 *Phone Number:* ${form.phone || 'Provided via WhatsApp'}
📧 *Email Address:* ${form.email || '—'}
🎂 *Date of Birth:* ${formatDate(form.dob)}
⏰ *Time of Birth:* ${formatTime(form.tob)}
📍 *Place of Birth:* ${form.pob || 'Shared in Chat'}
${form.concern ? `🔮 *Primary Question / Concern:* ${form.concern}\n` : ''}━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Please confirm my session slot. Thank you! 🙏`;

    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const f = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm transition-opacity duration-300 ${
          isFormVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeBooking}
      />

      {/* Modal Dialog Sheet */}
      <div
        className={`fixed bottom-0 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FAF9F5] rounded-t-3xl sm:rounded-3xl shadow-2xl transition-all duration-300 ease-out border border-stone-200 ${
          isFormVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#FAF9F5]/95 backdrop-blur-md px-6 py-4 border-b border-stone-200/80 flex items-start justify-between gap-4 z-20">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                ✦ 1-on-1 Vedic Consultation
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-emerald-700 font-bold">100% Confidential</span>
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-stone-900 mt-1">
              {booking.title}
            </h2>
            <p className="text-xs text-stone-500 font-light mt-0.5">
              {booking.desc}
            </p>
          </div>

          <button
            onClick={closeBooking}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-200/70 hover:bg-stone-300 text-stone-600 text-sm transition-colors shrink-0"
            title="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* ── WHAT YOU GET COMPARISON TABLE / TIERS ───────────────────────── */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                1. Select Consultation Plan & See What You Get:
              </span>
              <span className="text-[11px] text-purple-700 font-semibold">
                Transparent Vedic Pricing
              </span>
            </div>

            {/* 3 Tier Plan Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              {/* TIER 1: CHAT */}
              <button
                type="button"
                onClick={() => setSelectedMode('Chat')}
                className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  selectedMode === 'Chat'
                    ? 'border-purple-600 bg-white ring-2 ring-purple-600/20 shadow-md'
                    : 'border-stone-200 bg-stone-50/70 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">💬 Chat</span>
                    <span className="text-[10px] text-stone-500 font-mono">{booking.chatDur || '30 min'}</span>
                  </div>
                  <div className="text-xl font-black text-stone-900 mt-2 font-sans">
                    ₹{chatPrice.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-stone-400 line-through">
                    ₹{Math.round(chatPrice * 1.5).toLocaleString('en-IN')}
                  </span>

                  <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-600 space-y-2 leading-snug">
                    <div className="flex items-start gap-1.5 font-medium text-stone-800">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Focused Kundli Chart & Dasha Check</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Answers to 3-4 specific life questions</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Personalized remedies shared on WhatsApp</span>
                    </div>
                  </div>
                </div>

                <div className={`mt-4 py-1.5 text-center text-[10px] font-bold uppercase rounded-lg tracking-wider ${
                  selectedMode === 'Chat' ? 'bg-purple-600 text-white' : 'bg-stone-200 text-stone-700'
                }`}>
                  {selectedMode === 'Chat' ? '● Selected' : 'Choose Chat'}
                </div>
              </button>

              {/* TIER 2: VOICE CALL (RECOMMENDED) */}
              <button
                type="button"
                onClick={() => setSelectedMode('Call')}
                className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  selectedMode === 'Call'
                    ? 'border-amber-500 bg-white ring-2 ring-amber-500/20 shadow-lg'
                    : 'border-stone-200 bg-stone-50/70 hover:bg-white'
                }`}
              >
                <div className="absolute -top-2.5 right-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                  MOST POPULAR
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">📞 Voice Call</span>
                    <span className="text-[10px] text-stone-500 font-mono">{booking.callDur || '45 min'}</span>
                  </div>
                  <div className="text-xl font-black text-stone-900 mt-2 font-sans">
                    ₹{callPrice.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-stone-400 line-through">
                    ₹{Math.round(callPrice * 1.5).toLocaleString('en-IN')}
                  </span>

                  <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-600 space-y-2 leading-snug">
                    <div className="flex items-start gap-1.5 font-medium text-stone-800">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Live 1-on-1 audio conversation (45m)</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Deep dive into career, marriage & finance</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Ask unlimited questions & direct remedy advice</span>
                    </div>
                  </div>
                </div>

                <div className={`mt-4 py-1.5 text-center text-[10px] font-bold uppercase rounded-lg tracking-wider ${
                  selectedMode === 'Call' ? 'bg-amber-500 text-white' : 'bg-stone-200 text-stone-700'
                }`}>
                  {selectedMode === 'Call' ? '● Selected' : 'Choose Call'}
                </div>
              </button>

              {/* TIER 3: VIDEO CALL */}
              <button
                type="button"
                onClick={() => setSelectedMode('Video Call')}
                className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  selectedMode === 'Video Call'
                    ? 'border-purple-600 bg-white ring-2 ring-purple-600/20 shadow-md'
                    : 'border-stone-200 bg-stone-50/70 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">📹 4K Video</span>
                    <span className="text-[10px] text-stone-500 font-mono">{booking.videoDur || '45 min'}</span>
                  </div>
                  <div className="text-xl font-black text-stone-900 mt-2 font-sans">
                    ₹{videoPrice.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-stone-400 line-through">
                    ₹{Math.round(videoPrice * 1.5).toLocaleString('en-IN')}
                  </span>

                  <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-600 space-y-2 leading-snug">
                    <div className="flex items-start gap-1.5 font-medium text-stone-800">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Face-to-face 4K video consultation</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Live screen-share of your birth chart</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>7-Day VIP Priority WhatsApp support</span>
                    </div>
                  </div>
                </div>

                <div className={`mt-4 py-1.5 text-center text-[10px] font-bold uppercase rounded-lg tracking-wider ${
                  selectedMode === 'Video Call' ? 'bg-purple-600 text-white' : 'bg-stone-200 text-stone-700'
                }`}>
                  {selectedMode === 'Video Call' ? '● Selected' : 'Choose Video'}
                </div>
              </button>

            </div>
          </div>

          {/* ── BIRTH DETAILS FORM ─────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-stone-200/80">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
              2. Enter Your Birth Details for Precise Kundli Analysis:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={f('fullName')}
                  placeholder="e.g. Adnan Ali"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Phone Number (WhatsApp) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={f('phone')}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Date of Birth <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.dob}
                  onChange={f('dob')}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Time of Birth <span className="text-rose-500">*</span>
                </label>
                <input
                  type="time"
                  required
                  value={form.tob}
                  onChange={f('tob')}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Place of Birth (City, State / Country) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.pob}
                  onChange={f('pob')}
                  placeholder="e.g. New Delhi, India"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-stone-600 block mb-1">
                  Primary Question / Life Concern (Optional)
                </label>
                <input
                  type="text"
                  value={form.concern}
                  onChange={f('concern')}
                  placeholder="e.g. Job switch timing, marriage delay, business growth..."
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>
            </div>

            {/* Total and Submit Button */}
            <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-stone-500 block">Total Investment for Session:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-stone-900 font-sans">
                    ₹{activePrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-stone-400 line-through">
                    ₹{Math.round(activePrice * 1.5).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Includes All Remedies
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto py-3.5 px-8 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Book Now on WhatsApp</span>
                <span>→</span>
              </button>
            </div>
          </form>

        </div>
      </div>
    </>
  );
}
