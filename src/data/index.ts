import { LONDON_DATA } from './london';
import { PARIS_DATA } from './paris';
import type { CityData, CityId } from './types';

export * from './types';
export { LONDON_DATA } from './london';
export { PARIS_DATA } from './paris';

export const CITIES: Record<CityId, CityData> = {
  london: LONDON_DATA,
  paris: PARIS_DATA,
};

export const CITY_LIST: CityData[] = [LONDON_DATA, PARIS_DATA];

export function getCityData(cityId: CityId): CityData {
  return CITIES[cityId];
}

export const TRIP_META = {
  recipient: 'Brittany',
  travelers: ['Brittany', 'Mal', 'Jenna'] as const,
  partySize: 3,
  datesLabel: 'Friday, March 12 – Saturday, March 13, 2027',
  shortDatesLabel: 'Mar 12–13, 2027',
  durationLabel: '30 Hours · 1 Night',
  originCity: 'Amsterdam',
  homeCrew: 'Dad, Oliver, Luca & Finn',
  revealImage: '/images/reveal/christmas-table.jpg',
  revealVideo: '/videos/reveal-ambient.mp4',
  christmasNote: {
    kicker: 'Christmas 2026 · A Private Invitation',
    headline: 'Thirty Hours, Zero Bedtimes',
    salutation: 'Dearest Brittany,',
    paragraphs: [
      'Consider this your official boarding pass out of Amsterdam for one glorious overnight escape with Mal and Jenna — Friday morning March 12 through Saturday afternoon March 13, 2027.',
      'You choose the city, the journey, the boutique suite, the Friday-night table, and every unhurried hour in between. Whether it’s lacy egg hoppers and Soho martinis in London or golden-hour Champagne on the Seine and Marais candlelight in Paris, the itinerary is entirely yours.',
      'Back home, Dad has full command of Oliver, Luca, and Finn — snacks stocked, bedtime negotiated, zero group-chat emergencies permitted. Pack a weekender, leave the schedules behind, and go make a story.',
    ],
    signOff: 'Merry Christmas — All my love, always.',
  },
} as const;
