'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';

export default function ContactTab() {
  const { playTone, showToast, officeAddress, contactEmail, contactPhone } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const rawNum = contactPhone.replace(/\D/g, '');
  const waNum = rawNum.length === 10 ? `91${rawNum}` : rawNum;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playTone(523.25, 'triangle', 0.2);
    setSubmitted(true);
    showToast("Courier dispatch successfully initiated! 🕊️");

    const msg =
`🙏 *Direct Message — Astrohealer4U Contact*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${name}
📧 *Email:* ${email}
📞 *Phone:* ${phone}
💬 *Message:* ${message}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const reset = () => {
    playTone(293.66, 'sine', 0.12);
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="w-full">

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO SECTION (COSMIC DARK THEME - WITH HERO CARD & IMAGE)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0c0a1f] text-white py-12 md:py-20 px-4 relative overflow-hidden">
        <FadedAstrologyBg opacity={0.16} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Column: Heading & Value Prop */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-purple-600/30 border border-amber-400/40 text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                <span>🕊️</span> Direct Celestial Dispatch
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-black text-white leading-tight tracking-tight">
                Connect Directly with <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-200 to-purple-200">
                  Our Sacred Sanctuary
                </span>
              </h1>

              <p className="text-purple-200/85 text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-xl">
                Have questions about your Janam Kundli, crystal placement, or customized consecration rituals? Reach out to Garima Verma and our Vedic consultation team directly.
              </p>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${waNum}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-lg transition-all active:scale-95"
                >
                  <span>Chat on WhatsApp ({contactPhone})</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Card with Image */}
            <div className="lg:col-span-5 relative">
              <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md border border-amber-300/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden group">
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-4 relative border border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800"
                    alt="Celestial Sanctuary"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs flex items-center justify-between">
                    <span className="font-serif font-bold text-amber-200">Aura Messenger</span>
                    <span className="text-emerald-400 font-bold">● Active Dispatch</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="text-amber-300 text-sm">📍</span>
                    <span className="text-purple-200 font-light">{officeAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-amber-300 text-sm">📧</span>
                    <span className="text-purple-200 font-light">{contactEmail}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-amber-300 text-sm">📞</span>
                    <span className="text-purple-200 font-light">{contactPhone}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          PAGE BODY (WARM BEIGE / LIGHT LUXURY THEME)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FAF9F5] text-stone-900 py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto space-y-10">

          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-purple-800 font-extrabold block">
              ✦ Fast Response
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Send a Sacred Message
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 font-light max-w-md mx-auto">
              Our team typically responds within 2 business hours during auspicious timings.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <span className="text-5xl block animate-bounce">🕊️</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">Message Dispatched!</h3>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Thank you for reaching out. We have received your inquiry and will connect with you via WhatsApp shortly.
                </p>
                <button
                  onClick={reset}
                  className="px-6 py-2.5 bg-stone-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Adnan Ali"
                      className="w-full bg-[#FAF9F5] border border-stone-300 rounded-xl px-4 py-3 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-700 block mb-1">WhatsApp Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="e.g. +91 90415 44404"
                      className="w-full bg-[#FAF9F5] border border-stone-300 rounded-xl px-4 py-3 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="e.g. seeker@example.com"
                    className="w-full bg-[#FAF9F5] border border-stone-300 rounded-xl px-4 py-3 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Your Message or Inquiry *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Tell us what you are looking for (e.g. consultation booking question, crystal energization details)..."
                    className="w-full bg-[#FAF9F5] border border-stone-300 rounded-xl px-4 py-3 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-stone-900 hover:bg-purple-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95"
                >
                  Send Inquiry via WhatsApp →
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
