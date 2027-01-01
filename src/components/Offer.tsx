'use client';

import Icon from '@/components/Icon';
import { useApp } from '@/context/AppContext';
import { OFFER_NAME, rupees, sessionOptions, useOfferActive } from '@/lib/offer';

/** A price, with the regular price struck out while an offer price applies. */
export function Price({ price, was, className = '' }: { price: number; was?: number | null; className?: string }) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 tabular-nums">
      {was && <s className="text-xs font-medium text-stone-500"><span className="sr-only">Regular price </span>{rupees(was)}</s>}
      <span className={`font-bold ${className}`}>{was && <span className="sr-only">Offer price </span>}{rupees(price)}</span>
    </span>
  );
}

/** The New Year to Lohri price list. Renders nothing once the offer is over. */
export default function OfferSection() {
  const active = useOfferActive();
  const { services, openBooking, switchTab, activeTab } = useApp();
  if (!active) return null;

  const find = (id: string) => services.find(s => s.id === id);
  const book = (id: string) => () => { const s = find(id); if (s) openBooking(s); };
  const chooseTopic = () => {
    if (activeTab === 'consultation') document.getElementById('topics')?.scrollIntoView({ behavior: 'smooth' });
    else switchTab('consultation');
  };

  const sessions = [
    { id: 's1', title: 'Complete Analysis', note: 'Your full Kundli, start to end', cta: 'Book now', onClick: book('s1') },
    { id: 's2', title: 'One Particular Session', note: 'Career, marriage, money or any one topic', cta: 'Choose a topic', onClick: chooseTopic },
  ];
  const questions = [{ id: 's11', title: 'One Question' }, { id: 's12', title: '3 Questions Session' }];

  return (
    <section aria-labelledby="offer-title" className="relative z-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-[#0a0818] text-white font-sans">
      <div className="max-w-6xl mx-auto rounded-3xl border border-amber-400/40 bg-gradient-to-br from-red-900 via-[#4a0d2c] to-purple-950 p-5 sm:p-10">
        <div className="relative flex flex-col items-center sm:flex-row sm:justify-between gap-5 mb-8">
          <div className="text-center sm:text-left">
            <h2 id="offer-title" className="text-3xl sm:text-4xl font-serif font-bold leading-tight">{OFFER_NAME}</h2>
            <p className="mt-2 text-sm sm:text-base text-amber-100">Special prices until 14 January</p>
          </div>
          {/* Price tag */}
          <div className="order-first sm:order-none sm:-mt-20 origin-top rotate-3 shrink-0">
            <div aria-hidden="true" className="hidden sm:block mx-auto h-8 w-px bg-amber-300" />
            <div className="flex flex-col items-center bg-gradient-to-b from-amber-300 to-amber-500 text-red-900 px-7 pt-3 pb-4 [clip-path:polygon(22%_0,78%_0,100%_24%,100%_100%,0_100%,0_24%)]">
              <span aria-hidden="true" className="w-3 h-3 rounded-full bg-red-950 mb-2" />
              <span className="font-serif text-xl leading-none">Discount</span>
              <span className="font-serif text-xl leading-tight">Offer</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {sessions.map(({ id, title, note, cta, onClick }) => {
            const service = find(id);
            if (!service) return null;
            return (
              <div key={id} className="bg-white text-stone-900 rounded-2xl p-5 sm:p-6 flex flex-col">
                <h3 className="font-serif text-lg sm:text-xl">{title}</h3>
                <p className="text-sm text-stone-600 mt-1">{note}</p>
                <dl className="grid grid-cols-2 gap-3 my-5">
                  {sessionOptions(service, true).filter(o => o.mode !== 'Video Call').map(o => (
                    <div key={o.mode} className="rounded-xl bg-[#FAF9F5] border border-stone-200 p-3 text-center">
                      <dt className="flex items-center justify-center gap-1.5 text-sm font-medium text-stone-700"><Icon name={o.mode === 'Call' ? 'phone' : 'chat'} className="w-4 h-4 text-purple-700" /> {o.mode}</dt>
                      <dd className="mt-1 [&>span]:justify-center"><Price price={o.price} was={o.was} className="text-xl text-red-700" /></dd>
                    </div>
                  ))}
                </dl>
                <button onClick={onClick} className="btn btn-purple mt-auto w-full">
                  {cta}<span className="sr-only">: {title}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-4 sm:mt-5">
          {questions.map(({ id, title }) => {
            const service = find(id);
            if (!service) return null;
            return (
              <button key={id} onClick={book(id)} className="flex items-center justify-between gap-3 rounded-2xl border border-amber-300/50 bg-black/20 hover:bg-black/35 px-5 py-4 text-left transition-colors cursor-pointer">
                <span className="font-bold">{title}</span>
                <span className="flex items-center gap-3">
                  <span className="font-serif text-xl text-amber-300 tabular-nums">{rupees(service.chatPrice ?? 0)}</span>
                  <span className="flex items-center gap-1 text-sm font-semibold">Book <Icon name="arrow" className="w-4 h-4" /></span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
