/**
 * Everything on offer. Facts were checked on 24 December 2026; train and flight times follow the
 * current timetables and get confirmed at booking. Prices stay out: this ships to a public page.
 */
export type CityId = 'london' | 'paris';
export const CITY_IDS: readonly CityId[] = ['london', 'paris'];
export const OTHER: Record<CityId, CityId> = { london: 'paris', paris: 'london' };

export type Part = 'journey' | 'hotel' | 'dinner';
export const PARTS: readonly Part[] = ['journey', 'hotel', 'dinner'];

export interface Option {
  id: string;
  name: string;
  area: string;
  line: string;
  facts: string[];
  photo: string;
  photo2?: string;
  /** Where to hold the crop, as a CSS object-position. */
  focus?: string;
  badge?: string;
  link?: string;
  /** Dinner times to choose from. A single entry is fixed. */
  times?: string[];
  /** What to get at dinner. */
  order?: string;
  /** Latitude and longitude, for the walk from the hotel to dinner. */
  at?: [number, number];
  trip?: {
    out: { leave: string; arrive: string; how: string; to: string };
    back: { leave: string; arrive: string; how: string };
  };
}

export interface City {
  name: string;
  line: string;
  journey: Option[];
  hotel: Option[];
  dinner: Option[];
  /** Suggestions close to each hotel, by hotel id. */
  nearby: Record<string, Idea[]>;
  /** Suggestions that work from any of them. */
  anywhere: Idea[];
}

/** Something to do or not do: free or close to it, and nothing to book. */
export interface Idea {
  name: string;
  line: string;
  who: 'you' | 'three';
}

export const mapLink = (i: Idea, c: City) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${i.name}, ${c.name}`)}`;

/** How far dinner is from the room. Straight-line distance plus a bit, so only ever "about". */
export function fromHotel(hotel: Option | undefined, dinner: Option): string | null {
  if (!hotel?.at || !dinner.at) return null;
  const [y1, x1] = hotel.at;
  const [y2, x2] = dinner.at;
  const km = Math.hypot(y2 - y1, (x2 - x1) * Math.cos((y1 * Math.PI) / 180)) * 111.2;
  const minutes = Math.max(5, Math.round((km * 1300) / 80 / 5) * 5);
  return minutes <= 25 ? `About ${minutes} minutes’ walk from your room` : 'A cab ride from your room';
}

const lon = (f: string) => `/images/london/${f}.jpg`;
const par = (f: string) => `/images/paris/${f}.jpg`;

export const CITIES: Record<CityId, City> = {
  london: {
    name: 'London',
    line: 'Hoppers, negronis, and Liberty',
    journey: [
      {
        id: 'london-train',
        name: 'Take the train',
        area: 'Eurostar from Centraal',
        line: 'Four hours with a coffee, a window, and nobody asking for a snack.',
        facts: [
          'Friday 10:40, in London by 13:57',
          'Saturday afternoon home, by train or plane',
          'No changes on the way there',
        ],
        photo: lon('transit-eurostar'),
        trip: {
          out: { leave: '10:40', arrive: '13:57', how: 'Eurostar to London', to: 'St Pancras' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Home to Amsterdam' },
        },
      },
      {
        id: 'london-plane',
        name: 'Fly',
        area: 'Schiphol to London City',
        line: 'Leave at half past nine, land ten minutes later on the clock. That buys you a London lunch.',
        facts: [
          'Friday 09:30, in London by 09:40',
          'Saturday afternoon, home from Heathrow',
          'Just over an hour in the air',
        ],
        photo: lon('transit-flight'),
        trip: {
          out: { leave: '09:30', arrive: '09:40', how: 'Fly to London', to: 'London City' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Fly home from Heathrow' },
        },
      },
    ],
    hotel: [
      {
        id: 'dorset-square',
        name: 'Dorset Square Hotel',
        area: 'Marylebone',
        line: 'The pretty one. Loud fabrics, a fire in the drawing room, and a garden square out front.',
        facts: [
          'Just 38 rooms',
          'Ask at the desk for a key to the garden',
          'Marylebone’s shops around the corner',
        ],
        photo: lon('hotel-dorset-1'),
        photo2: lon('hotel-dorset-2'),
        link: 'https://www.firmdalehotels.com/hotels/dorset-square-hotel',
        at: [51.5233, -0.1608],
      },
      {
        id: 'hoxton-holborn',
        name: 'The Hoxton, Holborn',
        area: 'Holborn, by Covent Garden',
        line: 'The lively one. Leather sofas, a lobby full of people, and everything in walking distance.',
        facts: [
          'Walk home from a Soho dinner',
          'Rondo downstairs for food and wine',
          'A breakfast bag on your door',
        ],
        photo: lon('hotel-hoxton-1'),
        photo2: lon('hotel-hoxton-2'),
        link: 'https://thehoxton.com/london/holborn/',
        at: [51.5171, -0.1215],
      },
      {
        id: 'zetter-marylebone',
        name: 'The Zetter Marylebone',
        area: 'Marylebone',
        line: 'The eccentric one. A townhouse full of antiques and very good cocktails.',
        facts: [
          'Just 24 rooms, some with four-posters',
          'Cocktails in the Parlour downstairs',
          'Five minutes’ walk to Selfridges',
        ],
        photo: lon('hotel-zetter-1'),
        photo2: lon('hotel-zetter-2'),
        link: 'https://thezetter.com/marylebone/',
        at: [51.5147, -0.1575],
      },
    ],
    dinner: [
      {
        id: 'hoppers',
        name: 'Hoppers',
        area: 'Soho',
        badge: 'Your favorite',
        line: 'You already know. Small, busy, and made for sharing.',
        order: 'an egg hopper each, the bone marrow with roti, and the black pork kari.',
        facts: ['A negroni at Bar Termini around the corner first'],
        photo: lon('dinner-hoppers-1'),
        photo2: lon('dinner-hoppers-2'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://www.hopperslondon.com/soho/',
        at: [51.5135, -0.1316],
      },
      {
        id: 'sessions-arts-club',
        name: 'Sessions Arts Club',
        area: 'Clerkenwell',
        line: 'The beautiful one. Up a lift, through a velvet curtain, and into a candlelit room in an old courthouse.',
        order: 'a martini at the bar, then the potatoes, the fish, and dessert.',
        facts: ['Sharing plates that change all the time'],
        photo: lon('dinner-sessions'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://sessionsartsclub.com/',
        at: [51.5232, -0.1062],
      },
      {
        id: 'forza-wine',
        name: 'Forza Wine',
        area: 'Soho',
        line: 'The loud one. Small Italian plates, and three of you can order nearly everything.',
        order: 'a vermouth over ice, the cauliflower fritti, and a Custardo to finish.',
        facts: ['Low-intervention wines', 'Best if you want a night out, not a quiet talk'],
        photo: lon('dinner-forza'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://forzawine.com/pages/soho',
        at: [51.5147, -0.1307],
      },
      {
        id: 'andrew-edmunds',
        name: 'Andrew Edmunds',
        area: 'Soho',
        line: 'The one for a long talk. Candles, an old Soho townhouse, and a menu written by hand.',
        order: 'whatever is on today. It changes daily.',
        facts: ['Known for good wine at fair prices', 'Small and snug'],
        photo: lon('dinner-edmunds'),
        focus: '70% 50%',
        times: ['18:30', '19:30', '20:30'],
        link: 'https://www.andrewedmunds.com/',
        at: [51.5125, -0.1361],
      },
    ],
    nearby: {
      'dorset-square': [
        {
          name: 'Daunt Books, Marylebone High Street',
          line: 'A bookshop to get properly lost in. Nobody pulling on your sleeve. Open from 09:00.',
          who: 'you',
        },
        {
          name: 'Alfies Antique Market',
          line: 'Vintage everything under one roof, with a cafe on top. 10:00 to 18:00.',
          who: 'three',
        },
      ],
      'hoxton-holborn': [
        {
          name: 'St. JOHN at the Bookshop',
          line: 'A doughnut and a coffee, with the London Review Bookshop next door. Open from 08:00.',
          who: 'you',
        },
        {
          name: 'Noble Rot, Lamb’s Conduit Street',
          line: 'A wine bar with small pours, so you can try a few. The bar is walk-in only.',
          who: 'three',
        },
      ],
      'zetter-marylebone': [
        {
          name: 'The Wallace Collection',
          line: 'Free. Pick one gorgeous room and sit down. 10:00 to 17:00.',
          who: 'you',
        },
        {
          name: 'Arôme Bakery, Duke Street',
          line: 'The honey butter toast. Go early on Saturday, before it sells out.',
          who: 'you',
        },
      ],
    },
    anywhere: [
      {
        name: 'Choosing Keeping',
        line: 'A stationery shop full of patterned paper and notebooks. 10:00 to 18:30.',
        who: 'you',
      },
      {
        name: 'Bar Termini, Soho',
        line: 'A tiny Italian bar that is all about the negroni. Right by Hoppers, so go before dinner.',
        who: 'three',
      },
      {
        name: 'Liberty',
        line: 'Six floors, no stroller, no hurry.',
        who: 'three',
      },
    ],
  },

  paris: {
    name: 'Paris',
    line: 'Natural wine, the Marais, and nowhere to be',
    journey: [
      {
        id: 'paris-train',
        name: 'Take the train',
        area: 'Eurostar from Centraal',
        line: 'Croissant in Amsterdam, late lunch in Paris. No airport at either end.',
        facts: [
          'Friday 10:10, in Paris by 13:35',
          'Saturday afternoon, home for the evening',
          'No changes, center to center',
        ],
        photo: par('transit-eurostar'),
        trip: {
          out: { leave: '10:10', arrive: '13:35', how: 'Eurostar to Paris', to: 'Gare du Nord' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Eurostar to Amsterdam' },
        },
      },
      {
        id: 'paris-plane',
        name: 'Fly',
        area: 'Schiphol to Charles de Gaulle',
        line: 'An earlier start, and you’re sitting down to a proper Paris lunch.',
        facts: [
          'Friday 09:20, in Paris by 10:45',
          'Saturday afternoon, home for the evening',
          'About an hour and a half in the air',
        ],
        photo: par('transit-flight'),
        trip: {
          out: { leave: '09:20', arrive: '10:45', how: 'Fly to Paris', to: 'Charles de Gaulle' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Fly home from Charles de Gaulle' },
        },
      },
    ],
    hotel: [
      {
        id: 'hotel-providence',
        name: 'Hôtel Providence',
        area: 'By the Marais',
        line: 'The romantic one. Dark florals, velvet, and a bar you won’t want to leave.',
        facts: [
          'Your room has its own little cocktail bar',
          'Just 18 rooms, with a fireplace downstairs',
          'Live piano on Friday nights',
        ],
        photo: par('hotel-providence-1'),
        photo2: par('hotel-providence-2'),
        link: 'https://hotelprovidenceparis.com/en/',
        at: [48.869, 2.3575],
      },
      {
        id: 'grands-boulevards',
        name: 'Grands Boulevards',
        area: 'Right in the middle',
        line: 'The secret one. Off the boulevard, through a passage, and into a glass-roofed courtyard.',
        facts: [
          'A room made for one, with a canopy bed',
          'Two cocktail bars without leaving the building',
          'Easy walk to the Marais or the Palais-Royal',
        ],
        photo: par('hotel-boulevards-1'),
        photo2: par('hotel-boulevards-2'),
        link: 'https://www.experimentalgroup.com/paris/grands-boulevards-experimental',
        at: [48.8713, 2.3442],
      },
      {
        id: 'hotel-rochechouart',
        name: 'Hôtel Rochechouart',
        area: 'Foot of Montmartre',
        line: 'The 1920s one. A brass-trimmed brasserie, and Sacré-Cœur up the hill.',
        facts: [
          'Open since 1929, with the original mosaic floor',
          'Mikado downstairs, for dancing until late',
          'Rue des Martyrs for bakeries and shops',
        ],
        photo: par('hotel-rochechouart-1'),
        photo2: par('hotel-rochechouart-2'),
        link: 'https://en.orsohotels.com/hotel-rochechouart',
        at: [48.8826, 2.3425],
      },
    ],
    dinner: [
      {
        id: 'parcelles',
        name: 'Parcelles',
        area: 'The Marais',
        line: 'The Paris bistro in your head: old tiled floor, copper bar, and candles.',
        order: 'a terrine to start, then the sweetbreads if they’re on.',
        facts: ['A thick wine list full of small, natural growers. Let them help'],
        photo: par('dinner-parcelles'),
        times: ['19:00', '20:00'],
        link: 'https://www.parcelles-paris.fr/en/',
        at: [48.8638, 2.3556],
      },
      {
        id: 'kubri',
        name: 'Kubri',
        area: 'Edge of the Marais',
        line: 'The fun one. Modern Lebanese, and everything lands in the middle of the table.',
        order: 'the hummus, the cabbage with Aleppo pepper butter, and one of their cocktails.',
        facts: ['Warm, busy, and loud'],
        photo: par('dinner-kubri-1'),
        photo2: par('dinner-kubri-2'),
        times: ['19:30', '20:30', '21:30'],
        link: 'https://www.kubri-restaurant.com/',
        at: [48.8631, 2.3671],
      },
      {
        id: 'le-servan',
        name: 'Le Servan',
        area: 'Rue Saint-Maur',
        line: 'The neighborhood one. Two sisters, French cooking with Asian touches, and an old painted ceiling.',
        order: 'the black pudding wontons, if they’re on.',
        facts: ['Natural wines on the list'],
        photo: par('dinner-servan'),
        focus: '50% 74%',
        times: ['19:30', '20:30'],
        link: 'https://www.leservan.fr/',
        at: [48.8614, 2.38],
      },
      {
        id: 'clamato',
        name: 'Clamato',
        area: 'Charonne',
        line: 'The no-plan one. A seafood bar, cold white wine, and stools for three.',
        order: 'oysters, then whatever is fresh, then the maple tart.',
        facts: ['No bookings: be there when it opens at 19:00'],
        photo: par('dinner-clamato'),
        focus: '50% 74%',
        times: ['19:00'],
        link: 'https://www.clamato-charonne.fr/en/',
        at: [48.8536, 2.3805],
      },
    ],
    nearby: {
      'hotel-providence': [
        {
          name: 'Du Pain et des Idées',
          line: 'Get the pistachio and chocolate escargot and walk it to the canal. Friday only: it’s closed at the weekend.',
          who: 'you',
        },
        {
          name: 'Artazart',
          line: 'A design bookshop right on the canal. 10:30 to 19:30.',
          who: 'you',
        },
      ],
      'grands-boulevards': [
        {
          name: 'Salle Ovale, BnF Richelieu',
          line: 'A huge oval reading room that anyone can walk into, free. Loveliest at 10:00, when it opens.',
          who: 'you',
        },
      ],
      'hotel-rochechouart': [
        {
          name: 'Musée de la Vie Romantique',
          line: 'A free house museum with a garden and a tea room. Made for sitting still. Tea until 17:30.',
          who: 'you',
        },
        {
          name: 'Mamiche, rue Condorcet',
          line: 'Chocolate babka for Saturday breakfast. Open from 08:00, and it does sell out.',
          who: 'you',
        },
      ],
    },
    anywhere: [
      {
        name: 'Jardin du Palais-Royal',
        line: 'A chair, a coffee, and maybe the first magnolias.',
        who: 'you',
      },
      {
        name: 'Merci, boulevard Beaumarchais',
        line: 'The shop, then cake in the cafe lined with old books.',
        who: 'three',
      },
      {
        name: 'Folderol',
        line: 'Natural wine and gelato in the same place. Opens at 16:00. Expect a line. It moves.',
        who: 'three',
      },
      {
        name: 'Septime La Cave',
        line: 'One glass of natural wine before dinner. Tiny, so go before 18:00. Opens at 16:00.',
        who: 'three',
      },
    ],
  },
};
