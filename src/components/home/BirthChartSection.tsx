'use client';

import { useState, useId } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { useApp } from '@/context/AppContext';
import { CITIES, findCity } from '@/lib/cities';
import { castKundli, houseOf, RASHIS, type Kundli } from '@/lib/kundli';

// Centre of each house in the North Indian chart, house 1 at the top, then anticlockwise.
const HOUSE_POS = [[100, 50], [50, 22], [22, 50], [50, 100], [22, 150], [50, 178], [100, 150], [150, 178], [178, 150], [150, 100], [178, 50], [150, 22]];

function KundliChart({ kundli }: { kundli: Kundli }) {
  const inHouse = (house: number) => [
    house === 1 && 'La',
    houseOf(kundli.sun, kundli.lagna) === house && 'Su',
    houseOf(kundli.moon, kundli.lagna) === house && 'Mo',
  ].filter(Boolean).join(' ');

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="North Indian birth chart with Lagna, Sun and Moon" className="w-full max-w-72 mx-auto">
      <path d="M1 1h198v198H1ZM1 1l198 198M199 1 1 199M100 1l99 99-99 99-99-99Z" fill="none" stroke="#FBBF24" strokeWidth="1" strokeLinejoin="round" />
      {HOUSE_POS.map(([x, y], i) => {
        const marks = inHouse(i + 1);
        return (
          <g key={i} textAnchor="middle">
            <text x={x} y={marks ? y - 2 : y + 3} fontSize="8" fill="#C4B5FD">{((kundli.lagna + i) % 12) + 1}</text>
            {marks && <text x={x} y={y + 10} fontSize="10" fontWeight="700" fill="#FDE68A">{marks}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function BirthChartSection() {
  const { playTone } = useApp();
  const [kundli, setKundli] = useState<Kundli | null>(null);
  const [form, setForm] = useState({ date: '', time: '', place: '' });
  const [placeError, setPlaceError] = useState(false);
  const dateId = useId();
  const timeId = useId();
  const placeId = useId();

  const onChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
    setKundli(null); // never show a chart that does not match the details
    if (key === 'place') setPlaceError(false);
  };

  const showChart = (e: React.FormEvent) => {
    e.preventDefault();
    const city = findCity(form.place);
    if (!city) {
      setPlaceError(true);
      document.getElementById(placeId)?.focus();
      return;
    }
    setForm(prev => ({ ...prev, place: city.name }));
    setKundli(castKundli(form.date, form.time, city));
    playTone(523.25, 'sine', 0.2);
  };

  return (
    <div className="py-20 bg-[#0B0813] text-white border-t border-purple-950/40 relative font-sans overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#140F26]/90 border border-amber-400/25 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12">

          {/* Form Panel */}
          <div className="lg:col-span-5 p-8 sm:p-12 space-y-6 bg-black/25">
            <div>
              <span className="eyebrow text-amber-300">Birth chart</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">See Your Birth Chart</h2>
              <p className="text-purple-200/80 text-xs sm:text-sm font-normal mt-2 leading-relaxed">
                Enter your birth date, time and place.
              </p>
            </div>

            <form onSubmit={showChart} className="space-y-4">
              <div>
                <label htmlFor={dateId} className="block text-sm font-medium text-purple-100 mb-1.5">Date of birth</label>
                <input
                  type="date"
                  id={dateId}
                  min="1900-01-01"
                  max="2050-12-31"
                  value={form.date}
                  onChange={onChange('date')}
                  className="w-full px-4 py-3 rounded-xl border border-purple-500/30 bg-stone-900/90 text-white text-base sm:text-sm [color-scheme:dark] focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 transition-all placeholder:text-stone-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor={timeId} className="block text-sm font-medium text-purple-100 mb-1.5">Time of birth</label>
                  <input
                    type="time"
                    id={timeId}
                    value={form.time}
                    onChange={onChange('time')}
                    className="w-full px-4 py-3 rounded-xl border border-purple-500/30 bg-stone-900/90 text-white text-base sm:text-sm [color-scheme:dark] focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 transition-all placeholder:text-stone-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor={placeId} className="block text-sm font-medium text-purple-100 mb-1.5">Place of birth</label>
                  <input
                    type="text"
                    id={placeId}
                    list={`${placeId}-cities`}
                    autoComplete="off"
                    placeholder="Ludhiana"
                    value={form.place}
                    onChange={onChange('place')}
                    aria-invalid={placeError}
                    aria-describedby={placeError ? `${placeId}-error` : undefined}
                    className="w-full px-4 py-3 rounded-xl border border-purple-500/30 bg-stone-900/90 text-white text-base sm:text-sm [color-scheme:dark] focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 transition-all placeholder:text-stone-500"
                    required
                  />
                </div>
              </div>
              <datalist id={`${placeId}-cities`}>
                {CITIES.map(c => <option key={c.name} value={c.name} />)}
              </datalist>
              {placeError && (
                <p id={`${placeId}-error`} role="alert" className="text-sm text-rose-300">
                  We don&apos;t have this place yet. Please choose the nearest big city from the list.
                </p>
              )}
              <button
                type="submit"
                className="btn btn-gold w-full"
              >
                Show my chart
              </button>
            </form>
          </div>

          {/* Visualizer Panel */}
          <div className="lg:col-span-7 bg-[#0A0713]/80 p-8 sm:p-12 flex flex-col justify-center items-center border-t lg:border-t-0 lg:border-l border-purple-500/20 min-h-[400px]">

            {!kundli ? (
              <div className="text-center space-y-4 max-w-sm">
                <div className="w-20 h-20 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto">
                  <Icon name="star" className="w-11 h-11" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white">Your chart will appear here</h3>
                <p className="text-sm text-purple-200/80">Fill in your birth details to begin.</p>
              </div>
            ) : (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center" aria-live="polite">
                <KundliChart kundli={kundli} />
                <div>
                  <h3 className="text-xl font-serif text-white mb-3">Your Kundli</h3>
                  <dl className="divide-y divide-purple-500/25">
                    {([
                      ['moon', 'Moon sign (Rashi)', RASHIS[kundli.moon]],
                      ['star', 'Nakshatra', `${kundli.nakshatra}, pada ${kundli.pada}`],
                      ['compass', 'Lagna (Ascendant)', RASHIS[kundli.lagna]],
                      ['sun', 'Sun sign', RASHIS[kundli.sun]],
                    ] as [IconName, string, string][]).map(([icon, label, value]) => (
                      <div key={label} className="flex items-center gap-3 py-3">
                        <Icon name={icon} className="w-7 h-7" />
                        <div>
                          <dt className="text-sm text-purple-200">{label}</dt>
                          <dd className="font-semibold text-amber-300">{value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="md:col-span-2 space-y-2 text-sm text-purple-200/90 leading-relaxed">
                  {kundli.unsure.length > 0 && (
                    <p className="text-amber-200">Your {kundli.unsure.join(' and ')} {kundli.unsure.length > 1 ? 'are' : 'is'} very close to the next sign, so a small difference in birth time or place can change it.</p>
                  )}
                  <p>Made with the Vedic (Lahiri) system, so your Sun sign can differ from the Western date-based sign. The numbers in the chart are signs, from 1 for Mesh to 12 for Meen.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
