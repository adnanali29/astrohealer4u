import { useSyncExternalStore } from 'react';
import type { ConsultationService } from '@/lib/data';

export type SessionMode = 'Chat' | 'Call' | 'Video Call';

// ── New Year to Lohri offer ──────────────────────────────────────────────
// To change the sale, edit the prices or the end time here. When it ends the
// regular prices come back by themselves on every page.
export const OFFER_NAME = 'New Year to Lohri';
const OFFER_ENDS_AT = Date.parse('2027-01-14T23:59:59+05:30');

const COMPLETE_ANALYSIS = { Call: 3500, Chat: 2100 };
const PARTICULAR_SESSION = { Call: 2499, Chat: 1500 };

const OFFER_PRICES: Record<string, Partial<Record<SessionMode, number>>> = {
  s1: COMPLETE_ANALYSIS,
  s2: PARTICULAR_SESSION,
  s3: PARTICULAR_SESSION,
  s4: PARTICULAR_SESSION,
  s5: PARTICULAR_SESSION,
  s6: PARTICULAR_SESSION,
  s7: PARTICULAR_SESSION,
  s8: PARTICULAR_SESSION,
  s9: PARTICULAR_SESSION,
};

const subscribe = () => () => {};

export function useOfferActive() {
  return useSyncExternalStore(subscribe, () => Date.now() <= OFFER_ENDS_AT, () => true);
}

export interface SessionOption {
  mode: SessionMode;
  duration: string | null;
  price: number;
  was: number | null; // regular price, only while a lower offer price applies
}

/** The ways a service can be booked, with the price to charge right now. */
export function sessionOptions(service: ConsultationService, offerActive: boolean): SessionOption[] {
  const all: { mode: SessionMode; regular?: number | null; duration?: string | null }[] = [
    { mode: 'Call', regular: service.callPrice, duration: service.callDur },
    { mode: 'Chat', regular: service.chatPrice, duration: service.chatDur },
    { mode: 'Video Call', regular: service.videoPrice, duration: service.videoDur },
  ];
  return all.flatMap(({ mode, regular, duration }) => {
    if (regular === null || regular === undefined) return [];
    const offer = offerActive ? OFFER_PRICES[service.id]?.[mode] : undefined;
    const onOffer = offer !== undefined && offer < regular;
    return [{ mode, duration: duration ?? null, price: onOffer ? offer : regular, was: onOffer ? regular : null }];
  });
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Service titles are stored in capitals; show them in sentence case. */
export function serviceTitle(title: string) {
  if (title !== title.toUpperCase()) return title;
  const lower = title.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
