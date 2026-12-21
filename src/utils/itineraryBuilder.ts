import type {
  CityData,
  DinnerOption,
  ExperienceOption,
  HotelOption,
  TransitOption,
} from '../data/types';

export type ItineraryCategory =
  | 'travel'
  | 'hotel'
  | 'dining'
  | 'experience'
  | 'leisure';

export interface ItinerarySlotItem {
  id: string;
  time: string;
  timeZone: string;
  title: string;
  subtitle?: string;
  neighborhood?: string;
  address?: string;
  note: string;
  category: ItineraryCategory;
  duration?: string;
  isHighlight?: boolean;
}

export interface ItineraryDay {
  id: 'friday' | 'saturday';
  dayLabel: string;
  dateLabel: string;
  subtitle: string;
  items: ItinerarySlotItem[];
}

function parseClockMinutes(clock: string, fallbackMinutes: number): number {
  const match = clock.trim().match(/^(\d{1,2}):(\d{2})/);
  if (!match) return fallbackMinutes;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return fallbackMinutes;
  return hours * 60 + minutes;
}

function formatClockMinutes(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function extractTimeOnly(label: string, fallback: string): string {
  const match = label.match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : fallback;
}

export function buildItinerary(
  cityData: CityData,
  transit: TransitOption | null,
  hotel: HotelOption | null,
  dinner: DinnerOption | null,
  seatingTime: string | null,
  experiences: ExperienceOption[]
): ItineraryDay[] {
  const isLondon = cityData.id === 'london';
  const localTz = isLondon ? 'GMT' : 'CET';
  const homeTz = 'CET';
  const isPlane = transit?.mode === 'plane';
  const hasEarlyLunch = Boolean(transit?.earlyFridayLunch);

  const fridayAfternoon = experiences.find((e) => e.slot === 'friday-afternoon') ?? null;
  const fridayNightcap = experiences.find((e) => e.slot === 'friday-nightcap') ?? null;
  const saturdayMorning = experiences.find((e) => e.slot === 'saturday-morning') ?? null;

  const hotelName = hotel ? hotel.name : `Your ${cityData.name} Boutique Suite`;
  const hotelHood = hotel ? hotel.neighborhood : isLondon ? 'Marylebone / Soho' : 'Le Marais / Right Bank';

  const resolvedSeating =
    seatingTime ||
    dinner?.seatingTimes[1] ||
    dinner?.seatingTimes[0] ||
    '20:15';
  const dinnerMins = parseClockMinutes(resolvedSeating, 20 * 60 + 15);
  const aperitifTime = formatClockMinutes(Math.max(18 * 60, dinnerMins - 45));
  const nightcapTime = formatClockMinutes(Math.min(23 * 60 + 15, dinnerMins + 125));

  const fridayItems: ItinerarySlotItem[] = [];

  // 1. Morning departure from Amsterdam
  if (transit) {
    const outDepartClock = extractTimeOnly(transit.outboundDepart, isPlane ? '10:00' : '10:30');
    const outDepartMins = parseClockMinutes(outDepartClock, 10 * 60 + 15);
    const checkInClock = formatClockMinutes(outDepartMins - (isPlane ? 105 : isLondon ? 60 : 30));

    fridayItems.push({
      id: 'fri-amsterdam-sendoff',
      time: checkInClock,
      timeZone: homeTz,
      title: `Amsterdam Send-Off · ${transit.departureTerminal}`,
      subtitle: 'Brittany, Mal & Jenna assemble',
      neighborhood: 'Amsterdam',
      note: isPlane
        ? 'Hand over the keys to Dad (Oliver, Luca & Finn are officially on boy-weekend duty). Breeze through Schiphol security with coffees in hand.'
        : isLondon
          ? 'Wave goodbye to Dad and the boys, clear Eurostar border control at Amsterdam Centraal, and pick up coffees and pastries for the carriage.'
          : 'No airport queues — leave Dad with Oliver, Luca & Finn and stroll right onto the Eurostar platform with croissants and espressos.',
      category: 'travel',
    });

    fridayItems.push({
      id: 'fri-outbound-transit',
      time: outDepartClock,
      timeZone: homeTz,
      title: `${transit.carrier} to ${cityData.name}`,
      subtitle: `${transit.departureTerminal} → ${transit.arrivalTerminal} (${transit.duration})`,
      note: isLondon
        ? `Arrives ${transit.outboundArrive}. ${transit.arrivalAdvantage} Bonus: London GMT gives you an extra clock hour back on arrival.`
        : `Arrives ${transit.outboundArrive} (same CET time zone as Amsterdam). ${transit.arrivalAdvantage}`,
      category: 'travel',
      duration: transit.duration,
      isHighlight: true,
    });
  } else {
    fridayItems.push({
      id: 'fri-transit-placeholder',
      time: '10:15',
      timeZone: homeTz,
      title: `Mid-Morning Departure from Amsterdam`,
      subtitle: `Direct to ${cityData.name} — choose Train or Flight in Chapter 01`,
      neighborhood: 'Amsterdam',
      note: isLondon
        ? 'Leave Dad in charge of Oliver, Luca & Finn and cross the Channel — London GMT winds clocks back 1 hour on arrival.'
        : 'Leave Dad in charge of Oliver, Luca & Finn and head south to Paris — same time zone as Amsterdam.',
      category: 'travel',
    });
  }

  // 2. Arrival & Hotel Bag Drop / Check-in
  const arrivalDropTime = transit
    ? isPlane
      ? isLondon
        ? '11:10'
        : '12:15'
      : isLondon
        ? '14:25'
        : '14:00'
    : isLondon
      ? '13:30'
      : '13:45';

  fridayItems.push({
    id: 'fri-hotel-arrival',
    time: arrivalDropTime,
    timeZone: localTz,
    title: hasEarlyLunch ? `Bag Drop & Welcome Coffee · ${hotelName}` : `Suite Check-In · ${hotelName}`,
    subtitle: hotel ? `${hotel.suiteConfigName} · ${hotel.bedSetup}` : 'Drop weekenders & slip into escape mode',
    neighborhood: hotelHood,
    address: hotel?.address,
    note: hotel
      ? hasEarlyLunch
        ? `Drop weekenders with the concierge (early check-in if ready), admire the ${hotel.brandVibe.toLowerCase()} interiors, and head straight out for lunch.`
        : `${hotel.walkNote} Unpack weekenders into ${hotel.suiteConfigName} and toast the first hour in ${cityData.name}.`
      : `Drop bags at your chosen boutique hotel in ${cityData.name} and kick off the 30-hour escape.`,
    category: 'hotel',
    isHighlight: Boolean(hotel),
  });

  // 3. Early-Flight Bonus: Lively Friday Welcome Lunch
  if (hasEarlyLunch) {
    fridayItems.push({
      id: 'fri-welcome-lunch',
      time: isLondon ? '12:15' : '12:55',
      timeZone: localTz,
      title: isLondon
        ? 'Lively First-Hour London Welcome Lunch'
        : 'Sidewalk Café Welcome Lunch in Paris',
      subtitle: 'Early-flight bonus — before-noon arrival reward',
      neighborhood: hotelHood,
      note: isLondon
        ? `Because the KLM Cityhopper flight lands at 10:25 GMT, you score a celebratory Friday lunch around ${hotelHood} — crisp white wine, sharing plates, and zero school-run talk.`
        : `Landing at 11:20 CET unlocks an unhurried Parisian lunch on a sunny terrace near ${hotelHood} — chilled Sancerre, warm baguette, and a toast to 30 kid-free hours.`,
      category: 'dining',
      duration: '1h 30m',
      isHighlight: true,
    });
  }

  // 4. Friday Afternoon Experience
  const afternoonStart = hasEarlyLunch
    ? isLondon
      ? '14:30'
      : '14:45'
    : isLondon
      ? '15:15'
      : '14:45';

  if (fridayAfternoon) {
    fridayItems.push({
      id: 'fri-afternoon-experience',
      time: afternoonStart,
      timeZone: localTz,
      title: fridayAfternoon.name,
      subtitle: `${fridayAfternoon.slotLabel} · ${fridayAfternoon.duration}`,
      neighborhood: fridayAfternoon.neighborhood,
      address: fridayAfternoon.address,
      note: `${fridayAfternoon.tagline} ${fridayAfternoon.conciergeNote}`,
      category: 'experience',
      duration: fridayAfternoon.duration,
      isHighlight: true,
    });
  } else {
    fridayItems.push({
      id: 'fri-afternoon-leisure',
      time: afternoonStart,
      timeZone: localTz,
      title: isLondon ? 'Unscheduled Boutique Drift' : 'Right Bank Galleries & Concept Stores',
      subtitle: 'Open Friday afternoon slot — add a Moment in Chapter 04',
      neighborhood: hotelHood,
      note: isLondon
        ? 'Stroll independent bookshops, flower stalls, and design boutiques at your own unhurried pace.'
        : 'Wander courtyards, perfume houses, and patisserie windows with nowhere you have to be.',
      category: 'leisure',
    });
  }

  // 5. Suite Refresh & Champagne before evening
  const refreshTime = formatClockMinutes(Math.min(18 * 60, dinnerMins - 105));
  fridayItems.push({
    id: 'fri-suite-refresh',
    time: refreshTime,
    timeZone: localTz,
    title: hasEarlyLunch ? `Suite Check-In & Golden-Hour Bubbles` : 'Golden-Hour Freshen Up',
    subtitle: hotel ? `${hotel.name} · ${hotel.suiteConfigName}` : 'Dress for Friday night',
    neighborhood: hotelHood,
    note: 'Pop a chilled bottle, swap into evening shoes, and check in with a quick photo from Dad showing Oliver, Luca & Finn mid-pizza night.',
    category: 'hotel',
  });

  // 6. Pre-Dinner Aperitif + Friday Dinner
  if (dinner) {
    fridayItems.push({
      id: 'fri-aperitif',
      time: aperitifTime,
      timeZone: localTz,
      title: 'Pre-Dinner Aperitif',
      subtitle: `Near ${dinner.name} · ${dinner.neighborhood}`,
      neighborhood: dinner.neighborhood,
      note: dinner.aperitifPairing,
      category: 'dining',
      duration: '45m',
    });

    const topDishes = dinner.signatureDishes
      .slice(0, 2)
      .map((d) => d.name)
      .join(' & ');

    fridayItems.push({
      id: 'fri-dinner',
      time: resolvedSeating,
      timeZone: localTz,
      title: dinner.isBrittanyPick ? `${dinner.name} ★ Brittany's Pick` : dinner.name,
      subtitle: `${dinner.cuisine} · Table for 3 at ${resolvedSeating} ${localTz}`,
      neighborhood: dinner.neighborhood,
      address: dinner.address,
      note: `${dinner.tagline}${topDishes ? ` Order: ${topDishes}.` : ''} ${dinner.bookingTip}`,
      category: 'dining',
      duration: '2h',
      isHighlight: true,
    });
  } else {
    fridayItems.push({
      id: 'fri-dinner-placeholder',
      time: resolvedSeating,
      timeZone: localTz,
      title: `Friday Night Feast in ${cityData.name}`,
      subtitle: 'Table for 3 — pick your restaurant in Chapter 03',
      neighborhood: isLondon ? 'Soho / Central London' : 'Le Marais / 11e',
      note: isLondon
        ? 'Tip: Hoppers in Soho is already starred as Brittany’s Pick if Sri Lankan hoppers and spiced cocktails are calling.'
        : 'Choose from our five curated Friday-night Parisian tables in Chapter 03.',
      category: 'dining',
    });
  }

  // 7. Friday Nightcap
  if (fridayNightcap) {
    const isTheatre = /theatre|west end|curtain/i.test(
      `${fridayNightcap.id} ${fridayNightcap.name}`
    );
    fridayItems.push({
      id: 'fri-nightcap',
      time: isTheatre ? '19:30' : nightcapTime,
      timeZone: localTz,
      title: fridayNightcap.name,
      subtitle: isTheatre
        ? `${fridayNightcap.slotLabel} · Curtain timing (pair with pre- or post-theatre dining)`
        : `${fridayNightcap.slotLabel} · ${fridayNightcap.duration}`,
      neighborhood: fridayNightcap.neighborhood,
      address: fridayNightcap.address,
      note: `${fridayNightcap.tagline} ${fridayNightcap.conciergeNote}`,
      category: 'experience',
      duration: fridayNightcap.duration,
      isHighlight: true,
    });
  } else {
    fridayItems.push({
      id: 'fri-nightcap-leisure',
      time: nightcapTime,
      timeZone: localTz,
      title: `Fireside Nightcap · ${hotelName}`,
      subtitle: 'One last glass before silk sheets',
      neighborhood: hotelHood,
      note: 'Drift back to the hotel parlour for a digestif or herbal tea — knowing tomorrow morning has zero alarms.',
      category: 'leisure',
    });
  }

  // Sort Friday chronologically if theatre was selected earlier than late dinner
  fridayItems.sort((a, b) => {
    const tzAdjust = (item: ItinerarySlotItem) => {
      const mins = parseClockMinutes(item.time, 0);
      // Convert CET Amsterdam morning slots into local time for accurate chronological ordering
      if (isLondon && item.timeZone === 'CET') return mins - 60;
      return mins;
    };
    return tzAdjust(a) - tzAdjust(b);
  });

  // ---------------- SATURDAY MARCH 13, 2027 ----------------
  const saturdayItems: ItinerarySlotItem[] = [];

  saturdayItems.push({
    id: 'sat-slow-morning',
    time: '09:00',
    timeZone: localTz,
    title: isLondon ? 'Slow Morning, Tea & Pastries' : 'Café Crème & Warm Croissants',
    subtitle: `${hotelName} · Zero 6:45 AM wake-ups`,
    neighborhood: hotelHood,
    note: 'Coffee in robes, catching up on Friday night’s highlights, and leisurely packing weekenders before leaving bags with reception.',
    category: 'hotel',
  });

  if (saturdayMorning) {
    saturdayItems.push({
      id: 'sat-morning-experience',
      time: '10:15',
      timeZone: localTz,
      title: saturdayMorning.name,
      subtitle: `${saturdayMorning.slotLabel} · ${saturdayMorning.duration}`,
      neighborhood: saturdayMorning.neighborhood,
      address: saturdayMorning.address,
      note: `${saturdayMorning.tagline} ${saturdayMorning.conciergeNote}`,
      category: 'experience',
      duration: saturdayMorning.duration,
      isHighlight: true,
    });
  } else {
    saturdayItems.push({
      id: 'sat-morning-leisure',
      time: '10:15',
      timeZone: localTz,
      title: isLondon ? 'Saturday Market & Bakery Walk' : 'Saturday Patisserie & Vintage Stroll',
      subtitle: 'Open Saturday morning slot — pick a Moment in Chapter 04',
      neighborhood: hotelHood,
      note: isLondon
        ? 'Pick up cardamom buns, browse antique stalls, and pick out little treats for Oliver, Luca & Finn.'
        : 'Browse vintage treasures, pick up salted-butter caramels for the boys, and soak in Saturday morning Paris.',
      category: 'leisure',
    });
  }

  // Farewell lunch & bag collection
  saturdayItems.push({
    id: 'sat-farewell-lunch',
    time: '12:45',
    timeZone: localTz,
    title: 'Farewell Light Lunch & Bag Collection',
    subtitle: `Collect weekenders from ${hotelName}`,
    neighborhood: hotelHood,
    note: 'One final toast to Brittany, Mal & Jenna, collect bags from the concierge, and slip souvenirs into your tote.',
    category: 'dining',
    duration: '1h',
  });

  // Return transfer & transit home
  if (transit) {
    const retDepartClock = extractTimeOnly(transit.returnDepart, isPlane ? '16:00' : '15:15');
    const retDepartMins = parseClockMinutes(retDepartClock, 15 * 60 + 30);
    const transferClock = formatClockMinutes(
      retDepartMins - (isPlane ? (isLondon ? 120 : 135) : isLondon ? 75 : 50)
    );

    saturdayItems.push({
      id: 'sat-return-transfer',
      time: transferClock,
      timeZone: localTz,
      title: `Transfer to ${transit.arrivalTerminal}`,
      subtitle: isPlane ? 'Airport check-in & breeze through security' : 'Station arrival & boarding',
      note: isPlane
        ? isLondon
          ? 'London City Airport (LCY) is famously compact — quick security and an easy gate walk.'
          : 'Smooth cab to Paris CDG with plenty of cushion for duty-free macarons.'
        : isLondon
          ? 'Arrive at St Pancras International ~65 minutes early for passport control and carriage snacks.'
          : 'Short cab to Gare du Nord — effortless Schengen platform boarding.',
      category: 'travel',
    });

    saturdayItems.push({
      id: 'sat-return-transit',
      time: retDepartClock,
      timeZone: localTz,
      title: `${transit.carrier} Home to Amsterdam`,
      subtitle: `${transit.arrivalTerminal} → ${transit.departureTerminal} (${transit.duration})`,
      note: `Arrives Amsterdam ${transit.returnArrive}. Back home to Dad, Oliver, Luca & Finn with batteries completely recharged.`,
      category: 'travel',
      duration: transit.duration,
      isHighlight: true,
    });
  } else {
    saturdayItems.push({
      id: 'sat-return-placeholder',
      time: '15:30',
      timeZone: localTz,
      title: 'Afternoon Journey Home to Amsterdam',
      subtitle: 'Select your return mode in Chapter 01',
      note: 'Back in Amsterdam by early evening — right in time for hugs with Dad, Oliver, Luca & Finn.',
      category: 'travel',
    });
  }

  return [
    {
      id: 'friday',
      dayLabel: 'Friday',
      dateLabel: 'March 12, 2027',
      subtitle: hasEarlyLunch
        ? `Early Arrival · Welcome Lunch · ${cityData.name} by Night`
        : `Midday Arrival · Afternoon Moments · ${cityData.name} by Night`,
      items: fridayItems,
    },
    {
      id: 'saturday',
      dayLabel: 'Saturday',
      dateLabel: 'March 13, 2027',
      subtitle: 'Slow Morning · Final Indulgence · Home by Evening',
      items: saturdayItems,
    },
  ];
}
