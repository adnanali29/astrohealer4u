'use client';

import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { switchTab, audioEnabled, toggleAudio } = useApp();

  return (
    <footer className="bg-stone-900 text-stone-450 py-12 border-t border-stone-850 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand & Tagline */}
          <div className="text-center md:text-left space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                <img
                  src="https://i.ibb.co/Q3pL0qpQ/Untitled-design.webp"
                  alt="astrohealer4U Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <span className="font-serif text-lg tracking-widest uppercase font-bold text-white block leading-tight">
                  astrohealer4U
                </span>
                <p className="text-xs text-stone-500 font-light mt-0.5">
                  Only i know what you are hiding 💫
                </p>
              </div>
            </div>
          </div>

          {/* Links & Copyright */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-stone-400">
              {[
                { id: 'home', label: 'Home' },
                { id: 'consultation', label: 'Consultations' },
                { id: 'shop', label: 'Shop' },
                { id: 'blog', label: 'Blog & Remedies' },
                { id: 'about', label: 'About Us' },
                { id: 'contact', label: 'Contact' },
                { id: 'admin', label: 'Admin' },
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => switchTab(id)}
                  className="hover:text-white transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-stone-500 font-light mt-1">
              © 2026 astrohealer4U. All rights reserved.
            </p>
            {/* Music Toggle */}
            <div className="mt-3 flex items-center gap-2 bg-stone-950 border border-stone-800 rounded-full px-3 py-1 shadow-inner select-none">
              <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <span>🎵</span> Celestial Music
              </span>
              <div className="w-[1px] h-3 bg-stone-800" />
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => { if (!audioEnabled) toggleAudio(); }}
                  className={`px-2 py-0.5 text-[9px] font-black tracking-wider rounded-full transition-all duration-200 ${
                    audioEnabled
                      ? 'bg-amber-400 text-black shadow-sm font-black'
                      : 'text-stone-500 hover:text-stone-300'
                  }`}
                >
                  ON
                </button>
                <button
                  onClick={() => { if (audioEnabled) toggleAudio(); }}
                  className={`px-2 py-0.5 text-[9px] font-black tracking-wider rounded-full transition-all duration-200 ${
                    !audioEnabled
                      ? 'bg-stone-800 text-stone-250 border border-stone-750 font-black'
                      : 'text-stone-500 hover:text-stone-300'
                  }`}
                >
                  OFF
                </button>
              </div>
            </div>
          </div>

          {/* Developed By & Socials */}
          <div className="flex flex-col items-center md:items-end gap-3 text-xs text-stone-500 text-center md:text-right">
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/reel/DS2MZr7Eq_M/?igsh=MWw4Z2ZiczZueGZwaA=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-rose-400 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/r/1JCB4e5FpX/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
            <a
              href="https://www.pixelwebpages.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors font-bold"
            >
              Developed by Pixel Web Pages ❤️
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
