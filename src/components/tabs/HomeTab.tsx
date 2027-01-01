'use client';

import HeroSection from '@/components/home/HeroSection';
import TarotSection from '@/components/home/TarotSection';
import ZodiacSection from '@/components/home/ZodiacSection';
import BirthChartSection from '@/components/home/BirthChartSection';
import FaqSection from '@/components/home/FaqSection';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';
import OfferSection, { Price } from '@/components/Offer';
import { serviceTitle, sessionOptions, type SessionMode, useOfferActive } from '@/lib/offer';
import Icon, { Emoji, Stars, type IconName } from '@/components/Icon';
import { useApp } from '@/context/AppContext';

const MODE_STYLE: Record<SessionMode, { label: string; icon: IconName }> = {
  Chat: { label: 'Chat', icon: 'chat' },
  Call: { label: 'Call', icon: 'phone' },
  'Video Call': { label: 'Video', icon: 'video' },
};

export default function HomePage() {
  const { switchTab, openBooking, testimonials, services, displayedServices } = useApp();
  const offerActive = useOfferActive();

  const teaserSessions = displayedServices
    .map(id => services.find(s => s.id === id))
    .filter(Boolean) as typeof services;

  const handleBookNow = (serviceId: string) => {
    const matchedService = services.find(s => s.id === serviceId);
    if (matchedService) {
      openBooking(matchedService);
    }
  };

  // Infinite marquee tracks
  const half = Math.ceil(testimonials.length / 2);
  const track1 = [...testimonials.slice(0, half), ...testimonials.slice(0, half)];
  const track2 = [...testimonials.slice(half), ...testimonials.slice(half)];

  return (
    <div className="bg-[#0a0818] text-white">
      <HeroSection />
      <OfferSection />
      {/* Popular Consultations (White Theme Section) */}
      <div className="py-16 sm:py-20 bg-[#FAF9F5] border-t border-b border-stone-200/70 text-stone-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-3 mb-16 max-w-2xl mx-auto">
            <span className="eyebrow text-purple-700">Jyotish Consultation Services</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 leading-tight">Popular Consultations</h2>
            <p className="text-stone-600 text-xs sm:text-sm font-normal leading-relaxed">
              Expert astrology guidance via Chat, Call or Video Consultation for your own chart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-10">
            {teaserSessions.map((s, i) => {
              const isMiddle = i === 1;

              return (
                <div 
                  key={i} 
                  className={`bg-white text-stone-900 rounded-3xl border transition-all duration-300 flex flex-col justify-between items-center text-center relative overflow-hidden ${
                    isMiddle 
                      ? 'p-6 border-purple-500 ring-1 ring-purple-500 shadow-xl z-10' 
                      : 'p-6 border-stone-200/80 hover:shadow-xl shadow-md'
                  }`}
                >
                  {isMiddle && (
                    <div className="tag absolute top-4 left-4 bg-purple-700 text-white z-10">
                      Most popular
                    </div>
                  )}

                  <div className="space-y-4 flex flex-col items-center w-full">
                    <div className="icon-box w-20 h-20 mx-auto"><Emoji className="w-11 h-11">{s.icon}</Emoji></div>
                    <h4 className="font-serif text-lg font-bold text-stone-900 leading-snug text-center">{serviceTitle(s.title)}</h4>
                    <p className="text-sm text-stone-600 leading-relaxed text-center max-w-xs">{s.desc}</p>
                  </div>

                  {/* Dynamic Pricing Columns */}
                  <div className="pt-5 mt-5 border-t border-stone-100 flex gap-2 w-full">
                    {sessionOptions(s, offerActive).map(o => (
                      <div key={o.mode} className="flex-1 flex flex-col justify-between text-center rounded-xl px-1 py-2.5 border border-stone-200 bg-[#FAF9F5]">
                        <span className="text-xs text-stone-700 flex items-center justify-center gap-1 font-medium"><Icon name={MODE_STYLE[o.mode].icon} className="w-4 h-4 text-purple-700" /> {MODE_STYLE[o.mode].label}</span>
                        <div className="mt-0.5 [&>span]:flex-col [&>span]:items-center"><Price price={o.price} was={o.was} className={`text-base ${o.was ? 'text-red-700' : 'text-stone-900'}`} /></div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleBookNow(s.id)}
                    className={`btn w-full mt-5 ${isMiddle ? 'btn-purple' : 'btn-dark'}`}
                  >
                    Book consultation
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => switchTab('consultation')}
              className="btn btn-line px-8"
            >
              View all consultations <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>


      {/* Testimonials Marquee Section (Dark Cosmic Theme with Crisp White Cards) */}
      <div className="py-16 sm:py-20 bg-[#0c0a18] relative overflow-hidden border-t border-purple-900/40">
        <FadedAstrologyBg opacity={0.18} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
          <div className="text-center space-y-3">
            <span className="eyebrow text-amber-300">Client reviews</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">What Clients Say</h2>
            <p className="text-purple-200/80 text-xs sm:text-sm font-normal max-w-xl mx-auto">
              From people who booked a consultation or bought crystals.
            </p>
          </div>
        </div>

        {/* Marquee Tracks */}
        <div className="space-y-6 relative z-10">
          {/* Row 1: Leftward Marquee */}
          <div className="w-full overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0c0a18] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0c0a18] to-transparent z-10 pointer-events-none" />
            <div className="animate-marquee flex gap-6 py-2 select-none">
              {track1.map((t, idx) => (
                <div 
                  key={idx} 
                  className="bg-white text-stone-900 border border-stone-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 w-[300px] sm:w-[340px] shrink-0 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Stars rating={t.stars} />
                      <span className="text-xs text-purple-700 font-medium">{t.sign}</span>
                    </div>
                    <p className="text-stone-700 text-sm leading-relaxed">{t.text}</p>
                  </div>
                  <div className="flex items-center gap-2.5 mt-4 pt-4 border-t border-stone-100">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-200 to-amber-200 flex items-center justify-center text-xs font-bold text-purple-900 uppercase">
                      {t.name[0]}
                    </div>
                    <span className="text-sm font-semibold text-stone-900">{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward Marquee */}
          <div className="w-full overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0c0a18] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0c0a18] to-transparent z-10 pointer-events-none" />
            <div className="animate-marquee-reverse flex gap-6 py-2 select-none">
              {track2.map((t, idx) => (
                <div 
                  key={idx} 
                  className="bg-white text-stone-900 border border-stone-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 w-[300px] sm:w-[340px] shrink-0 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Stars rating={t.stars} />
                      <span className="text-xs text-purple-700 font-medium">{t.sign}</span>
                    </div>
                    <p className="text-stone-700 text-sm leading-relaxed">{t.text}</p>
                  </div>
                  <div className="flex items-center gap-2.5 mt-4 pt-4 border-t border-stone-100">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-200 to-amber-200 flex items-center justify-center text-xs font-bold text-purple-900 uppercase">
                      {t.name[0]}
                    </div>
                    <span className="text-sm font-semibold text-stone-900">{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ZodiacSection />
      <TarotSection />
      <BirthChartSection />
      <FaqSection />

      {/* Styled Inline Marquee Styles */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 60s linear infinite;
        }
        .animate-marquee-reverse {
          display: flex;
          width: max-content;
          animation: marquee 60s linear infinite reverse;
        }
        .animate-marquee:hover, 
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
