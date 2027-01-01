import type { ReactNode } from 'react';

// Plain interface marks, drawn as lines.
const PATHS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  list: <><rect x="4.5" y="4" width="15" height="17" rx="2" /><path d="M9 4V3h6v1M8.5 10h7M8.5 14h7" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
} satisfies Record<string, ReactNode>;

// Everything with a meaning uses the site's colourful icons.
const EMOJI = {
  chat: '💬', phone: '📞', video: '📹', chart: '🔭', lock: '🔒', target: '🎯', sparkle: '✨', clock: '⏰',
  shield: '🤝', degree: '🎓', compass: '🧭', pin: '📍', mail: '📧', bag: '🛍️', crystal: '🔮', sun: '☀️', moon: '🌙',
  star: '⭐', galaxy: '🌌', flower: '🌸', music: '🎵',
};

export type IconName = keyof typeof PATHS | keyof typeof EMOJI;

export default function Icon({ name, className = 'w-5 h-5' }: { name: IconName; className?: string }) {
  if (name in EMOJI) return <Emoji className={className}>{EMOJI[name as keyof typeof EMOJI]}</Emoji>;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {PATHS[name as keyof typeof PATHS]}
    </svg>
  );
}

/** An emoji that fills its box, so it is sized with w-/h- classes like any other icon. */
export function Emoji({ children, className = 'w-5 h-5' }: { children: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 overflow-visible ${className}`}>
      <text x="12" y="19.2" fontSize="20" textAnchor="middle" fill="currentColor">{children}</text>
    </svg>
  );
}

/** Star rating out of 5, with part stars. */
export function Stars({ rating, className = 'w-4 h-4' }: { rating: number; className?: string }) {
  return (
    <span role="img" aria-label={`${rating} out of 5`} className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map(i => (
        <span key={i} className={`relative block ${className}`}>
          <StarShape className="absolute inset-0 text-stone-200" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, rating - i)) * 100}%` }}>
            <StarShape className={`text-amber-400 ${className}`} />
          </span>
        </span>
      ))}
    </span>
  );
}

export function StarShape({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={`max-w-none ${className}`}>
      <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L10 14.8l-5.3 2.9 1.1-5.9L1.5 7.7l5.9-.8Z" />
    </svg>
  );
}
