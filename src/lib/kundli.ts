// Sidereal (Vedic) Sun, Moon and Lagna with the Lahiri ayanamsa and whole-sign
// houses. Series are from Meeus, "Astronomical Algorithms", ch. 12, 25 and 47,
// cut to terms that matter: Sun within about 0.01 degree, Moon within about 0.02.

const rad = Math.PI / 180;
const sin = (d: number) => Math.sin(d * rad);
const cos = (d: number) => Math.cos(d * rad);
const norm = (d: number) => ((d % 360) + 360) % 360;

export const RASHIS = [
  'Mesh (Aries)', 'Vrishabh (Taurus)', 'Mithun (Gemini)', 'Kark (Cancer)', 'Singh (Leo)', 'Kanya (Virgo)',
  'Tula (Libra)', 'Vrishchik (Scorpio)', 'Dhanu (Sagittarius)', 'Makar (Capricorn)', 'Kumbh (Aquarius)', 'Meen (Pisces)',
];

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

/** Centuries since J2000 in Terrestrial Time. */
function centuries(jdUt: number) {
  const year = 2000 + (jdUt - 2451545) / 365.25;
  const t = year - 2000;
  // Clock correction (TT - UT) in seconds. Good to a few seconds from 1900 to 2050.
  const dt = year < 1961 ? 29 + 0.3 * (year - 1950) : year < 1986 ? 45.45 + 1.067 * (year - 1975) : year < 2005 ? 63.86 + 0.3345 * t - 0.060374 * t * t : 62.92 + 0.32217 * t + 0.005589 * t * t;
  return (jdUt + dt / 86400 - 2451545) / 36525;
}

/** Sun's tropical longitude, mean equinox of date. */
export function sunLongitude(jdUt: number) {
  const T = centuries(jdUt);
  const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  return norm(L + C - 0.00569);
}

// [D, M, M', F, coefficient in 1e-6 degree]
const MOON: number[][] = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236], [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048],
];

/** Moon's tropical longitude, mean equinox of date. */
export function moonLongitude(jdUt: number) {
  const T = centuries(jdUt);
  const L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T;
  const E = 1 - 0.002516 * T;
  let sum = 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(L - F) + 318 * sin(53.09 + 479264.29 * T);
  for (const [d, m, mp, f, c] of MOON) sum += c * E ** Math.abs(m) * sin(d * D + m * M + mp * Mp + f * F);
  return norm(L + sum / 1e6);
}

/** Tropical longitude of the point rising in the east. */
export function ascendant(jdUt: number, lat: number, lon: number) {
  const T = (jdUt - 2451545) / 36525;
  const lst = norm(280.46061837 + 360.98564736629 * (jdUt - 2451545) + 0.000387933 * T * T + lon);
  const tilt = 23.4392911 - 0.0130042 * T;
  return norm(Math.atan2(cos(lst), -(sin(lst) * cos(tilt) + Math.tan(lat * rad) * sin(tilt))) / rad);
}

const lahiri = (jdUt: number) => {
  const T = (jdUt - 2451545) / 36525;
  return 23.85306 + 1.39697 * T + 0.000308 * T * T;
};

/** Turns a clock time at a place into UTC, using that place's own time rules on that day. */
export function localToUtc(date: string, time: string, tz: string) {
  const wall = Date.parse(`${date}T${time}:00Z`);
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  });
  const offset = (ms: number) => {
    const p = Object.fromEntries(format.formatToParts(ms).map(x => [x.type, Number(x.value)]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms;
  };
  const guess = wall - offset(wall);
  return wall - offset(guess);
}

export interface Kundli {
  lagna: number; // sign index, 0 = Mesh
  sun: number;
  moon: number;
  nakshatra: string;
  pada: number;
  /** Results so close to the next sign that a small error in birth time could change them. */
  unsure: string[];
}

export function castKundli(date: string, time: string, place: { lat: number; lon: number; tz: string }): Kundli {
  const jd = localToUtc(date, time, place.tz) / 86400000 + 2440587.5;
  const shift = lahiri(jd);
  const lagna = norm(ascendant(jd, place.lat, place.lon) - shift);
  const sun = norm(sunLongitude(jd) - shift);
  const moon = norm(moonLongitude(jd) - shift);
  const nearEdge = (deg: number, margin: number) => Math.min(deg % 30, 30 - (deg % 30)) < margin;
  const unsure: string[] = [];
  if (nearEdge(lagna, 1.5)) unsure.push('Lagna');
  if (nearEdge(moon, 0.15)) unsure.push('Moon');
  if (nearEdge(sun, 0.05)) unsure.push('Sun');
  return {
    lagna: Math.floor(lagna / 30), sun: Math.floor(sun / 30), moon: Math.floor(moon / 30),
    nakshatra: NAKSHATRAS[Math.floor(moon / (360 / 27))], pada: Math.floor((moon % (360 / 27)) / (360 / 108)) + 1,
    unsure,
  };
}

/** Whole-sign house: the Lagna sign is house 1. */
export const houseOf = (sign: number, lagna: number) => ((sign - lagna + 12) % 12) + 1;
