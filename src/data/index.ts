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
  giver: 'Christian',
  travelers: ['Brittany', 'Mal', 'Jenna'] as const,
  partySize: 3,
  datesLabel: 'Friday, March 12 – Saturday, March 13, 2027',
  shortDatesLabel: 'Mar 12–13, 2027',
  durationLabel: '30 Hours · 1 Night',
  originCity: 'Amsterdam',
  homeCrew: 'Christian, Oliver, Luca & Finn',
  revealImage: '/images/reveal/christmas-table.jpg',
  revealVideo: '/videos/reveal-ambient.mp4',
  christmasNote: {
    kicker: 'Christmas 2026 · A Private Invitation',
    headline: 'Thirty Hours, Completely Yours',
    salutation: 'My dearest Brittany,',
    paragraphs: [
      'Merry Christmas, love. Consider this your official boarding pass out of Amsterdam for thirty unhurried hours with Mal and Jenna — Friday morning, March 12 through Saturday afternoon, March 13, 2027.',
      'No school runs, no bedtime negotiations, and zero alarms. Oliver, Luca, and Finn are completely covered at home with me — snacks stocked, stories queued, and strict orders against any group-chat emergencies.',
      'You pick the city, how you travel, the townhouse suite, Friday night’s dinner table, and one or two favorite moments — with plenty of open hours baked in to wander, browse boutiques, and linger over coffee. London or Paris, it is entirely yours.',
    ],
    signOff: 'All my love, always — Christian',
  },
} as const;
