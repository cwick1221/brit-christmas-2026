import type { City } from './data';
import type { Draft } from './store';

export function shareText(c: City, d: Draft, note = ''): string {
  const journey = c.journey.find((o) => o.id === d.journey);
  const hotel = c.hotel.find((o) => o.id === d.hotel);
  const dinner = c.dinner.find((o) => o.id === d.dinner);
  const extras = c.extras.filter((o) => d.extras.includes(o.id)).map((o) => o.name);
  return [
    `${c.name}, March 12 to 13, 2027`,
    journey?.trip && `Out: ${journey.trip.out.how}, Friday ${journey.trip.out.leave}`,
    hotel && `Hotel: ${hotel.name}, ${hotel.area}`,
    dinner && `Dinner: ${dinner.name}, Friday ${d.time ?? 'evening'}`,
    `Plans: ${extras.length ? extras.join('; ') : 'none, on purpose'}`,
    journey?.trip &&
      `Back: ${journey.trip.back.how}, Saturday ${journey.trip.back.leave.toLowerCase()}, home by ${journey.trip.back.arrive}`,
    note.trim() && `Note: ${note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export async function share(
  title: string,
  text: string,
): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}
