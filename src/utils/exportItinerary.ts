import type {
  CityData,
  DinnerOption,
  ExperienceOption,
  HotelOption,
  TransitOption,
} from '../data/types';
import { buildItinerary, type ItineraryDay } from './itineraryBuilder';

export interface ItineraryExportPayload {
  cityData: CityData;
  transit: TransitOption | null;
  hotel: HotelOption | null;
  dinner: DinnerOption | null;
  seatingTime: string | null;
  experiences: ExperienceOption[];
  skipActivities?: boolean;
  days?: ItineraryDay[];
}

export type ShareResult = 'shared' | 'copied' | 'failed';

export function formatItineraryText(payload: ItineraryExportPayload): string {
  const { cityData, transit, hotel, dinner, seatingTime, experiences } = payload;
  const skipActivities = payload.skipActivities ?? false;
  const days =
    payload.days ??
    buildItinerary(
      cityData,
      transit,
      hotel,
      dinner,
      seatingTime,
      experiences,
      skipActivities
    );

  const lines: string[] = [];
  const divider = '────────────────────────────────────────';

  lines.push(`BRITTANY'S ESCAPE — ${cityData.name.toUpperCase()}`);
  lines.push('Christmas 2026 Gift · 30 Hours Off Duty');
  lines.push(divider);
  lines.push('Travellers: Brittany, Mal & Jenna (Party of 3)');
  lines.push('Dates:      Friday, March 12 – Saturday, March 13, 2027');
  lines.push(`Route:      Amsterdam ↔ ${cityData.name}, ${cityData.country}`);
  lines.push('Home Base:  Christian holding down the fort with Oliver, Luca & Finn');
  lines.push('');

  lines.push('CURATED SELECTIONS');
  lines.push(divider);
  if (transit) {
    lines.push(
      `• Journey:  ${transit.title} (${transit.carrier}) — ${transit.outboundDepart} → ${transit.outboundArrive}`
    );
    lines.push(
      `            Return: ${transit.returnDepart} → ${transit.returnArrive} (${transit.duration})`
    );
  } else {
    lines.push('• Journey:  Not yet selected');
  }

  if (hotel) {
    lines.push(
      `• Suite:    ${hotel.name} (${hotel.neighborhood}) — ${hotel.suiteConfigName}`
    );
    lines.push(`            ${hotel.bedSetup} · ${hotel.address}`);
    if (hotel.googleMapsUrl) {
      lines.push(`            Map: ${hotel.googleMapsUrl}`);
    }
  } else {
    lines.push('• Suite:    Not yet selected');
  }

  if (dinner) {
    const resolvedTime =
      seatingTime || dinner.seatingTimes[1] || dinner.seatingTimes[0] || '20:15';
    lines.push(
      `• Dinner:   ${dinner.name}${dinner.isBrittanyPick ? " ★ Brittany's Pick" : ''} · ${dinner.cuisine} · ${dinner.neighborhood}`
    );
    lines.push(`            Friday seating at ${resolvedTime} · ${dinner.address}`);
    if (dinner.googleMapsUrl) {
      lines.push(`            Map: ${dinner.googleMapsUrl}`);
    }
  } else {
    lines.push('• Dinner:   Not yet selected');
  }

  if (experiences.length > 0) {
    lines.push('• Moments:');
    for (const exp of experiences) {
      lines.push(`            – [${exp.slotLabel}] ${exp.name} (${exp.neighborhood})`);
      if (exp.googleMapsUrl) {
        lines.push(`              Map: ${exp.googleMapsUrl}`);
      }
    }
  } else if (skipActivities) {
    lines.push(
      '• Schedule: Activities skipped — Travel, Hotel & Dinner only (wide open to shop & wander)'
    );
  } else {
    lines.push('• Moments:  Completely unhurried — wandering, shopping & cafés');
  }

  if (cityData.shoppingStreets && cityData.shoppingStreets.length > 0) {
    lines.push('');
    lines.push('FAVOURITE SHOPPING STREETS TO WANDER');
    lines.push(divider);
    lines.push(`• ${cityData.shoppingStreets.join(' · ')}`);
  }

  if (cityData.weekendHighlights && cityData.weekendHighlights.length > 0) {
    lines.push('');
    lines.push('HAPPENING MARCH 12–13, 2027');
    lines.push(divider);
    for (const ev of cityData.weekendHighlights) {
      lines.push(`• ${ev.title} (${ev.timing}) — ${ev.venue}`);
      lines.push(`  ${ev.note}`);
      if (ev.googleMapsUrl) {
        lines.push(`  Map: ${ev.googleMapsUrl}`);
      }
    }
  }

  // Day-by-Day Schedule
  for (const day of days) {
    lines.push('');
    lines.push(`${day.dayLabel.toUpperCase()}, ${day.dateLabel.toUpperCase()}`);
    lines.push(day.subtitle);
    lines.push(divider);
    for (const item of day.items) {
      const loc = item.neighborhood ? ` · ${item.neighborhood}` : '';
      lines.push(`${item.time} ${item.timeZone}  ${item.title}${loc}`);
      if (item.subtitle) {
        lines.push(`           ${item.subtitle}`);
      }
      lines.push(`           ${item.note}`);
      if (item.googleMapsUrl && (item.category === 'hotel' || item.category === 'dining' || item.category === 'experience')) {
        lines.push(`           Map: ${item.googleMapsUrl}`);
      }
    }
  }

  lines.push('');
  lines.push(
    'Merry Christmas, Brittany — boys covered, thirty hours off duty. Enjoy the quiet. — Christian'
  );

  return lines.join('\n');
}

export async function copyItineraryToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback for iPad Safari contexts
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareItinerary(
  payloadOrText: ItineraryExportPayload | string,
  title?: string
): Promise<ShareResult> {
  const text =
    typeof payloadOrText === 'string'
      ? payloadOrText
      : formatItineraryText(payloadOrText);

  const shareTitle =
    title ??
    (typeof payloadOrText === 'string'
      ? "Brittany's Escape — March 12–13, 2027"
      : `Brittany's Escape — ${payloadOrText.cityData.name} (Mar 12–13, 2027)`);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: shareTitle,
        text,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'failed';
      }
      // Fall back cleanly to clipboard copy on non-abort share failures
    }
  }

  const copied = await copyItineraryToClipboard(text);
  return copied ? 'copied' : 'failed';
}

export function printKeepsake(): void {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print();
  }
}
