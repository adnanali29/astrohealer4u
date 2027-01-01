'use client';

import { useState } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { useApp } from '@/context/AppContext';

const TAROT_CARDS: { id: string; icon: IconName; title: string; emoji: IconName; message: string; element: string; color: string; borderColor: string; textColor: string }[] = [
  {
    id: 'c1',
    icon: 'compass',
    title: 'The Luminary Star',
    emoji: 'sparkle',
    message: '"A beacon of hope, clarity, and unexpected breakthroughs. Trust that the Universe is paving your roadmap right now."',
    element: 'Ether',
    color: 'from-purple-950 via-slate-900 to-stone-900',
    borderColor: 'border-purple-400/40',
    textColor: 'text-purple-300',
  },
  {
    id: 'c2',
    icon: 'star',
    title: 'The Divine Empress',
    emoji: 'flower',
    message: '"Nurture your physical body and creative projects. Great manifestations demand patience, sensory comfort, and self-kindness."',
    element: 'Earth',
    color: 'from-rose-950 via-stone-900 to-purple-950',
    borderColor: 'border-rose-400/40',
    textColor: 'text-rose-300',
  },
  {
    id: 'c3',
    icon: 'moon',
    title: 'The Cosmic Void',
    emoji: 'galaxy',
    message: '"A call to pause and reflect. Silence external noises. Your subconscious currently holds the keys you seek."',
    element: 'Void',
    color: 'from-indigo-950 via-slate-900 to-stone-950',
    borderColor: 'border-indigo-400/40',
    textColor: 'text-indigo-300',
  },
];

export default function TarotSection() {
  const { playTone, showToast } = useApp();
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  const flipCard = (id: string) => {
    if (flipped.has(id)) return;
    playTone(523.25, 'triangle', 0.3);
    setFlipped(prev => new Set([...prev, id]));
    showToast('Your card is open');
  };

  const resetDeck = () => {
    playTone(293.66, 'sine', 0.15);
    setFlipped(new Set());
    showToast('Cards are face down again.');
  };

  return (
    <div className="py-20 bg-[#0C0A16] text-white border-y border-purple-900/40 relative overflow-hidden font-sans">
      {/* Cosmic background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-12 max-w-2xl mx-auto">
          <span className="eyebrow text-amber-300">Free tarot</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-wide">Pick a Tarot Card</h2>
          <p className="text-purple-200/80 text-xs sm:text-sm font-normal leading-relaxed">
            Think of one question, then tap a card to see its message.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto px-4">
          {TAROT_CARDS.map(card => (
            <div
              key={card.id}
              className="w-full h-60 md:h-84 cursor-pointer"
              style={{ perspective: '1000px' }}
              onClick={() => flipCard(card.id)}
            >
              <div
                className="relative w-full h-full rounded-2xl shadow-2xl transition-transform duration-700"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: flipped.has(card.id) ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Back (face down) */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-stone-900 via-stone-950 to-purple-950 p-5 rounded-2xl flex flex-col items-center justify-between text-amber-200 border-2 border-amber-400/40 shadow-xl backdrop-blur-md"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="text-sm text-amber-300 font-serif">astrohealer4U</span>
                  <div className="w-20 h-20 rounded-full border border-amber-300/50 flex items-center justify-center bg-amber-400/5">
                    <Icon name={card.icon} className="w-11 h-11" />
                  </div>
                  <span className="text-sm font-medium text-amber-200 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-300/20">Tap to open</span>
                </div>

                {/* Front (revealed) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-tr ${card.color} p-6 rounded-2xl flex flex-col items-center justify-between text-white border-2 ${card.borderColor} shadow-2xl backdrop-blur-md`}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className={`text-base font-serif ${card.textColor}`}>{card.title}</div>
                  <Icon name={card.emoji} className={`w-14 h-14 ${card.textColor}`} />
                  <div className="text-center space-y-2">
                    <p className="text-sm text-purple-50 leading-relaxed">{card.message}</p>
                    <span className={`text-xs block pt-1 font-medium ${card.textColor}`}>Element: {card.element}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={resetDeck}
            className="btn btn-gold"
          >
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}
