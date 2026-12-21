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
  googleMapsUrl?: string;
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

function makeMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildItinerary(
  cityData: CityData,
  transit: TransitOption | null,
  hotel: HotelOption | null,
  dinner: DinnerOption | null,
  seatingTime: string | null,
  experiences: ExperienceOption[],
  skipActivities = false
): ItineraryDay[] {
  const isLondon = cityData.id === 'london';
  const localTz = isLondon ? 'GMT' : 'CET';
  const homeTz = 'CET';
  const isPlane = transit?.mode === 'plane';
  const hasEarlyLunch = Boolean(transit?.earlyFridayLunch);
  const isActivitiesSkipped = skipActivities && experiences.length === 0;

  // Distribute 0, 1, or 2 relaxed experiences cleanly across Friday afternoon & Saturday morning
  const fridayExperiences = experiences.filter((e) => e.slot === 'friday-afternoon');
  const saturdayExperiences = experiences.filter((e) => e.slot === 'saturday-morning');
  const flexibleExperiences = experiences.filter((e) => e.slot === 'flexible');

  for (const exp of flexibleExperiences) {
    if (fridayExperiences.length === 0) {
      fridayExperiences.push(exp);
    } else if (saturdayExperiences.length === 0) {
      saturdayExperiences.push(exp);
    } else {
      fridayExperiences.push(exp);
    }
  }

  const streets =
    cityData.shoppingStreets && cityData.shoppingStreets.length > 0
      ? cityData.shoppingStreets
      : isLondon
        ? ['Marylebone High Street', 'Liberty London & Carnaby', 'Mount Street & Mayfair', 'Chiltern Street']
        : ['Rue des Francs-Bourgeois & Le Marais', 'Palais-Royal & Rue Saint-Honoré', 'Rue des Martyrs (SoPi)', 'Saint-Germain-des-Prés & Le Bon Marché'];

  const fridayStreets = streets.slice(0, 2);
  const saturdayStreets = streets.slice(2, 4).length > 0 ? streets.slice(2, 4) : streets.slice(0, 2);

  const hotelName = hotel ? hotel.name : `Your ${cityData.name} Boutique Suite`;
  const hotelHood = hotel ? hotel.neighborhood : isLondon ? 'Marylebone / Soho' : 'Le Marais / Right Bank';

  const resolvedSeating =
    seatingTime ||
    dinner?.seatingTimes[1] ||
    dinner?.seatingTimes[0] ||
    '20:15';
  const dinnerMins = parseClockMinutes(resolvedSeating, 20 * 60 + 15);
  const aperitifTime = formatClockMinutes(Math.max(18 * 60 + 15, dinnerMins - 45));
  const nightcapTime = formatClockMinutes(Math.min(23 * 60, dinnerMins + 125));

  // ---------------- FRIDAY MARCH 12, 2027 ----------------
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
      googleMapsUrl: makeMapsSearchUrl(`${transit.departureTerminal}, Amsterdam`),
      note: isPlane
        ? 'Hand off the morning to Christian — Oliver, Luca & Finn are fully covered. Grab coffees and glide through Schiphol.'
        : isLondon
          ? 'Wave goodbye to Christian and the boys, clear Eurostar border control at Amsterdam Centraal, and pick up coffees and pastries for the carriage.'
          : 'Leave Christian holding down the fort with Oliver, Luca & Finn, and stroll straight onto the Eurostar platform with croissants and espressos.',
      category: 'travel',
    });

    fridayItems.push({
      id: 'fri-outbound-transit',
      time: outDepartClock,
      timeZone: homeTz,
      title: `${transit.carrier} to ${cityData.name}`,
      subtitle: `${transit.departureTerminal} → ${transit.arrivalTerminal} (${transit.duration})`,
      googleMapsUrl: makeMapsSearchUrl(`${transit.arrivalTerminal}, ${cityData.name}`),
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
      title: 'Mid-Morning Departure from Amsterdam',
      subtitle: `Direct to ${cityData.name} — choose Train or Flight in Step 01`,
      neighborhood: 'Amsterdam',
      note: isLondon
        ? 'Christian has Oliver, Luca & Finn completely covered — cross the Channel and enjoy the extra GMT clock hour on arrival.'
        : 'Christian has Oliver, Luca & Finn completely covered — head south to Paris on the exact same clock as Amsterdam.',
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
    googleMapsUrl: hotel?.googleMapsUrl,
    note: hotel
      ? hasEarlyLunch
        ? `Drop weekenders with the concierge (early check-in if ready), admire the ${hotel.brandVibe.toLowerCase()} interiors, and step right out for lunch.`
        : `${hotel.walkNote} Unpack weekenders into ${hotel.suiteConfigName} and toast your first hour in ${cityData.name}.`
      : `Drop bags at your chosen boutique hotel in ${cityData.name} and kick off 30 unhurried hours.`,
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
      googleMapsUrl: makeMapsSearchUrl(`${hotelHood}, ${cityData.name}`),
      note: isLondon
        ? `Landing at 10:25 GMT unlocks a celebratory Friday lunch around ${hotelHood} — crisp white wine, sharing plates, and zero school-run talk.`
        : `Landing at 11:20 CET unlocks an unhurried Parisian lunch on a sunny terrace near ${hotelHood} — chilled Sancerre, warm baguette, and a toast to 30 kid-free hours.`,
      category: 'dining',
      duration: '1h 30m',
      isHighlight: true,
    });
  }

  // 4. Friday Afternoon — Relaxed Picks + Generous Unhurried Boutique Shopping & Wandering
  const afternoonAnchor = hasEarlyLunch
    ? isLondon
      ? '14:15'
      : '14:30'
    : isLondon
      ? '15:00'
      : '14:45';

  if (fridayExperiences.length === 0) {
    fridayItems.push({
      id: 'fri-boutique-shopping',
      time: afternoonAnchor,
      timeZone: localTz,
      title: isActivitiesSkipped
        ? 'No Agenda · Shop, Coffee & Wander'
        : 'Unhurried Boutique Shopping & Wandering',
      subtitle: fridayStreets.join(' · '),
      neighborhood: fridayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${fridayStreets[0]}, ${cityData.name}`),
      note: isActivitiesSkipped
        ? `Zero scheduled stops before Friday dinner. Take the afternoon entirely as it comes — browse boutiques, grab coffee or a glass of wine, and wander ${fridayStreets.join(' and ')} at your own pace.`
        : isLondon
          ? `Zero timetable pressure: browse independent boutiques, perfumers, homeware shops, and bookshops along ${fridayStreets.join(' and ')} with an afternoon flat white or glass of fizz along the way.`
          : `Pure Parisian drift: linger in independent boutiques, apothecaries, and sunlit courtyards along ${fridayStreets.join(' and ')} with nowhere you have to rush.`,
      category: 'leisure',
      duration: '2h 45m',
    });
  } else if (fridayExperiences.length === 1) {
    const exp = fridayExperiences[0];
    fridayItems.push({
      id: `fri-exp-${exp.id}`,
      time: afternoonAnchor,
      timeZone: localTz,
      title: exp.name,
      subtitle: `${exp.slotLabel} · ${exp.duration}`,
      neighborhood: exp.neighborhood,
      address: exp.address,
      googleMapsUrl: exp.googleMapsUrl,
      note: `${exp.tagline} ${exp.conciergeNote}`,
      category: 'experience',
      duration: exp.duration,
      isHighlight: true,
    });

    const shopStart = formatClockMinutes(
      Math.min(16 * 60 + 45, parseClockMinutes(afternoonAnchor, 14 * 60 + 30) + 105)
    );
    fridayItems.push({
      id: 'fri-boutique-shopping',
      time: shopStart,
      timeZone: localTz,
      title: 'Unhurried Boutique Shopping & Wandering',
      subtitle: fridayStreets.join(' · '),
      neighborhood: fridayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${fridayStreets[0]}, ${cityData.name}`),
      note: `Built-in breathing room after ${exp.name}: meander through ${fridayStreets.join(' and ')} for window-shopping, coffee, and effortless browsing before heading back to dress for dinner.`,
      category: 'leisure',
      duration: '1h 15m',
    });
  } else {
    const [firstExp, secondExp] = fridayExperiences;
    fridayItems.push({
      id: `fri-exp-${firstExp.id}`,
      time: afternoonAnchor,
      timeZone: localTz,
      title: firstExp.name,
      subtitle: `${firstExp.slotLabel} · ${firstExp.duration}`,
      neighborhood: firstExp.neighborhood,
      address: firstExp.address,
      googleMapsUrl: firstExp.googleMapsUrl,
      note: `${firstExp.tagline} ${firstExp.conciergeNote}`,
      category: 'experience',
      duration: firstExp.duration,
      isHighlight: true,
    });

    fridayItems.push({
      id: 'fri-boutique-shopping',
      time: '16:00',
      timeZone: localTz,
      title: 'Unhurried Boutique Shopping & Wandering',
      subtitle: fridayStreets[0],
      neighborhood: fridayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${fridayStreets[0]}, ${cityData.name}`),
      note: `Take the scenic route along ${fridayStreets.join(' and ')} — pop into favourite boutiques on the walk between stops.`,
      category: 'leisure',
      duration: '45m',
    });

    fridayItems.push({
      id: `fri-exp-${secondExp.id}`,
      time: '16:45',
      timeZone: localTz,
      title: secondExp.name,
      subtitle: `${secondExp.slotLabel} · ${secondExp.duration}`,
      neighborhood: secondExp.neighborhood,
      address: secondExp.address,
      googleMapsUrl: secondExp.googleMapsUrl,
      note: `${secondExp.tagline} ${secondExp.conciergeNote}`,
      category: 'experience',
      duration: secondExp.duration,
      isHighlight: true,
    });
  }

  // 5. Suite Refresh & Golden-Hour Bubbles
  const refreshTime = formatClockMinutes(Math.min(18 * 60 + 15, Math.max(17 * 60 + 45, dinnerMins - 105)));
  fridayItems.push({
    id: 'fri-suite-refresh',
    time: refreshTime,
    timeZone: localTz,
    title: hasEarlyLunch ? 'Suite Check-In & Golden-Hour Bubbles' : 'Golden-Hour Freshen Up',
    subtitle: hotel ? `${hotel.name} · ${hotel.suiteConfigName}` : 'Dress for Friday night',
    neighborhood: hotelHood,
    googleMapsUrl: hotel?.googleMapsUrl,
    note: 'Pop a chilled bottle, swap into evening shoes, and smile at a quick photo from Christian showing Oliver, Luca & Finn mid-pizza night.',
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
      googleMapsUrl: dinner.googleMapsUrl,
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
      googleMapsUrl: dinner.googleMapsUrl,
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
      subtitle: 'Table for 3 — pick your restaurant in Step 03',
      neighborhood: isLondon ? 'Soho / Mayfair' : 'Le Marais / 11e',
      note: isLondon
        ? 'Tip: Hoppers in Soho is already starred as Brittany’s Pick if Sri Lankan hoppers and spiced cocktails are calling.'
        : 'Choose from our five curated Friday-night Parisian tables in Step 03.',
      category: 'dining',
    });
  }

  // 7. Relaxed Fireside Nightcap (zero rushed late-night schedule)
  fridayItems.push({
    id: 'fri-nightcap-leisure',
    time: nightcapTime,
    timeZone: localTz,
    title: `Unhurried Nightcap · ${hotelName}`,
    subtitle: 'One last glass before silk sheets',
    neighborhood: hotelHood,
    googleMapsUrl: hotel?.googleMapsUrl,
    note: 'Drift back to the hotel parlour for a digestif, martini, or chamomile tea — knowing tomorrow morning has zero alarms and zero school runs.',
    category: 'leisure',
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
    googleMapsUrl: hotel?.googleMapsUrl,
    note: 'Coffee in robes, recapping Friday night with Mal & Jenna, and packing weekenders at leisure before leaving bags with reception.',
    category: 'hotel',
  });

  if (saturdayExperiences.length === 0) {
    saturdayItems.push({
      id: 'sat-boutique-shopping',
      time: '10:00',
      timeZone: localTz,
      title: isActivitiesSkipped
        ? 'Wide-Open Morning · Boutiques & Cafés'
        : 'Unhurried Boutique Shopping & Wandering',
      subtitle: saturdayStreets.join(' · '),
      neighborhood: saturdayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${saturdayStreets[0]}, ${cityData.name}`),
      note: isActivitiesSkipped
        ? `No timetable before heading home. Linger over a second coffee, browse boutiques along ${saturdayStreets.join(' and ')}, and soak up the quiet.`
        : isLondon
          ? `A whole unhurried Saturday morning to wander ${saturdayStreets.join(' and ')} — grab cardamom buns, browse independent boutiques, and tuck a treat into your tote for Oliver, Luca & Finn.`
          : `A wide-open Saturday morning strolling ${saturdayStreets.join(' and ')} — patisserie stop, vintage browsing, and salted-butter caramels to bring back for Christian and the boys.`,
      category: 'leisure',
      duration: '2h 30m',
    });
  } else if (saturdayExperiences.length === 1) {
    const exp = saturdayExperiences[0];
    saturdayItems.push({
      id: `sat-exp-${exp.id}`,
      time: '10:00',
      timeZone: localTz,
      title: exp.name,
      subtitle: `${exp.slotLabel} · ${exp.duration}`,
      neighborhood: exp.neighborhood,
      address: exp.address,
      googleMapsUrl: exp.googleMapsUrl,
      note: `${exp.tagline} ${exp.conciergeNote}`,
      category: 'experience',
      duration: exp.duration,
      isHighlight: true,
    });

    saturdayItems.push({
      id: 'sat-boutique-shopping',
      time: '11:30',
      timeZone: localTz,
      title: 'Unhurried Boutique Shopping & Wandering',
      subtitle: saturdayStreets.join(' · '),
      neighborhood: saturdayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${saturdayStreets[0]}, ${cityData.name}`),
      note: `Plenty of unhurried shopping time along ${saturdayStreets.join(' and ')} — pick up a little something for yourself and a sweet surprise for Oliver, Luca & Finn.`,
      category: 'leisure',
      duration: '1h 15m',
    });
  } else {
    const [firstSat, secondSat] = saturdayExperiences;
    saturdayItems.push({
      id: `sat-exp-${firstSat.id}`,
      time: '09:45',
      timeZone: localTz,
      title: firstSat.name,
      subtitle: `${firstSat.slotLabel} · ${firstSat.duration}`,
      neighborhood: firstSat.neighborhood,
      address: firstSat.address,
      googleMapsUrl: firstSat.googleMapsUrl,
      note: `${firstSat.tagline} ${firstSat.conciergeNote}`,
      category: 'experience',
      duration: firstSat.duration,
      isHighlight: true,
    });

    saturdayItems.push({
      id: 'sat-boutique-shopping',
      time: '11:00',
      timeZone: localTz,
      title: 'Unhurried Boutique Shopping & Wandering',
      subtitle: saturdayStreets[0],
      neighborhood: saturdayStreets[0],
      googleMapsUrl: makeMapsSearchUrl(`${saturdayStreets[0]}, ${cityData.name}`),
      note: `Pause for boutique browsing and espresso along ${saturdayStreets.join(' and ')} between morning stops.`,
      category: 'leisure',
      duration: '45m',
    });

    saturdayItems.push({
      id: `sat-exp-${secondSat.id}`,
      time: '11:45',
      timeZone: localTz,
      title: secondSat.name,
      subtitle: `${secondSat.slotLabel} · ${secondSat.duration}`,
      neighborhood: secondSat.neighborhood,
      address: secondSat.address,
      googleMapsUrl: secondSat.googleMapsUrl,
      note: `${secondSat.tagline} ${secondSat.conciergeNote}`,
      category: 'experience',
      duration: secondSat.duration,
      isHighlight: true,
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
    googleMapsUrl: hotel?.googleMapsUrl,
    note: 'One final toast to Brittany, Mal & Jenna, collect bags from the concierge, and zip shopping finds into your weekender.',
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
      googleMapsUrl: makeMapsSearchUrl(`${transit.arrivalTerminal}, ${cityData.name}`),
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
      googleMapsUrl: makeMapsSearchUrl(`${transit.departureTerminal}, Amsterdam`),
      note: `Arrives Amsterdam ${transit.returnArrive}. Back home to Christian, Oliver, Luca & Finn with batteries completely recharged.`,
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
      subtitle: 'Select your return mode in Step 01',
      note: 'Back in Amsterdam by early evening — back to Christian, Oliver, Luca & Finn with batteries actually recharged.',
      category: 'travel',
    });
  }

  return [
    {
      id: 'friday',
      dayLabel: 'Friday',
      dateLabel: 'March 12, 2027',
      subtitle: isActivitiesSkipped
        ? hasEarlyLunch
          ? 'Early Arrival · Welcome Lunch · Wide-Open Afternoon · Friday Dinner'
          : 'Arrival · Wide-Open Afternoon · Friday Dinner'
        : hasEarlyLunch
          ? `Early Arrival · Welcome Lunch · Unhurried ${cityData.name} & Dinner`
          : `Midday Arrival · Boutique Strolls · ${cityData.name} by Night`,
      items: fridayItems,
    },
    {
      id: 'saturday',
      dayLabel: 'Saturday',
      dateLabel: 'March 13, 2027',
      subtitle: isActivitiesSkipped
        ? 'Slow Morning · Zero Agenda · Home by Evening'
        : 'Slow Morning · Boutiques & Highlights · Home by Evening',
      items: saturdayItems,
    },
  ];
}
