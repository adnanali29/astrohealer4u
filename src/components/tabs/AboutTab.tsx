'use client';

import Icon from '@/components/Icon';
import { useApp } from '@/context/AppContext';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';

export default function AboutTab() {
  const { switchTab } = useApp();

  return (
    <section className="relative py-16 md:py-28 px-4 overflow-hidden bg-[#0c0a18] text-white min-h-[85vh]">
      <FadedAstrologyBg opacity={0.16} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center lg:items-start">

          {/* Left Column: Stylized Arch Portrait Frame & Orbit Rings */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Glowing background halo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-purple-600/30 to-amber-400/25 filter blur-3xl pointer-events-none" />

            {/* Orbiting Celestial Circles */}
            <div className="absolute -inset-4 rounded-full border border-dashed border-amber-300/40 animate-spin pointer-events-none" style={{ animationDuration: '45s' }} />
            <div className="absolute -inset-10 rounded-full border border-purple-400/30 pointer-events-none" style={{ animation: 'spin 60s linear infinite reverse' }} />
            
            {/* Elegant Portrait Frame - Modern Temple Arch Shape */}
            <div className="relative w-full max-w-[325px] aspect-[3/4.2] rounded-t-[162px] rounded-b-[42px] bg-gradient-to-tr from-amber-300 via-rose-400 to-purple-500 p-1.5 shadow-2xl overflow-hidden group">
              <div className="w-full h-full rounded-t-[156px] rounded-b-[36px] overflow-hidden relative bg-stone-900 border border-white/40">
                <img
                  src="https://i.ibb.co/WNLPvBzx/IMG-8762.png"
                  alt="Garima Verma - Founder & Astro-Alchemist"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-stone-900/10 to-transparent pointer-events-none" />
                <div className="absolute top-6 right-6 text-amber-300 text-xl font-serif">✦</div>
                <div className="absolute bottom-6 left-6 text-rose-300 text-xl font-serif">★</div>
              </div>
            </div>

            {/* Floating Glassmorphism Title Badge (White Card) */}
            <div className="mt-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/60 shadow-2xl text-center w-full max-w-[280px] z-10 transition-transform hover:scale-[1.02] duration-300">
              <span className="block font-serif text-xl font-bold text-stone-900 leading-tight">Garima Verma</span>
              <span className="text-sm text-purple-700 font-medium block mt-1">Founder & Astro-Alchemist</span>
            </div>
          </div>

          {/* Right Column: bio, credentials and personal statement */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 px-3.5 py-1 rounded-full text-sm font-medium text-amber-200">
                <Icon name="sparkle" className="w-4 h-4" /> The Astro-Alchemist
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-bold leading-tight">
                AstroHealer4u <span className="font-normal italic text-amber-300 font-sans block mt-1.5 text-2xl sm:text-3xl">by Garima Verma</span>
              </h2>
              {/* Premium Quote Block */}
              <div className="relative border-l-4 border-amber-400 pl-4 py-3 italic text-purple-100 font-normal text-sm sm:text-base bg-purple-950/60 pr-4 rounded-r-2xl leading-relaxed border border-purple-800/40 shadow-inner">
                <span className="absolute -top-3 -left-1 text-5xl text-amber-400/40 pointer-events-none select-none">&ldquo;</span>
                In the laboratory, I studied the physical science of matter. In the universe, I discovered the spiritual alchemy of the soul.
                <span className="absolute -bottom-8 right-2 text-5xl text-amber-400/40 pointer-events-none select-none">&rdquo;</span>
              </div>
            </div>

            {/* Narrative */}
            <div className="text-purple-100/90 space-y-4 font-normal leading-relaxed text-sm sm:text-base">
              <p>
                Greetings, curious seeker. My journey into astrology and crystals began not with superstition, but with molecular grids. Holding a <strong className="text-amber-300 font-semibold">Masters degree in Chemistry</strong>, I spent years researching the atomic structure of elements, bonding, and crystallization processes.
              </p>
              <p>
                Through this scientific lens, I realized that crystals are not inert decorations. Their geometric lattices form perfect, natural vibratory channels capable of focusing energy fields. At <strong className="text-amber-300 font-semibold">AstroHealer4u</strong>, I integrate this chemical understanding with <strong className="text-amber-300 font-semibold">Vedic Astrology</strong> and <strong className="text-amber-300 font-semibold">Vastu Shastra</strong> to provide remedies free of superstition, structured for modern paths.
              </p>
            </div>

            {/* Credential Grid (White Cards) */}
            <div className="space-y-4">
              <h4 className="eyebrow text-amber-300">Qualifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Cred 1 */}
                <div className="flex items-start gap-3 bg-white text-stone-900 p-4.5 rounded-2xl border border-stone-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0"><Icon name="degree" className="w-7 h-7" /></div>
                  <div className="space-y-1">
                    <span className="block text-sm font-semibold text-stone-900">Masters in Chemistry</span>
                    <p className="text-sm text-stone-600 leading-snug text-balance">Knows what every stone is really made of.</p>
                  </div>
                </div>

                {/* Cred 2 */}
                <div className="flex items-start gap-3 bg-white text-stone-900 p-4.5 rounded-2xl border border-stone-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0"><Icon name="chart" className="w-7 h-7" /></div>
                  <div className="space-y-1">
                    <span className="block text-sm font-semibold text-stone-900">Vedic Astrologer</span>
                    <p className="text-sm text-stone-600 leading-snug text-balance">Reads your Kundli and explains it simply.</p>
                  </div>
                </div>

                {/* Cred 3 */}
                <div className="flex items-start gap-3 bg-white text-stone-900 p-4.5 rounded-2xl border border-stone-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0"><Icon name="compass" className="w-7 h-7" /></div>
                  <div className="space-y-1">
                    <span className="block text-sm font-semibold text-stone-900">Vastu Consultant</span>
                    <p className="text-sm text-stone-600 leading-snug text-balance">Guidance on directions for home and office.</p>
                  </div>
                </div>

                {/* Cred 4 */}
                <div className="flex items-start gap-3 bg-white text-stone-900 p-4.5 rounded-2xl border border-stone-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center shrink-0"><Icon name="sparkle" className="w-7 h-7" /></div>
                  <div className="space-y-1">
                    <span className="block text-sm font-semibold text-stone-900">Spiritual Guide</span>
                    <p className="text-sm text-stone-600 leading-snug text-balance">Meditation, crystals and simple remedies.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Timeline of Journey */}
            <div className="border-t border-purple-900/50 pt-8 space-y-4">
              <h4 className="eyebrow text-amber-300">The Journey of AstroHealer4u</h4>
              <div className="relative border-l border-amber-400/40 ml-3 pl-6 space-y-6 text-xs text-purple-200/90">
                {/* Node 1 */}
                <div className="relative">
                  <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 rounded-full bg-purple-400 ring-4 ring-purple-950" />
                  <span className="font-bold text-white">Academic Roots in Science</span>
                  <p className="text-purple-200/70 font-normal mt-0.5 font-sans">Conducted molecular structure research, focusing on crystal structures and compounds.</p>
                </div>
                {/* Node 2 */}
                <div className="relative">
                  <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-purple-950" />
                  <span className="font-bold text-white">Vedic Synthesis & Vastu Practice</span>
                  <p className="text-purple-200/70 font-normal mt-0.5 font-sans">Studied Vedic astrology and Vastu science to bridge spatial geometry with astro-transits.</p>
                </div>
                {/* Node 3 */}
                <div className="relative">
                  <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 rounded-full bg-rose-400 ring-4 ring-purple-950" />
                  <span className="font-bold text-white">AstroHealer4u Crystals Launch</span>
                  <p className="text-purple-200/70 font-normal mt-0.5 font-sans">Began sourcing ethical minerals, cleansing them under solar peaks, and aligning them with user chakras.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <button
                onClick={() => switchTab('consultation')}
                className="btn btn-gold px-8"
              >
                Book a consultation
              </button>
              <button
                onClick={() => switchTab('shop')}
                className="btn btn-glass px-8"
              >
                Shop crystals
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
