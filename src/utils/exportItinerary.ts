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
  days?: ItineraryDay[];
}

export type ShareResult = 'shared' | 'copied' | 'failed';

export function formatItineraryText(payload: ItineraryExportPayload): string {
  const { cityData, transit, hotel, dinner, seatingTime, experiences } = payload;
  const days =
    payload.days ??
    buildItinerary(cityData, transit, hotel, dinner, seatingTime, experiences);

  const lines: string[] = [];
  const divider = '────────────────────────────────────────';

  lines.push(`BRITTANY'S ESCAPE — ${cityData.name.toUpperCase()}`);
  lines.push('Christmas 2026 Gift Keepsake · 30-Hour Girls’ Overnight');
  lines.push(divider);
  lines.push('Travellers: Brittany, Mal & Jenna (Party of 3)');
  lines.push('Dates:      Friday, March 12 – Saturday, March 13, 2027');
  lines.push(`Route:      Amsterdam ↔ ${cityData.name}, ${cityData.country}`);
  lines.push('Home Base:  Dad holding down the fort with Oliver, Luca & Finn');
  lines.push('');

  lines.push('CURATED SELECTIONS');
  lines.push(divider);
  if (transit) {
    lines.push(
      `• Journey:  ${transit.title} (${transit.carrier}) — ${transit.outboundDepart} → ${transit.outboundArrive}`
    );
    lines.push(
      `            Return: ${transit.returnDepart} → ${transit.returnArrive} · Est. $${transit.estimatedPricePP} pp RT (${transit.priceRangeLabel})`
    );
  } else {
    lines.push('• Journey:  Not yet selected');
  }

  if (hotel) {
    lines.push(
      `• Suite:    ${hotel.name} (${hotel.neighborhood}) — ${hotel.suiteConfigName}`
    );
    lines.push(
      `            ${hotel.bedSetup} · Est. $${hotel.estimatedTotalUSD} total / night (${hotel.priceRangeLabel})`
    );
  } else {
    lines.push('• Suite:    Not yet selected');
  }

  if (dinner) {
    const resolvedTime =
      seatingTime || dinner.seatingTimes[1] || dinner.seatingTimes[0] || '20:15';
    lines.push(
      `• Dinner:   ${dinner.name}${dinner.isBrittanyPick ? " (Brittany's Pick)" : ''} · ${dinner.cuisine} · ${dinner.neighborhood}`
    );
    lines.push(
      `            Friday seating at ${resolvedTime} · Est. $${dinner.estimatedPP} pp`
    );
  } else {
    lines.push('• Dinner:   Not yet selected');
  }

  if (experiences.length > 0) {
    lines.push('• Moments:');
    for (const exp of experiences) {
      lines.push(
        `            – [${exp.slotLabel}] ${exp.name} (${exp.neighborhood}, est. $${exp.estimatedPP} pp)`
      );
    }
  } else {
    lines.push('• Moments:  Open itinerary');
  }

  // Cost Snapshot
  const transitPP = transit?.estimatedPricePP ?? 0;
  const transitTotal = transitPP * 3;
  const hotelTotal = hotel?.estimatedTotalUSD ?? 0;
  const diningAndExpPP =
    (dinner?.estimatedPP ?? 0) +
    experiences.reduce((sum, exp) => sum + exp.estimatedPP, 0);

  lines.push('');
  lines.push('BUDGET SNAPSHOT');
  lines.push(divider);
  if (transit) {
    lines.push(
      `• Transit:  $${transitPP} pp RT ($${transitTotal} for 3) — target ≤ $300 pp`
    );
  }
  if (hotel) {
    lines.push(`• Hotel:    $${hotelTotal} total (1 night for 3) — target ≤ $700 total`);
  }
  if (diningAndExpPP > 0) {
    lines.push(
      `• Dining & Moments: ~$${diningAndExpPP} pp (~$${diningAndExpPP * 3} for 3)`
    );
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
    }
  }

  lines.push('');
  lines.push('Merry Christmas, Brittany — bags packed, boys covered. x');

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
