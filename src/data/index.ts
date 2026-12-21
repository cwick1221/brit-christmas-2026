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
    kicker: 'Christmas 2026 · From Christian',
    headline: 'Thirty Hours Off Duty',
    salutation: 'Brittany,',
    paragraphs: [
      'Merry Christmas. Here is your real gift: thirty hours completely off duty with Mal and Jenna — Friday morning, March 12 through Saturday afternoon, March 13, 2027.',
      'No school runs, no bedtimes, no alarms, and zero group-chat emergencies. I’ve got Oliver, Luca, and Finn completely covered in Amsterdam.',
      'Everything is taken care of. Pick London or Paris, train or flight, your hotel, and Friday dinner. Add an activity or two if you want — or skip the schedule altogether and just shop, eat, and breathe.',
    ],
    signOff: 'Enjoy the quiet. — Christian',
  },
} as const;
